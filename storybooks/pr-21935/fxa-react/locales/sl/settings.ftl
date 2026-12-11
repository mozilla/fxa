# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Na vaš e-poštni naslov je bila poslana nova koda.
resend-link-success-banner-heading = Na vaš e-poštni naslov je bila poslana nova povezava.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Dodajte { $accountsEmail } med stike, da zagotovite nemoteno dostavo.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Nazaj
button-back-title = Nazaj

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Prenesi in nadaljuj
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Pri prenosu ključa za obnovitev računa je prišlo do težave.

## ButtonPasskeySignin

button-passkey-signin = Prijava s ključem za dostop
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Varno prijavljanje …

## Dark mode toggle

dark-mode-toggle-light = Svetla
dark-mode-toggle-dark = Temna
dark-mode-toggle-system = Sistemska
dark-mode-toggle-label = Preklopi temo

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Preneseno
datablock-copy =
    .message = Kopirano
datablock-print =
    .message = Natisnjeno

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Koda kopirana
        [two] Kodi kopirani
        [few] Kode kopirane
       *[other] Kode kopirane
    }
datablock-download-success =
    { $count ->
        [one] Koda prenesena
        [two] Kodi preneseni
        [few] Kode prenesene
       *[other] Kode prenesene
    }
datablock-print-success =
    { $count ->
        [one] Koda natisnjena
        [two] Kodi natisnjeni
        [few] Kode natisnjene
       *[other] Kode natisnjene
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopirano

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (ocena)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (ocena)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (ocena)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (ocena)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Neznana lokacija
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } v { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } na napravi { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Naslov IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Prenesite { -brand-firefox(sklon: "tozilnik") } ne glede na to, kje ste
firefox-promo-banner-mobile-description = Sinhronizirajte zavihke, zaznamke in gesla med svojimi napravami. Poleg tega vse ostane varno šifrirano.
firefox-promo-banner-mobile-cta = Povežite napravo
firefox-promo-banner-switch-heading = Preklopite hitro. Udobno nadaljujte.
firefox-promo-banner-switch-description = Ko preklopite na { -brand-firefox }, lahko s seboj prihranite zaznamke, gesla, zgodovino in drugo, tako da lahko brskate, ne da bi zamudili trenutek.
firefox-promo-banner-switch-cta = Preklopi na { -brand-firefox(sklon: "tozilnik") }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Noga
# Link to the Mozilla accounts help site
footer-help-link = Pomoč
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Jezik in tema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Jezik
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Tema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Tema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Geslo
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Ponovite geslo
form-password-with-inline-criteria-signup-submit-button = Ustvari račun
form-password-with-inline-criteria-reset-new-password =
    .label = Novo geslo
form-password-with-inline-criteria-confirm-password =
    .label = Potrdite geslo
form-password-with-inline-criteria-reset-submit-button = Ustvarite novo geslo
form-password-with-inline-criteria-old-password-label =
    .label = Staro geslo
form-password-with-inline-criteria-change-password-submit-button = Spremeni geslo
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Geslo
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Ponovite geslo
form-password-with-inline-criteria-set-password-submit-button = Začni s sinhronizacijo
form-password-with-inline-criteria-match-error = Gesli se ne ujemata
form-password-with-inline-criteria-sr-too-short-message = Geslo mora vsebovati vsaj 8 znakov.
form-password-with-inline-criteria-sr-not-email-message = Geslo ne sme vsebovati vašega e-poštnega naslova.
form-password-with-inline-criteria-sr-not-common-message = Ne smete uporabiti pogosto uporabljenega gesla.
form-password-with-inline-criteria-sr-requirements-met = Vneseno geslo izpolnjuje vse zahteve.
form-password-with-inline-criteria-sr-passwords-match = Vneseni gesli se ujemata.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = To polje je obvezno

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Za nadaljevanje vnesite { $codeLength }-mestno kodo
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Za nadaljevanje vnesite { $codeLength }-znakovno kodo
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Ključ za obnovitev { -brand-firefox } Računa
get-data-trio-title-backup-verification-codes = Rezervne overitvene kode
get-data-trio-download-2 =
    .aria-label = Prenesi
    .title = Prenesi
get-data-trio-copy-2 =
    .aria-label = Kopiraj
    .title = Kopiraj
get-data-trio-print-2 =
    .aria-label = Natisni
    .title = Natisni

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Opozorilo
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Pozor
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Opozorilo
authenticator-app-aria-label =
    .aria-label = Aplikacija za overitev
backup-codes-icon-aria-label-v2 =
    .aria-label = Rezervne overitvene kode so omogočene
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Rezervne overitvene kode so onemogočene
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Obnovitev z SMS omogočena
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Obnovitev z SMS onemogočena
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadska zastava
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Kljukica
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Uspeh
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Omogočeno
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Puščica desno
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Zapri sporočilo
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Koda
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Uredi
error-icon-aria-label =
    .aria-label = Napaka
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informacija
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Zastava ZDA
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Nalaganje
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Ključ za dostop
hearts-broken-image-aria-label =
    .aria-label = Računalnik in mobilni telefon ter na vsakem podoba zlomljenega srca
hearts-verified-image-aria-label =
    .aria-label = Računalnik, mobilni telefon in tablica ter na vsakem podoba utripajočega srca
signin-recovery-code-image-description =
    .aria-label = Dokument, ki vsebuje skrito besedilo.
signin-totp-code-image-label =
    .aria-label = Naprava s skrito 6-mestno kodo.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Slika, ki predstavlja ključ za obnovitev računa.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Slika, ki predstavlja ključ za obnovitev računa.
password-image-aria-label =
    .aria-label = Ilustracija tipkanja gesla.
lightbulb-aria-label =
    .aria-label = Slika, ki predstavlja ustvarjanje namiga za shranjevanje.
email-code-image-aria-label =
    .aria-label = Ilustracija, ki upodablja e-poštno sporočilo s kodo.
recovery-phone-image-description =
    .aria-label = Mobilnik, ki prejme sporočilo s kodo.
recovery-phone-code-image-description =
    .aria-label = Koda, prejeta na mobilno napravo.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobilnik z možnostjo prejemanja sporočil SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Zaslon naprave s kodami
sync-clouds-image-aria-label =
    .aria-label = Oblaki z ikono za sinhronizacijo
confetti-falling-image-aria-label =
    .aria-label = Animirani padajoči konfeti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Okno { -brand-firefox(sklon: "rodilnik") } z okroglo značko, ki prikazuje zeleno kljukico, in "VPN", ki kaže, da je VPN aktiven.
sync-devices-image-aria-label =
    .aria-label = Okno namiznega brskalnika in mobilni telefon, ki se sinhronizirata, ob njiju pa maskota { -brand-firefox(sklon: "rodilnik") }
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logotip { -brand-firefox(sklon: "rodilnik") }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustracija uspešne spremembe gesla.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Prijavljeni ste v { -brand-firefox }.
inline-recovery-key-setup-create-header = Zavarujte svoj račun
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Imate minuto za zaščito svojih podatkov?
inline-recovery-key-setup-info = Ustvarite ključ za obnovitev računa, ki vam bo omogočal obnoviti sinhronizirane podatke v primeru, da kadarkoli pozabite geslo.
inline-recovery-key-setup-start-button = Ustvari ključ za obnovitev računa
inline-recovery-key-setup-later-button = Pozneje

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Skrij geslo
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Pokaži geslo
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Vaše geslo je trenutno vidno na zaslonu.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Vaše geslo je trenutno skrito.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Vaše geslo je zdaj vidno na zaslonu.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Vaše geslo je zdaj skrito.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Izberite državo
input-phone-number-enter-number = Vnesite telefonsko številko
input-phone-number-country-united-states = Združene države Amerike
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Povezava za ponastavitev gesla je poškodovana
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Potrditvena povezava je poškodovana
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Povezava poškodovana
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Povezava za prijavo je poškodovana
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Povezavi, ki ste jo kliknili, so manjkali nekateri znaki. Morda jo je pokvaril vaš poštni odjemalec. Bodite previdni pri kopiranju in poskusite znova.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Prejmi novo povezavo

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Se spomnite gesla?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Imate ključ za dostop ali se spomnite gesla?
# link navigates to the sign in page
remember-password-signin-link = Prijava

## Locale Toggle Component

locale-toggle-select-label = Izberi jezik
locale-toggle-browser-default = Privzeti v brskalniku
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Zahteva z napako
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Neveljaven zahtevek

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Dokončajte seznanjanje v aplikaciji
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Zapri to stran
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tapnite <b>meni aplikacij</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Prijavite se</b> in preberite kodo
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Več o tem

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Izberite močno geslo, ki ga ne uporabljate na drugih spletnih mestih. Zagotovite, da ustreza varnostnim zahtevam:
password-strength-short-instruction = Izberite močno geslo:
password-strength-inline-min-length = vsebuje vsaj 8 znakov
password-strength-inline-not-email = ni vaš e-poštni naslov
password-strength-inline-not-common = ni eno od pogostih gesel
password-strength-inline-confirmed-must-match = Potrditev se ujema z novim geslom
password-strength-inline-passwords-match = Gesli se ujemata

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Vaš telefon. Vaša pravila.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Nadaljujte, kjer ste končali, kamorkoli greste
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Vaši zavihki in še več – pripravljeni na telefonu
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Brskalnik, ki mu zaupate, tudi na telefonu
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Isti { -brand-firefox }. Drug zaslon.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Vaša zasebnost se ne bi smela ustaviti tukaj
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Obdržite večji del brskanja zase
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Vašemu telefonu bi dobro delo malo manj motenj
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Vzemite umirjeno brskanje z vami
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Skenirajte za prenos mobilne aplikacije
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Koda QR za prenos mobilne aplikacije { -brand-firefox }. Usmerite kamero telefona v spodnji desni kot zaslona, da jo preberete.

## Notification Promo Banner component

account-recovery-notification-cta = Ustvari
account-recovery-notification-header-value = Ne izgubite podatkov, če pozabite geslo
account-recovery-notification-header-description = Ustvarite ključ, ki omogoča obnovitev sinhroniziranih podatkov iz računa v primeru, da kadarkoli pozabite geslo.
recovery-phone-promo-cta = Dodaj telefonsko številko za obnovitev
recovery-phone-promo-heading = Dodatno zavarujte svoj račun s telefonsko številko za obnovitev
recovery-phone-promo-description = Zdaj se lahko, če ne morete uporabiti aplikacije za overjanje v dveh korakih, prijavite z enkratnim geslom prek sporočila SMS.
recovery-phone-promo-info-link = Preberite več o tveganju pri obnovi in zamenjavi SIM-kartice
promo-banner-dismiss-button =
    .aria-label = Skrij pasico

## Ready component

ready-complete-set-up-instruction = Dokončajte namestitev z vnosom novega gesla v drugih napravah { -brand-firefox }.
manage-your-account-button = Upravljajte račun
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Zdaj ste pripravljeni na uporabo storitve { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Zdaj lahko uporabljate nastavitve računa
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Vaš račun je pripravljen!
ready-continue = Nadaljuj
sign-in-complete-header = Prijava potrjena
sign-up-complete-header = Račun potrjen
primary-email-verified-header = Glavni e-poštni naslov potrjen
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Prijava potrjena
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Račun potrjen
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Glavni e-poštni naslov potrjen

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Mesta za shranjevanje ključa:
flow-recovery-key-download-storage-ideas-folder-v2 = Mapa v varni napravi
flow-recovery-key-download-storage-ideas-cloud = zaupanja vredna shramba v oblaku
flow-recovery-key-download-storage-ideas-print-v2 = Natisnjena fizična kopija
flow-recovery-key-download-storage-ideas-pwd-manager = upravitelj gesel

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Dodajte namig, da boste lažje našli svoj ključ
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Ta namig si vam bo pomagal zapomniti, kje ste shranili ključ za obnovitev računa. Lahko vam ga pokažemo med ponastavljanjem gesla, da boste lahko obnovili svoje podatke.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Vnesite namig (izbirno)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Dokončaj
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Namig lahko vsebuje največ 255 znakov.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Namig ne sme vsebovati nevarnih znakov unicode. Dovoljene so samo črke, številke, ločila in simboli.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Opozorilo
password-reset-chevron-expanded = Skrči opozorilo
password-reset-chevron-collapsed = Razširi opozorilo
password-reset-warning-review-sign-in-options = Preglejte možnosti prijave za hranjenje podatkov brskalnika
password-reset-warning-have-key = Imate ključ za obnovitev računa?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Uporabite ga za ponastavitev gesla in ohranitev podatkov brskalnika
password-reset-warning-signed-in-device = Ste še vedno prijavljeni v drugi napravi?
password-reset-warning-signed-in-device-description = Podatki brskalnika so morda na voljo. Ponastavite geslo in se prijavite v tej napravi za obnovitev in sinhronizacijo podatkov.
password-reset-warning-restore-data-link = Naučite se, kako obnoviti podatke brskalnika iz naprave, v kateri ste prijavljeni
password-reset-warning-new-device = Uporabljate novo napravo, vendar nimate dostopa do starih?
password-reset-warning-new-device-description = Po ponastavitvi gesla šifrirani podatki brskalnika iz { -brand-firefox }ovih strežnikov ne bodo na voljo v tej napravi.

## Alert Bar

alert-bar-close-message = Zapri sporočilo

## User's avatar

avatar-your-avatar =
    .alt = Vaš avatar
avatar-default-avatar =
    .alt = Privzeti avatar

##

bento-menu-title-3 = Izdelki { -brand-mozilla }
bento-menu-tagline = Več izdelkov { -brand-mozilla(sklon: "rodilnik") }, ki varujejo vašo zasebnost
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Brskalnik { -brand-firefox } za namizja
bento-menu-firefox-mobile = Mobilni brskalnik { -brand-firefox }
bento-menu-made-by-mozilla = Izpod rok { -brand-mozilla(sklon: "rodilnik") }

## Connect another device promo

connect-another-fx-mobile = Prenesite si { -brand-firefox } na telefon ali tablični računalnik
connect-another-find-fx-mobile-2 = Poiščite { -brand-firefox } v trgovini { -google-play } in { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Prenesite { -brand-firefox(sklon: "tozilnik") } iz trgovine { -google-play }
connect-another-app-store-image-3 =
    .alt = Prenesite { -brand-firefox(sklon: "tozilnik") } iz trgovine { -app-store }

## Connected services section

cs-heading = Povezane storitve
cs-description = Vse, kar uporabljate in kamor ste prijavljeni.
cs-cannot-refresh =
    Oprostite, prišlo je do težave pri osveževanju seznama povezanih
    storitev.
cs-cannot-disconnect = Odjemalec ni najden, povezave ni bilo mogoče prekiniti
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Odjavljeno iz storitve { $service }
cs-refresh-button =
    .title = Osveži povezane storitve
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Poveži napravo
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Manjkajoči ali podvojeni elementi?
cs-disconnect-sync-heading = Odklopi od Synca

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Vaši podatki o brskanju bodo ostali v napravi <span>{ $device }</span>,
    vendar se ne bodo več sinhronizirali z vašim računom.
cs-disconnect-sync-reason-3 = Kaj je glavni razlog za prekinitev povezave z napravo <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Naprava je:
cs-disconnect-sync-opt-suspicious = sumljiva
cs-disconnect-sync-opt-lost = izgubljena ali ukradena
cs-disconnect-sync-opt-old = stara ali zamenjana
cs-disconnect-sync-opt-duplicate = podvojena
cs-disconnect-sync-opt-not-say = raje ne bi povedal

##

cs-disconnect-advice-confirm = Razumem
cs-disconnect-lost-advice-heading = Povezava z izgubljeno/ukradeno napravo je prekinjena
cs-disconnect-lost-advice-content-3 = Ker je bila vaša naprava izgubljena oziroma ukradena, morate zaradi varnosti svojih podatkov spremeniti geslo { -product-mozilla-account(sklon: "rodilnik") } v nastavitvah. Prav tako pri proizvajalcu naprave preverite, ali obstaja možnost za izbris podatkov na daljavo.
cs-disconnect-suspicious-advice-heading = Povezava s sumljivo napravo je prekinjena
cs-disconnect-suspicious-advice-content-2 = Če je naprava, ki ste jo odklopili, res sumljiva, morate zaradi varnosti svojih podatkov spremeniti geslo { -product-mozilla-account(sklon: "rodilnik") } v nastavitvah. Spremeniti bi morali tudi vsa gesla, ki ste jih shranili v { -brand-firefox }, tako da v naslovno vrstico vtipkate about:logins.
cs-sign-out-button = Odjava

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox }ov vgrajeni VPN

## Data collection section

dc-heading = Zbiranje in uporaba podatkov
dc-subheader-moz-accounts = { -product-mozilla-accounts(zacetnica: "velika") }
dc-subheader-ff-browser = Brskalnik { -brand-firefox }
dc-subheader-content-2 = Dovoli { -product-mozilla-accounts(sklon: "dajalnik") } pošiljanje tehničnih in interakcijskih podatkov { -brand-mozilla(sklon: "dajalnik") }.
dc-subheader-ff-content = Nastavitve tehničnih in interakcijskih podatkov brskalnika { -brand-firefox } lahko pregledate ali spremenite v nastavitvah na zavihku Zasebnost in varnost.
dc-opt-out-success-2 = Odjava je uspela. { -product-mozilla-accounts } { -brand-mozilla(sklon: "rodilnik") } ne bodo pošiljali tehničnih ali interakcijskih podatkov.
dc-opt-in-success-2 = Hvala! Z deljenjem teh podatkov nam pomagate izboljševati { -product-mozilla-accounts(sklon: "tozilnik") }.
dc-opt-in-out-error-2 = Oprostite, pri spreminjanju nastavitve o zbiranju podatkov je prišlo do težave
dc-learn-more = Več o tem

## Synced data row

dc-subheader-synced-data = Sinhronizirani podatki
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Izbriši sinhronizirane podatke, shranjene v strežnikih { -brand-mozilla }. To ne bo samodejno izbrisalo podatkov v vaših napravah ali izključilo sinhronizacije. Če želite upravljati, kaj se sinhronizira v tej napravi, <accountSettingsLink>odprite Račun in sinhronizacija</accountSettingsLink> v nastavitvah { -brand-firefox }.
dc-synced-data-delete-button = Izbriši sinhronizirane podatke
drop-down-menu-title-2 = Meni { -product-mozilla-account(sklon: "rodilnik") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Prijavljeni kot
drop-down-menu-sign-out = Odjava
drop-down-menu-sign-out-error-2 = Oprostite, prišlo je do težave pri odjavljanju

## Flow Container

flow-container-back = Nazaj

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Korak 1 od 2
delete-sync-data-confirm-pwd-heading = Iz varnostnih razlogov znova vnesite geslo
delete-sync-data-confirm-pwd-input-label = Vnesite svoje geslo
delete-sync-data-confirm-pwd-submit-button = Nadaljuj

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Korak 2 od 2
delete-sync-data-heading = Izbrišem sinhronizirane podatke?
delete-sync-data-content = S tem boste izbrisali sinhronizirane podatke iz strežnikov { -brand-mozilla } in ne iz naprav. Če je sinhronizacija vklopljena, se bodo vaši podatki sinhronizirali nazaj v strežnike { -brand-mozilla }. Sinhronizacija se bo nadaljevala, kjerkoli ste prijavljeni.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (na tej napravi)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Neznana naprava
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Odjavite se, če želite ustaviti sinhronizacijo
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Odjava
delete-sync-data-cancel = Prekliči
delete-sync-data-delete = Izbriši
delete-sync-data-delete-and-sign-out = Izbrišite in se odjavite

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Iz varnostnih razlogov znova vnesite geslo
flow-recovery-key-confirm-pwd-input-label = Vnesite svoje geslo
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Ustvari ključ za obnovitev računa
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Ustvari nov ključ za obnovitev računa

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Ključ za obnovitev računa ustvarjen – prenesite in shranite ga zdaj
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Ta ključ vam omogoča obnovitev podatkov v primeru, da pozabite geslo. Prenesite ga zdaj in ga shranite na kraj, ki si ga boste zapomnili – na to stran se pozneje ne boste mogli vrniti.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Nadaljuj brez prenosa

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Ključ za obnovitev računa ustvarjen

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Ustvarite ključ za obnovitev računa, če pozabite geslo
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Spremenite ključ za obnovitev računa
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Podatke o brskanju – gesla, zaznamke in drugo – šifriramo. To je odlično z vidika varovanja zasebnosti, vendar hkrati pomeni, da so podatki izgubljeni, če pozabite geslo.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Zato je ustvarjanje ključa za obnovitev računa tako pomembno – z njim lahko obnovite svoje podatke.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Začnite
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Prekliči

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Povežite se z aplikacijo za overjanje
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>1. korak:</strong> skenirajte to kodo QR s katerokoli aplikacijo za overjanje, kot sta na primer Duo in Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-koda za nastavitev overjanja v dveh korakih. Skenirajte ali izberite "Ne morete prebrati kode QR?", če želite namesto tega dobiti tajni ključ za nastavitev.
flow-setup-2fa-cant-scan-qr-button = Ne morete prebrati kode QR?
flow-setup-2fa-manual-key-heading = Ročno vnesite kodo
flow-setup-2fa-manual-key-instruction = <strong>1. korak:</strong> vnesite to kodo v želeno aplikacijo za overjanje.
flow-setup-2fa-scan-qr-instead-button = Želite namesto tega skenirati QR-kodo?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Preberite več o aplikacijah za overjanje
flow-setup-2fa-button = Nadaljuj
flow-setup-2fa-step-2-instruction = <strong>2. korak:</strong> Vnesite kodo iz aplikacije za overitev.
flow-setup-2fa-input-label = Vnesite 6-mestno kodo
flow-setup-2fa-code-error = Neveljavna ali pretečena koda. Preverite v aplikaciji za overjanje in poskusite znova.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Izberite način obnovitve
flow-setup-2fa-backup-choice-description = To vam omogoča prijavo, če nimate dostopa do mobilne naprave ali aplikacije za overjanje.
flow-setup-2fa-backup-choice-phone-title = Telefonska številka za obnovitev
flow-setup-2fa-backup-choice-phone-badge = Najenostavnejši
flow-setup-2fa-backup-choice-phone-info = Prejmite obnovitveno kodo v besedilnem sporočilu. Trenutno na voljo le v ZDA in Kanadi.
flow-setup-2fa-backup-choice-code-title = Rezervne overitvene kode
flow-setup-2fa-backup-choice-code-badge = Najvarnejši
flow-setup-2fa-backup-choice-code-info = Ustvarite in shranite enkratne overitvene kode.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Spoznajte tveganje pri obnovi in zamenjavi SIM-kartice

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Vnesite rezervno overitveno kodo
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Z vnosom potrdite, da ste shranili kode. Brez teh kod se morda ne boste mogli prijaviti, če ne boste imeli aplikacije za overjanje.
flow-setup-2fa-backup-code-confirm-code-input = Vnesite 10-mestno kodo
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Končaj

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Shrani rezervne overitvene kode
flow-setup-2fa-backup-code-dl-save-these-codes = Shranite jih na mestu, ki si jih boste zapomnili. Če nimate dostopa do aplikacije za overitev, jo boste morali za prijavo vnesti.
flow-setup-2fa-backup-code-dl-button-continue = Nadaljuj

##

flow-setup-2fa-inline-complete-success-banner = Overitev v dveh korakih je omogočena
flow-setup-2fa-inline-complete-success-banner-description = Za zaščito vseh povezanih naprav se odjavite na vseh mestih, kjer uporabljate ta račun, in se nato prijavite z novim overjanjem v dveh korakih.
flow-setup-2fa-inline-complete-backup-code = Rezervne overitvene kode
flow-setup-2fa-inline-complete-backup-phone = Telefonska številka za obnovitev
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Preostala je koda { $count }
        [two] Ostaja še { $count } kod
        [few] Ostaja še { $count } kod
       *[other] Ostaja še { $count } kod
    }
flow-setup-2fa-inline-complete-backup-code-description = To je najvarnejša metoda obnovitve, če nimate možnosti prijave z mobilno napravo ali z aplikacijo za overjanje.
flow-setup-2fa-inline-complete-backup-phone-description = To je najpreprostejša metoda obnovitve, če se nimate možnosti prijaviti v aplikacijo za overjanje.
flow-setup-2fa-inline-complete-learn-more-link = Kako to ščiti vaš račun
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Nadaljuj v { $serviceName }
flow-setup-2fa-prompt-heading = Nastavite overjanje v dveh korakih
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } zahteva, da za varnost računa nastavite overjanje v dveh korakih.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Prijava s ključem za dostop uspešna
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } zahteva tudi overjanje v dveh korakih za vašega { -product-mozilla-account }. Po nastavitvi ga ne boste več potrebovali ob prijavi z geslom.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Za nadaljevanje lahko uporabite katerokoli od <authenticationAppsLink>naslednjih aplikacij za overjanje</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Nadaljuj

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Vnesite potrditveno kodo
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Na <span>{ $phoneNumber }</span> je bilo poslano sporočilo SMS s šestmestno kodo. Koda poteče po 5 minutah.
flow-setup-phone-confirm-code-input-label = Vnesite 6-mestno kodo
flow-setup-phone-confirm-code-button = Potrdi
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Je koda potekla?
flow-setup-phone-confirm-code-resend-code-button = Znova pošlji kodo
flow-setup-phone-confirm-code-resend-code-success = Koda poslana
flow-setup-phone-confirm-code-success-message-v2 = Telefonska številka za obnovitev je dodana
flow-change-phone-confirm-code-success-message = Telefonska številka za obnovitev je spremenjena
flow-setup-phone-submit-number-heading = Potrdite svojo telefonsko številko
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Od { -brand-mozilla(sklon: "rodilnik") } boste prejeli sporočilo SMS s kodo za potrditev številke. Kode ne pokažite nikomur drugemu.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Telefonska številka za obnovitev je na voljo samo v ZDA in Kanadi. Uporabe številk VoIP in telefonskih mask ne priporočamo.
flow-setup-phone-submit-number-legal = Z vnosom telefonske številke soglašate, da jo shranimo z izključnim namenom pošiljanja sporočil za potrditev računa. Nastanejo lahko stroški sporočil in prenosa podatkov.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Pošlji kodo

## HeaderLockup component, the header in account settings

header-menu-open = Zapri meni
header-menu-closed = Meni za krmarjenje po strani
header-back-to-top-link =
    .title = Nazaj na vrh
header-back-to-settings-link =
    .title = Nazaj na nastavitve { -product-mozilla-account(sklon: "rodilnik") }
header-title-2 = { -product-mozilla-account(zacetnica: "velika") }
header-help = Pomoč

## Linked Accounts section

la-heading = Povezani računi
la-description = Pooblastili ste dostop do naslednjih računov.
la-unlink-button = Odklopi
la-unlink-account-button = Odklopi
la-set-password-button = Nastavi geslo
la-unlink-heading = Odklopi od zunanjega računa
la-unlink-content-3 = Ali ste prepričani, da želite prekiniti povezavo s svojim računom? Odklop računa ne pomeni samodejne odjave iz povezanih storitev. Iz njih se lahko odjavite ročno v odseku Povezane storitve.
la-unlink-content-4 = Preden prekinete povezavo z računom, morate nastaviti geslo. Brez gesla se po prekinitvi povezave ne boste več mogli prijaviti.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Zapri
modal-cancel-button = Prekliči
modal-default-confirm-button = Potrdi

## ModalMfaProtected

modal-mfa-protected-title = Vnesite potrditveno kodo
modal-mfa-protected-subtitle = Pomagajte se nam prepričati, da ste podatke o računu spremenili vi
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] V { $expirationTime } minuti vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
        [two] V { $expirationTime } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
        [few] V { $expirationTime } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
       *[other] V { $expirationTime } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
    }
modal-mfa-protected-input-label = Vnesite 6-mestno kodo
modal-mfa-protected-cancel-button = Prekliči
modal-mfa-protected-confirm-button = Potrdi
modal-mfa-protected-code-expired = Je koda potekla?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Pošlji novo kodo.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Ura vaše naprave je napačna. Nastavite datum in uro v napravi ter poskusite znova.

## Modal Verify Session

mvs-verify-your-email-2 = Potrdite e-poštni naslov
mvs-enter-verification-code-2 = Vnesite potrditveno kodo
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Vnesite potrditveno kodo, ki smo jo poslali na <email>{ $email }</email>, v 5 minutah.
msv-cancel-button = Prekliči
msv-submit-button-2 = Potrdi

## Settings Nav

nav-settings = Nastavitve
nav-profile = Profil
nav-security = Varnost
nav-connected-services = Povezane storitve
nav-data-collection = Zbiranje in uporaba podatkov
nav-paid-subs = Plačljive naročnine
nav-email-prefs = Nastavitve e-pošte

## Page2faChange

page-2fa-change-title = Spremeni overjanje v dveh korakih
page-2fa-change-success = Overjanje v dveh korakih je bilo ponovno nastavljeno
page-2fa-change-success-additional-message = Za zaščito vseh povezanih naprav se odjavite na vseh mestih, kjer uporabljate ta račun, in se nato prijavite z novim overjanjem v dveh korakih.
page-2fa-change-totpinfo-error = Pri menjavi aplikacije za overjanje v dveh korakih je prišlo do napake. Poskusite znova pozneje.
page-2fa-change-qr-instruction = <strong>1. korak:</strong> skenirajte to kodo QR s katerokoli aplikacijo za overitev, kot je Duo ali Google Authenticator. To ustvari novo povezavo, vse stare povezave ne bodo več delovale.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Rezervne overitvene kode
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Pri menjavi rezervnih overitvenih kod je prišlo do težave
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Pri ustvarjanju rezervnih overitvenih kod je prišlo do težave
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Rezervne overitvene kode so posodobljene
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Rezervne overitvene kode so ustvarjene
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Shranite jih na mesto, ki si ga boste zapomnili. Vaše stare kode bodo nadomeščene, ko dokončate naslednji korak.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Z vnosom ene izmed kod potrdite, da ste si jih shranili. Stare rezervne overitvene kode bodo po zaključku tega koraka prenehale veljati.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Nepravilna rezervna overitvena koda

## Page2faSetup

page-2fa-setup-title = Overitev v dveh korakih
page-2fa-setup-totpinfo-error = Pri nastavljanju overjanja v dveh korakih je prišlo do napake. Poskusite znova pozneje.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Ta koda ni pravilna. Poskusite znova.
page-2fa-setup-success = Overitev v dveh korakih je omogočena
page-2fa-setup-success-additional-message = Za zaščito vseh povezanih naprav se odjavite na vseh mestih, kjer uporabljate ta račun, in se nato prijavite z uporabo overjanja v dveh korakih.

## Avatar change page

avatar-page-title =
    .title = Slika profila
avatar-page-add-photo = Dodaj fotografijo
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fotografiraj
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Odstrani fotografijo
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Fotografiraj znova
avatar-page-cancel-button = Prekliči
avatar-page-save-button = Shrani
avatar-page-saving-button = Shranjevanje …
avatar-page-zoom-out-button =
    .title = Pomanjšaj
avatar-page-zoom-in-button =
    .title = Povečaj
avatar-page-rotate-button =
    .title = Zavrti
avatar-page-camera-error = Kamere ni bilo mogoče zagnati
avatar-page-new-avatar =
    .alt = nova slika profila
avatar-page-file-upload-error-3 = Prišlo je do napake pri nalaganju slike profila
avatar-page-delete-error-3 = Prišlo je do napake pri brisanju slike profila
avatar-page-image-too-large-error-2 = Datoteka s sliko je prevelika za nalaganje

## Password change page

pw-change-header =
    .title = Spremeni geslo
pw-8-chars = vsaj 8 znakov
pw-not-email = ni vaš e-poštni naslov
pw-change-must-match = se mora ujemati s potrditvijo
pw-commonly-used = ni eno od pogostih gesel
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Ostanite varni – ne reciklirajte gesel. Oglejte si več nasvetov za <linkExternal>ustvarjanje močnih gesel</linkExternal>.
pw-change-cancel-button = Prekliči
pw-change-save-button = Shrani
pw-change-forgot-password-link = Ste pozabili geslo?
pw-change-current-password =
    .label = Vnesite trenutno geslo
pw-change-new-password =
    .label = Vnesite novo geslo
pw-change-confirm-password =
    .label = Potrdite novo geslo
pw-change-success-alert-2 = Geslo posodobljeno

## Password create page

pw-create-header =
    .title = Ustvari geslo
pw-create-success-alert-2 = Geslo nastavljeno
pw-create-error-2 = Oprostite, prišlo je do težave pri nastavljanju gesla

## Delete account page

delete-account-header =
    .title = Izbriši račun
delete-account-step-1-2 = Korak 1 od 2
delete-account-step-2-2 = Korak 2 od 2
delete-account-confirm-title-4 = Morda ste svoj { -product-mozilla-account(sklon: "tozilnik") } povezali z enim ali več izmed naslednjih izdelkov ali storitev { -brand-mozilla(sklon: "rodilnik") }, ki vam zagotavljajo varnost in produktivnost na spletu:
delete-account-product-mozilla-account = { -product-mozilla-account(zacetnica: "velika") }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Sinhronizacija podatkov { -brand-firefox(sklon: "tozilnik") }
delete-account-product-firefox-addons = Dodatki za { -brand-firefox }
delete-account-acknowledge = Zavedajte se, da boste z izbrisom računa:
delete-account-chk-box-1-v4 =
    .label = preklicali vse plačane naročnine
delete-account-chk-box-2 =
    .label = lahko izgubili shranjene podatke in možnosti v izdelkih { -brand-mozilla(sklon: "rodilnik") }
delete-account-chk-box-3 =
    .label = pri ponovni aktivaciji tega e-poštnega računa morda ne boste mogli obnoviti shranjenih podatkov
delete-account-chk-box-4 =
    .label = izbrisali vse razširitve in teme, ki ste jih objavili na addons.mozilla.org
delete-account-continue-button = Nadaljuj
delete-account-delete-button-passwordless = Izbriši račun
delete-account-password-input =
    .label = Vnesite geslo
delete-account-cancel-button = Prekliči
delete-account-delete-button-2 = Izbriši

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Izbriši sinhronizirane podatke
delete-sync-data-back-button-title = Nazaj na nastavitve
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Vaši sinhronizirani podatki so bili izbrisani iz strežnikov { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Vaši sinhronizirani podatki so bili izbrisani iz strežnikov { -brand-mozilla }. Podatki se bodo sinhronizirali nazaj, kjerkoli ste še prijavljeni.
delete-sync-data-error = Sinhroniziranih podatkov iz strežnikov podjetja { -brand-mozilla } ni bilo mogoče izbrisati. Poskusite znova pozneje.
delete-sync-data-sign-out-error = Vaši sinhronizirani podatki so bili izbrisani iz strežnikov { -brand-mozilla }. Iz nekaterih naprav se ni bilo mogoče odjaviti. Poskusite znova pozneje.

## Display name page

display-name-page-title =
    .title = Prikazno ime
display-name-input =
    .label = Vnesite prikazno ime
submit-display-name = Shrani
cancel-display-name = Prekliči
display-name-update-error-2 = Prišlo je do napake pri spremembi prikaznega imena
display-name-success-alert-2 = Prikazno ime posodobljeno

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Ustvarjanje ključa za dostop …
page-passkey-add-follow-prompts = Sledite navodilom na svoji napravi.
page-passkey-add-cancel = Prekliči

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Ključ za dostop ustvarjen
page-passkey-add-error-system-v2 = Pri ustvarjanju ključa za dostop je prišlo do težave. Poskusite znova pozneje.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Nedavna dejavnost v računu
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Prikaži več
recent-activity-account-create-v2 = Račun ustvarjen
recent-activity-account-disable-v2 = Račun onemogočen
recent-activity-account-enable-v2 = Račun omogočen
recent-activity-account-login-v2 = Prijava v račun se je začela
recent-activity-account-reset-v2 = Ponastavitev gesla se je začela
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Zavrnjena e-pošta odstranjena
recent-activity-account-login-failure = Neuspel poskus prijave v račun
recent-activity-account-two-factor-added = Omogočena overitev v dveh korakih
recent-activity-account-two-factor-requested = Zahteva po overitvi v dveh korakih
recent-activity-account-two-factor-failure = Neuspela overitev v dveh korakih
recent-activity-account-two-factor-success = Uspešna overitev v dveh korakih
recent-activity-account-two-factor-removed = Overitev v dveh korakih odstranjena
recent-activity-account-password-reset-requested = Račun zahteva ponastavitev gesla
recent-activity-account-password-reset-success = Ponastavitev gesla za račun je bila uspešna
recent-activity-account-recovery-key-added = Omogočen ključ za obnovitev računa
recent-activity-account-recovery-key-verification-failure = Neuspelo preverjanje ključa za obnovitev računa
recent-activity-account-recovery-key-verification-success = Uspešno preverjanje ključa za obnovitev računa
recent-activity-account-recovery-key-removed = Odstranjen ključ za obnovitev računa
recent-activity-account-password-added = Dodano novo geslo
recent-activity-account-password-changed = Spremenjeno geslo
recent-activity-account-secondary-email-added = Dodan pomožni e-poštni naslov
recent-activity-account-secondary-email-removed = Odstranjen pomožni e-poštni naslov
recent-activity-account-emails-swapped = Zamenjana glavni in pomožni e-poštni naslov
recent-activity-session-destroy = Odjavljeno iz seje
recent-activity-account-recovery-phone-send-code = Telefonska koda za obnovitev poslana
recent-activity-account-recovery-phone-setup-complete = Nastavitev telefonske številke za obnovitev končana
recent-activity-account-recovery-phone-signin-complete = Prijava s telefonsko številko za obnovitev je končana
recent-activity-account-recovery-phone-signin-failed = Prijava z obnovitveno telefonsko številko ni uspela
recent-activity-account-recovery-phone-removed = Telefonska številka za obnovitev je odstranjena
recent-activity-account-recovery-codes-replaced = Obnovitvene kode so zamenjane
recent-activity-account-recovery-codes-created = Obnovitvene kode so ustvarjene
recent-activity-account-recovery-codes-signin-complete = Prijava z obnovitvenimi kodami dokončana
recent-activity-password-reset-otp-sent = Potrditvena koda za ponastavitev gesla poslana
recent-activity-password-reset-otp-verified = Potrditvena koda za ponastavitev gesla potrjena
recent-activity-must-reset-password = Zahtevana je ponastavitev gesla
recent-activity-account-recovery-phone-replace-complete = Telefonska številka za obnovitev zamenjana
recent-activity-account-recovery-phone-replace-failure = Menjava telefonske številke za obnovitev ni uspela
recent-activity-account-two-factor-replace-success = Overitev v dveh korakih je zamenjana
recent-activity-account-two-factor-replace-failure = Zamenjava overjanja v dveh korakih ni uspela
recent-activity-account-recovery-phone-setup-failed = Nastavitev telefonske številke za obnovitev ni uspela
recent-activity-account-recovery-phone-reset-password-complete = Ponastavitev gesla s telefonsko številko za obnovitev dokončana
recent-activity-account-recovery-phone-reset-password-failed = Ponastavitev gesla s telefonsko številko za obnovitev ni uspela
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Zahtevano je pooblastilo za spremembe računa
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Sprememba računa je dovoljena
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Pooblastitev sprememb računa ni uspela
recent-activity-account-passkey-registration-success = Ključ za dostop dodan
recent-activity-account-passkey-registration-failure = Registracija ključa za dostop ni uspela
recent-activity-account-passkey-removed = Ključ za dostop odstranjen
recent-activity-account-passkey-authentication-success = Prijava s ključem za dostop opravljena
recent-activity-account-passkey-authentication-failure = Prijava s ključem za dostop ni uspela
recent-activity-account-passwordless-login-otp-sent = Koda za prijavo brez gesla poslana
recent-activity-account-passwordless-login-otp-failed = Koda za prijavo brez gesla ni uspela
recent-activity-account-passwordless-login-otp-verified = Koda za prijavo brez gesla je preverjena
recent-activity-account-passwordless-registration-complete = Registracija računa brez gesla končana
recent-activity-account-recovery-codes-set = Kode za obnovitev so nastavljene
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Ključ za dostop je omogočen za sinhronizacijo
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Nastavitev sinhronizacije s ključem za dostop ni uspela
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Dostop za sinhronizacijo gesel je odstranjen
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Odstranjevanje dostopa za sinhronizacijo gesel ni uspelo
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Dostop za sinhronizacijo gesel je bil po ponastavitvi gesla odstranjen
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Drugačna dejavnost v računu

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Ključ za obnovitev računa
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Nazaj na nastavitve

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Odstrani telefonsko številko za obnovitev
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = S tem boste odstranili telefonsko številko za obnovitev <strong>{ $formattedFullPhoneNumber }</strong>.
settings-recovery-phone-remove-recommend = Priporočamo vam, da to metodo ohranite, ker je preprostejša kot shranjevanje rezervnih overitvenih kod.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Če ga izbrišete, se prepričajte, da imate še vedno shranjene rezervne overitvene kode. <linkExternal>Primerjajte metode obnovitve</linkExternal>
settings-recovery-phone-remove-button = Odstrani telefonsko številko
settings-recovery-phone-remove-cancel = Prekliči
settings-recovery-phone-remove-success = Telefonska številka za obnovitev je odstranjena

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Dodaj telefonsko številko za obnovitev
page-change-recovery-phone = Spremeni telefonsko številko za obnovitev
page-setup-recovery-phone-back-button-title = Nazaj na nastavitve
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Spremeni telefonsko številko

## Add secondary email page

add-secondary-email-step-1 = Korak 1 od 2
add-secondary-email-error-2 = Pri dodajanju tega e-poštnega naslova je prišlo do napake
add-secondary-email-page-title =
    .title = Pomožni e-poštni naslov
add-secondary-email-enter-address =
    .label = Vnesite e-poštni naslov
add-secondary-email-cancel-button = Prekliči
add-secondary-email-save-button = Shrani
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Za pomožni naslov ni mogoče uporabiti e-poštne maske

## Verify secondary email page

add-secondary-email-step-2 = Korak 2 od 2
verify-secondary-email-page-title =
    .title = Pomožni e-poštni naslov
verify-secondary-email-verification-code-2 =
    .label = Vnesite potrditveno kodo
verify-secondary-email-cancel-button = Prekliči
verify-secondary-email-verify-button-2 = Potrdi
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = V roku 5 minut vnesite potrditveno kodo, ki je bila poslana na <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } uspešno dodan
verify-secondary-email-resend-code-button = Ponovno pošlji potrditveno kodo

##

# Link to delete account on main Settings page
delete-account-link = Izbriši račun
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Prijava uspešna. Vaš { -product-mozilla-account } in podatki bodo ostali aktivni.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Ugotovite, kje so razkriti vaši zasebni podatki, in prevzemite nadzor
# Links out to the Monitor site
product-promo-monitor-cta = Zagotovite si brezplačen pregled
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Zaščitite se z dodatnim slojem anonimnosti pri brskanju.
# Links out to the VPN site
product-promo-vpn-cta = Prejmite { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Slika
profile-display-name =
    .header = Prikazno ime
profile-primary-email =
    .header = Glavna e-pošta

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Korak { $currentStep } od { $numberOfSteps }.

## Security section of Setting

security-heading = Varnost
security-password =
    .header = Geslo
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Ustvarjeno { $date }
security-not-set = Ni nastavljeno
security-action-create = Ustvari
security-set-password = Nastavite geslo za sinhronizacijo in uporabo nekaterih varnostnih možnosti računa.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Oglejte si nedavno dejavnost v računu
signout-sync-header = Seja je potekla
signout-sync-session-expired = Oprostite, prišlo je do napake. V meniju brskalnika se odjavite in poskusite znova.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Seja je potekla

## SubRow component

tfa-row-backup-codes-title = Rezervne overitvene kode
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Ni razpoložljivih kod
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } preostala koda
        [two] { $numCodesAvailable } preostali kodi
        [few] { $numCodesAvailable } preostale kode
       *[other] { $numCodesAvailable } preostalih kod
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Ustvari nove kode
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Dodaj
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = To je najvarnejša metoda obnovitve, če nimate možnosti uporabe mobilne naprave ali aplikacije za overitev.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefonska številka za obnovitev
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Telefonska številka ni dodana
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Spremeni
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Dodaj
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Odstrani
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Odstranite telefonsko številko za obnovitev
tfa-row-backup-phone-delete-restriction-v2 = Če želite odstraniti telefonsko številko za obnovitev, najprej dodajte rezervne overitvene kode ali onemogočite overjanje v dveh korakih, da preprečite izgubo dostopa do računa.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = To je najpreprostejša metoda obnovitve, če nimate možnosti uporabe aplikacije za overitev.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Spoznajte tveganje zamenjave SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Ustvarjen: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Nazadnje uporabljen: { $lastUsedDate }
passkey-sub-row-delete-title = Izbriši ključ za dostop
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Izbriši { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Odstrani
passkey-delete-modal-heading = Želite izbrisati svoj ključ za dostop?
passkey-delete-modal-content-v3 = To geslo bo odstranjeno iz vašega računa. Prijaviti se boste morali z geslom, drugim ključem ali povezanim računom.
passkey-delete-modal-cancel-button = Prekliči
passkey-delete-modal-confirm-button = Izbriši ključ za dostop
passkey-delete-success = Ključ za dostop izbrisan
passkey-delete-error = Pri brisanju ključa za dostop je prišlo do težave. Poskusite znova čez nekaj minut.
passkey-sub-row-rename-title = Preimenuj ključ za dostop
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Preimenuj { $nickname }
passkey-rename-modal-heading = Preimenuj ključ za dostop
passkey-rename-modal-description = Vnesite novo ime za ta ključ za dostop.
passkey-rename-input-label = Ime ključa za dostop
passkey-rename-save-button = Shrani
passkey-rename-cancel-button = Prekliči
passkey-rename-error-empty = Vnesite ime za ta ključ za dostop
passkey-rename-error-too-long = Ime mora vsebovati manj kot 256 znakov.
passkey-rename-error-invalid = Dovoljene so samo črke, številke, ločila in simboli.
passkey-rename-error-duplicate = Ključ za dostop s tem imenom že obstaja
passkey-rename-success = Ključ za dostop preimenovan
passkey-rename-error = Pri preimenovanju ključa za dostop je prišlo do napake. Poskusite znova čez nekaj minut.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Izključi
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Vključi
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Pošiljanje …
switch-is-on = vključeno
switch-is-off = izključeno

## Sub-section row Defaults

row-defaults-action-add = Dodaj
row-defaults-action-change = Spremeni
row-defaults-action-disable = Onemogoči
row-defaults-status = Brez

## UnitRowPasskey

passkey-row-header = Ključi za dostop
passkey-row-enabled = Omogočeni
passkey-row-not-set = Niso nastavljeni
passkey-row-action-create = Ustvari
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Ustvari geslo
passkey-row-description = Naredite prijavo preprostejšo in varnejšo z dostopom do računa s telefonom ali drugo podprto napravo.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Več o tem
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Uporabili ste vse ključe za dostop ({ $count }). Pred ustvarjanjem novega izbrišite enega izmed obstoječih.
        [two] Uporabili ste vse ključe za dostop ({ $count }). Pred ustvarjanjem novega izbrišite enega izmed obstoječih.
        [few] Uporabili ste vse { $count } ključe za dostop. Pred ustvarjanjem novega izbrišite enega izmed obstoječih.
       *[other] Uporabili ste vseh { $count } ključe za dostop. Pred ustvarjanjem novega izbrišite enega izmed obstoječih.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Dosegli ste največje dovoljeno število ključev za dostop.

## Account recovery key sub-section on main Settings page

rk-header-1 = Ključ za obnovitev računa
rk-enabled = Omogočen
rk-not-set = Ni nastavljen
rk-action-create = Ustvari
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Spremeni
rk-action-remove = Odstrani
rk-key-removed-2 = Ključ za obnovitev računa odstranjen
rk-cannot-remove-key = Ključa za obnovitev računa ni bilo mogoče odstraniti.
rk-refresh-key-1 = Osveži ključ za obnovitev računa
rk-content-explain = Obnovite svoje podatke, če pozabite geslo.
rk-cannot-verify-session-4 = Oprostite, prišlo je do težave pri potrjevanju vaše seje
rk-remove-modal-heading-1 = Odstrani ključ za obnovitev računa?
rk-remove-modal-content-1 =
    V primeru, da ponastavite geslo, obnovitvenega ključa
    ne boste mogli uporabiti za dostop do podatkov. Tega dejanja ne morete razveljaviti.
rk-remove-error-2 = Ključa za obnovitev računa ni bilo mogoče odstraniti
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Izbriši ključ za obnovitev računa

## Secondary email sub-section on main Settings page

se-heading = Pomožni e-poštni naslov
    .header = Pomožni e-poštni naslov
se-cannot-refresh-email = Oprostite, prišlo je do težave pri osveževanju e-poštnega naslova.
se-cannot-resend-code-3 = Prišlo je do napake pri ponovnem pošiljanju potrditvene kode
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } je zdaj vaš glavni e-poštni naslov
se-set-primary-error-2 = Oprostite, pri spreminjanju glavnega e-poštnega naslova je prišlo do težave
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } uspešno izbrisan
se-delete-email-error-2 = Oprostite, pri brisanju tega sporočila je prišlo do težave
se-verify-session-3 = Za izvedbo tega dejanja boste morali potrditi svojo trenutno sejo
se-verify-session-error-3 = Oprostite, prišlo je do težave pri potrjevanju vaše seje
# Button to remove the secondary email
se-remove-email =
    .title = Odstrani e-poštni naslov
# Button to refresh secondary email status
se-refresh-email =
    .title = Osveži e-poštni naslov
se-unverified-2 = nepotrjeno
se-resend-code-2 =
    Potrebna je potrditev. <button>Ponovno pošlji potrditveno kodo</button>,
    če ni prispela med prejeto ali neželeno pošto.
# Button to make secondary email the primary
se-make-primary = Nastavi kot glavno
se-default-content = Obdržite dostop do svojega računa v primeru, da se ne morete prijaviti v glavni e-poštni naslov.
se-content-note-1 =
    Opomba: pomožni e-poštni naslov ne bo obnovil vaših podatkov – za to
    boste potrebovali <a>ključ za obnovitev računa</a>.
# Default value for the secondary email
se-secondary-email-none = Brez

## Two Step Auth sub-section on Settings main page

tfa-row-header = Overitev v dveh korakih
tfa-row-enabled = Omogočena
tfa-row-disabled-status = Onemogočena
tfa-row-action-add = Dodaj
tfa-row-action-disable = Onemogoči
tfa-row-action-change = Spremeni
tfa-row-button-refresh =
    .title = Osveži overitev v dveh korakih
tfa-row-cannot-refresh =
    Oprostite, prišlo je do težave pri osveževanju
    overitve v dveh korakih.
tfa-row-enabled-description = Vaš račun je zaščiten s overjanjem v dveh korakih. Ob prijavi v { -product-mozilla-account(sklon: "tozilnik") } boste morali vnesti enkratno geslo iz aplikacije za overjanje.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Kako to ščiti vaš račun
tfa-row-disabled-description-v2 = Dodatno zavarujte svoj račun z uporabo zunanje aplikacije za overjanje kot drugega koraka pri prijavi.
tfa-row-cannot-verify-session-4 = Oprostite, prišlo je do težave pri potrjevanju vaše seje
tfa-row-disable-modal-heading = Ali želite onemogočiti overitev v dveh korakih?
tfa-row-disable-modal-confirm = Onemogoči
tfa-row-disable-modal-explain-1 =
    Tega dejanja ne morete razveljaviti. Imate tudi
    možnost <linkExternal>zamenjave rezervnih overitvenih kod</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Overitev v dveh korakih je onemogočena
tfa-row-cannot-disable-2 = Overitve v dveh korakih ni bilo mogoče izključiti
tfa-row-verify-session-info = Za nastavitev overjanja v dveh korakih morate potrditi svojo trenutno sejo

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Z nadaljevanjem se strinjate z naslednjim:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>pogoji uporabe</termsLink> in <privacyLink>obvestilo o zasebnosti</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>pogoji uporabe</mozillaAccountsTos> in <mozillaAccountsPrivacy>obvestilo o zasebnosti</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Z nadaljevanjem se strinjate s <mozillaAccountsTos>pogoji storitve</mozillaAccountsTos> in <mozillaAccountsPrivacy>obvestilom o zasebnosti</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = ali
continue-with-google-button = Nadaljuj z { -brand-google(sklon: "orodnik") }
continue-with-apple-button = Nadaljuj z { -brand-apple(sklon: "orodnik") }

## Auth-server based errors that originate from backend service

auth-error-102 = Neznan račun
auth-error-103 = Napačno geslo
auth-error-105-2 = Neveljavna potrditvena koda
auth-error-110 = Neveljaven žeton
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Preveč poskusov. Poskusite znova pozneje.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Preveč poskusov. Poskusite znova { $retryAfter }.
auth-error-125 = Zahteva je bila zavrnjena iz varnostnih razlogov
auth-error-129-2 = Vnesli ste neveljavno telefonsko številko. Preverite in poskusite znova.
auth-error-138-2 = Nepotrjena seja
auth-error-139 = Pomožni e-poštni naslov mora biti drugačen od naslova računa
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Ta e-poštni naslov je rezerviran za drug račun. Poskusite znova pozneje ali uporabite drug naslov.
auth-error-155 = Žetona TOTP ni mogoče najti
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Rezervne overitvene kode ni bilo mogoče najti
auth-error-159 = Neveljaven ključ za obnovitev računa
auth-error-183-2 = Neveljavna ali pretečena potrditvena koda
auth-error-202 = Funkcija ni omogočena
auth-error-203 = Sistem ni dosegljiv, poskusite znova pozneje
auth-error-206 = Gesla ni mogoče ustvariti – geslo je že nastavljeno
auth-error-214 = Telefonska številka za obnovitev že obstaja
auth-error-215 = Telefonska številka za obnovitev ne obstaja
auth-error-216 = Dosežena omejitev števila besedilnih sporočil
auth-error-218 = Telefonske številke za obnovitev ni mogoče odstraniti, ker manjkajo rezervne overitvene kode.
auth-error-219 = To telefonsko številko je registriralo preveč računov. Poskusite z drugo številko.
auth-error-224 = Ključa za dostop ni bilo mogoče najti
auth-error-225 = Ključ za dostop je že registriran
auth-error-226 = Dosežena je omejitev ključev za dostop
auth-error-227 = Overjanje s ključem za dostop ni uspelo
auth-error-228 = Registracija ključa za dostop ni uspela
auth-error-233 = Če želite ustvariti geslo, nastavite zaklepanje zaslona, PIN, prstni odtis ali prepoznavanje obraza v napravi ali varnostni ključ. Nato poskusite znova.
auth-error-238 = Izziv gesla je spodletel
auth-error-239 = Žal vašega računa nismo mogli izbrisati. Poskusite znova ali pa se obrnite na podporo, če težava vztraja.
auth-error-240 = Ta račun je onemogočen
auth-error-999 = Nepričakovana napaka
auth-error-1001 = Poskus prijave preklican
auth-error-1002 = Seja je potekla. Za nadaljevanje se prijavite.
auth-error-1003 = Lokalna shramba ali piškotki so še vedno onemogočeni
auth-error-1008 = Novo geslo mora biti drugačno
auth-error-1010 = Zahtevano je veljavno geslo
auth-error-1011 = Zahtevan je veljaven e-poštni naslov
auth-error-1018 = Vaša potrditvena e-pošta se je pravkar vrnila. Ste se zatipkali v e-poštnem naslovu?
auth-error-1020 = Napačen naslov? firefox.com ni veljaven ponudnik e-pošte
auth-error-1031 = Za registracijo morate vnesti svojo starost
auth-error-1032 = Za registracijo morate vnesti veljavno starost
auth-error-1054 = Neveljavna koda za overitev v dveh korakih
auth-error-1056 = Neveljavna rezervna overitvena koda
auth-error-1062 = Neveljavna preusmeritev
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Napačen naslov? { $domain } ni veljavna e-poštna storitev
auth-error-1066 = Za ustvaritev računa ni mogoče uporabiti e-poštne maske.
auth-error-1067 = Napačen e-poštni naslov?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Številka, ki se končuje na { $lastFourPhoneNumber }
oauth-error-1000 = Nekaj je šlo narobe. Zaprite ta zavihek in poskusite znova.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Nastavitev ključa za dostop ni uspela ali ni na voljo. Poskusite znova ali izberite drugo metodo.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Nastavitev gesla ni na voljo za to napravo. Naprava je že registrirana ali pa je bil postopek nastavitve preklican.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Nastavitev ključa za dostop je bila preklicana. Poskusite znova.
passkey-registration-canceled-v2 = Nastavitev gesla je potekla ali je bila preklicana.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Več o tem
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Vaš brskalnik ali naprava ne podpira ključev za dostop.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Več o tem
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Nastavitev gesla ni bila končana. Poskusite z drugo metodo ali napravo.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Več o tem
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Na tej strani ni mogoče nastaviti gesel. Uporabite varno spletno mesto in poskusite znova.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = To geslo je že registrirano. Uporabite ga za prijavo ali dodajanje drugega gesla.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nismo mogli dostopati do overitelja. Poskusite znova ali izberite drugo metodo.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Nastavitev gesla ni na voljo za to napravo. Poskusite z drugo metodo ali napravo.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Nastavitev gesla ni uspela. Poskusite znova ali izberite drugo metodo.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Prijava z geslom ni mogoča
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Poskusite znova ali uporabite drugo možnost prijave.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Kako uporabljati gesla
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Prijava z geslom je spodletela ali pa je nedosegljiva. Poskusite znova ali izberite drugo metodo.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Nastavitev gesla ni na voljo za to napravo. Poskusite znova ali izberite drug način.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Časovna omejitev za zahtevanje gesla je potekla. Prosimo, poskusite znova.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Čas za prijavo z geslom je potekel. Poskusite znova.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Vaš brskalnik ali naprava ne podpira ključev za dostop.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Gesli na tej strani ni mogoče uporabiti. Preverite, ali ste na pravem varnem spletnem mestu, in poskusite znova.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Pri uporabi ključa za dostop je prišlo do napake. Poskusite znova ali uporabite drug način prijave.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nismo mogli dostopati do overitelja. Poskusite znova ali uporabite drug način prijave.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Nekaj je šlo narobe. Poskusite znova ali izberite drug način prijave.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Ključ za dostop ni prepoznan. Uporabite drug način prijave.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Prijavljeni ste v { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-pošta potrjena
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Prijava potrjena
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Za dokončanje namestitve se prijavite v ta { -brand-firefox }
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Prijava
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Še vedno dodajate naprave? Za dokončanje namestitve se prijavite v { -brand-firefox } na drugi napravi
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Za dokončanje namestitve se prijavite v { -brand-firefox } na drugi napravi
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Želite prenesti svoje zavihke, zaznamke in gesla na drugo napravo?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Poveži drugo napravo
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Ne zdaj
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Za dokončanje namestitve se prijavite v { -brand-firefox } za Android
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Za dokončanje namestitve se prijavite v { -brand-firefox } za iOS
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Povezovanje druge naprave

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Lokalna shramba in piškotki so zahtevani
cookies-disabled-enable-prompt-2 = Za dostop do { -product-mozilla-account(sklon: "rodilnik") } v brskalniku omogočite piškotke in lokalno shrambo. Na ta način boste med drugim omogočili, da si vas bo brskalnik zapomnil med sejami.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Poskusi znova
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Več o tem
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Zahtevani so piškotki in lokalna shramba

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Prijavite se ali ustvarite račun
index-header = Vnesite e-poštni naslov
index-sync-header = Nadaljujte v { -product-mozilla-account(sklon: "tozilnik") }
index-sync-subheader = Sinhronizirajte gesla, zavihke in zaznamke na vseh mestih, kjer uporabljate { -brand-firefox(sklon: "tozilnik") }.
index-relay-header = Ustvarite e-poštno masko
index-relay-subheader = Navedite e-poštni naslov, na katerega želite posredovati sporočila s svoje e-poštne maske.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Nadaljuj na { $serviceName }
index-subheader-default = Nadaljuj na nastavitve računa
index-cta = Registracija ali prijava
index-account-info = { -product-mozilla-account } omogoča tudi dostop do izdelkov { -brand-mozilla(sklon: "rodilnik") }, ki bolj varujejo zasebnost.
index-email-input =
    .label = Vnesite e-poštni naslov
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Račun je bil uspešno izbrisan
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Vaši sinhronizirani podatki so bili izbrisani iz strežnikov { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Vaši sinhronizirani podatki so bili izbrisani iz strežnikov { -brand-mozilla }. Podatki se bodo sinhronizirali nazaj, kjerkoli ste še prijavljeni.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Vaša potrditvena e-pošta se je pravkar vrnila. Ste se zatipkali v e-poštnem naslovu?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Želite naslednjič preskočiti geslo?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Prijavljeni ste in je sinhronizacija vklopljena
inline-passwordless-sync-setup-heading = Želite naslednjič preskočiti geslo?
inline-passwordless-sync-setup-description = Uporabite to geslo za hitrejšo prijavo.
inline-passwordless-sync-setup-enable-button = Omogoči geslo
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Omogočanje …
inline-passwordless-sync-setup-not-now-button = Ne zdaj
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = To geslo je omogočeno za sinhronizacijo prijave
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Potrjevanje gesla se ni končalo
inline-passwordless-sync-setup-error-cancelled-description = Potrdite s svojim ključem, da naslednjič gesla izpustite.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Tega gesla za prijavo nismo mogli omogočiti. Naslednjič boste potrebovali geslo.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Opla! Ključa za obnovitev računa ni bilo mogoče ustvariti. Poskusite znova pozneje.
inline-recovery-key-setup-recovery-created = Ključ za obnovitev računa ustvarjen
inline-recovery-key-setup-download-header = Zavarujte svoj račun
inline-recovery-key-setup-download-subheader = Prenesite in shranite ga zdaj
inline-recovery-key-setup-download-info = Shranite ta ključ na mesto, ki si ga boste zapomnili – pozneje se na to stran ne boste mogli vrniti.
inline-recovery-key-setup-hint-header = Varnostno priporočilo
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Ustvarite ključ za obnovitev računa
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Prenesite ključ za obnovitev računa
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Dodaj namig za obnovitveni ključ
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Izberite način obnovitve
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Shranite rezervne kode
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Potrdite rezervno kodo
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Dodaj telefonsko številko za obnovitev
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Potrdite telefonsko številko za obnovitev
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Overitev v dveh korakih vklopljena

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Ne nastavi
inline-totp-setup-continue-button = Nadaljuj
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Okrepite varnost svojega računa z zahtevanjem overitvenih kod iz ene od <authenticationAppsLink>naslednjih aplikacij za overitev</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Omogočite overjanje v dveh korakih <span>za nadaljevanje na nastavitve računa</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Omogočite overjanje v dveh korakih <span>za nadaljevanje na { $serviceName }</span>
inline-totp-setup-ready-button = V stanju pripravljenosti.
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Skenirajte overitveno kodo <span>za nadaljevanje na { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Ročno vnesite kodo <span>za nadaljevanje na { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Skenirajte overitveno kodo <span>za nadaljevanje v nastavitve računa</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Ročno vnesite kodo <span>za nadaljevanje v nastavitve računa</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Vnesite ta tajni ključ v aplikacijo za overjanje. <toggleToQRButton>Ali želite raje skenirati kodo QR?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Skenirajte kodo QR v svoji aplikaciji za overjanje in nato vnesite overitveno kodo, ki jo ponuja. <toggleToManualModeButton>Ne morete skenirati kode?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Ko bo končano, bo začelo ustvarjati overitvene kode, ki jih lahko vnesete.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Overitvena koda
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Zahtevana je overitvena koda
tfa-qr-code-alt = S pomočjo kode { $code } nastavite dvostopenjsko overjanje v podprtih aplikacijah.
inline-totp-setup-page-title = Overitev v dveh korakih
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Nastavite overjanje v dveh korakih
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Povežite svojo aplikacijo za overitev

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Strani ni mogoče najti
page-not-found-description = Zahtevane strani ni mogoče najti. Obveščeni smo bili in bomo odpravili morebitne nedelujoče povezave.
page-not-found-home-button = Domov
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Strani ni mogoče najti

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Ste se pravkar prijavili v { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Da, odobri napravo
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Če to niste bili vi, <a>spremenite geslo</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Odobri prijavo v { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Naprava povezana
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Zdaj sinhronizirate z: { $deviceFamily } v sistemu { $deviceOS }
pair-auth-complete-sync-benefits-text = Zdaj lahko dostopate do odprtih zavihkov, gesel in zaznamkov na vseh svojih napravah.
pair-auth-complete-see-tabs-button = Prikaži zavihke s sinhroniziranih naprav
pair-auth-complete-manage-devices-link = Upravljanje naprav …

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Pripravljeni ste na pošiljanje zavihkov
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } za { $deviceOS } je povezan.
pair-auth-complete-send-tab-benefits = Takoj lahko začnete pošiljati odprte zavihke, gesla in zaznamke med napravami.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Naprava povezana
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Zavihki pripravljeni za pošiljanje

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Vnesite overitveno kodo <span>za nadaljevanje v nastavitve računa</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Vnesite overitveno kodo <span>za nadaljevanje na { $serviceName }</span>
auth-totp-instruction = Odprite aplikacijo za overjanje in vnesite kodo, ki jo predlaga.
auth-totp-input-label = Vnesite 6-mestno kodo
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Potrdi
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Zahtevana je overitvena koda
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Združi z overjanjem v dveh korakih

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Zdaj je zahtevana odobritev <span>z vaše druge naprave</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Odobri v drugi napravi

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Seznanitev naprav ni uspela
pair-failure-message-v2 = Namestitve ni bilo mogoče dokončati. Prijavite se s svojim e-poštnim naslovom.
pair-failure-try-again-link = Poskusi znova
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Seznanitev naprav ni uspela

## Pair index page

pair-sync-header = Sinhronizirajte { -brand-firefox } na telefonu ali tablici
pair-cad-header-v2 = Poveži drugo napravo
pair-already-have-firefox-paragraph = Že imate { -brand-firefox } na telefonu ali tablici?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Sinhronizirajte svojo napravo
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = ali prenesite Firefox
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Skenirajte in prenesite { -brand-firefox } za mobilne naprave ali si pošljite <linkExternal>povezavo za prenos</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Ne zdaj
pair-take-your-data-message = Vzemite zavihke, zaznamke in gesla kamorkoli greste s { -brand-firefox(sklon: "orodnik") }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Začni
# This is the aria label on the QR code image
pair-qr-code-aria-label = Koda QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Sinhronizirajte svojo izkušnjo s { -brand-firefox(sklon: "orodnik") }
# Description shown on the choice screen
pair-choice-description = Oglejte si shranjena gesla, zavihke, zgodovino brskanja in drugo – v vseh svojih napravah.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Prenesite ali odprite { -brand-firefox(sklon: "tozilnik") } na napravi, na katero želite pošiljati zavihke
# Legend for the radio button fieldset
pair-choice-legend = Izberite možnost, s katero želite nadaljevati:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = { -brand-firefox(sklon: "tozilnik") } za mobilne naprave že imam
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Če že imate { -brand-firefox(sklon: "tozilnik") } na mobilni napravi, kar začnite s sinhronizacijo.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nimam { -brand-firefox(sklon: "rodilnik") } za mobilno napravo
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Prenesite { -brand-firefox(sklon: "tozilnik") } na svojo mobilno napravo, nato pa zaženite sinhronizacijo.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Nadaljuj
# Success banner shown after signing in
pair-signed-in-successfully = Prijava uspešna!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Račun ustvarjen. Sinhronizacija se je začela.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Geslo ustvarjeno. Sinhronizacija se je začela.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Prenesite { -brand-firefox } za mobilne naprave
# Description for the download screen
pair-download-description = Za sinhronizacijo { -brand-firefox(sklon: "rodilnik") } na telefonu ali tablici morate najprej prenesti { -brand-firefox(sklon: "tozilnik") } za mobilne naprave. To storite tako:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>{ $stepNumber }. korak</b>: Prenesite { -brand-firefox(sklon: "tozilnik") }, tako da z mobilno napravo poslikate to QR-kodo:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>{ $stepNumber }. korak</b>: Izberite "Nadaljuj na sinhronizacijo" za sinhronizacijo { -brand-firefox(sklon: "rodilnik") } z mobilno napravo.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Nadaljuj na sinhronizacijo
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Poveži drugo napravo
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Pošljite zavihke v drugo napravo
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Prenesite { -brand-firefox(sklon: "tozilnik") } za mobilne naprave

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Naprava povezana
pair-success-message-2 = Seznanjanje uspešno.
pair-success-tab-close-message = Ta zavihek bo { -brand-firefox } samodejno zaprl.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Naprava povezana

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Potrdi seznanitev <span>za { $email }</span>
pair-supp-allow-confirm-button = Potrdi seznanitev
pair-supp-allow-cancel-link = Prekliči
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Potrdi seznanitev

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Zdaj je zahtevana odobritev <span>z vaše druge naprave</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Odobri v drugi napravi

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Seznani s pomočjo aplikacije
pair-unsupported-message = Ste uporabili sistemsko kamero? Seznanitev morate opraviti v aplikaciji { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Opla! Videti je, da ne uporabljate { -brand-firefox(sklon: "rodilnik") }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Preklopite na { -brand-firefox(sklon: "tozilnik") } in odprite to stran za povezavo druge naprave.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Opla! Videti je, da ne uporabljate { -brand-firefox(sklon: "rodilnik") }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Povezovanje mobilne naprave z { -product-mozilla-account(sklon: "orodnik") }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Odprite { -brand-firefox(sklon: "tozilnik") } na računalniku, obiščite <b>firefox.com/pair</b> in sledite navodilom na zaslonu za povezavo mobilne naprave.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Več o tem
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Opla! Prišlo je do napake.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zaprite ta zavihek in poskusite znova.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Zahtevan je { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Seznani s pomočjo aplikacije
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Povežite mobilno napravo
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Prišlo je do napake

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Ali želite odobriti prijavo?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Da, odobri prijavo
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Niste bili vi? <changePassword>Spremenite geslo</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Odobri prijavo

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Nadaljujte na mobilni napravi
pair2-authority-continue-on-mobile-description = Sledite navodilom na telefonu ali tablici.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Prekliči
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Nadaljujte na mobilni napravi

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Odprite { -brand-firefox } za sinhronizacijo
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Če želite nastaviti sinhronizacijo med napravami, v tej napravi odprite { -brand-firefox } in obiščite <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Prenesi { -brand-firefox(sklon: "tozilnik") }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Odprite { -brand-firefox } za sinhronizacijo

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Skenirajte za povezavo mobilne naprave
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Skenirajte kodo QR s telefonom ali tablico za sinhronizacijo zaznamkov, zavihkov in drugih podatkov v storitvi { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Koda QR za povezavo mobilne naprave
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Drugi načini prijave
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Preskoči za zdaj
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Skenirajte za povezavo mobilne naprave

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Vaša naprava je povezana
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Sinhronizacija je v teku. Lahko traja nekaj časa, preden se vaši sinhronizirani podatki pojavijo. Lahko nadaljujte z brskanjem.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Nastavitve sinhronizacije
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Naprava povezana

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Še vedno želite povezati napravo?
pair2-authority-timeout-and-cancel-timeout-description = Kaže, da nam je potekla časovna omejitev. Poskusite znova, če še vedno želite povezati mobilno napravo in sinhronizirati podatke v storitvi { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Preklicano
pair2-authority-timeout-and-cancel-canceled-description = Če si premislite ali želite povezati drugo napravo, poskusite znova.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Poskusi znova
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Nastavitve sinhronizacije
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Povezava je potekla
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Seznanjanje preklicano

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Še zadnji korak pred sinhronizacijo
pair2-supplicant-approve-sign-in-instruction = Odobrite prijavo na računalniku.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Prekliči
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Zadnji korak pred sinhronizacijo

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Želite to napravo povezati z računom?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Poveži
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Prekliči
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Poveži to napravo

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Odprite { -brand-firefox } v tej napravi
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Prenesite { -brand-firefox } in sinhronizirajte zaznamke, zgodovino in drugo med napravami.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Nadaljuj v { -brand-firefox(sklon: "mestnik") }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Odpiranje { -brand-firefox(sklon: "rodilnik") } …
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Prenesi { -brand-firefox(sklon: "tozilnik") }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = { -brand-firefox } že imam
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Več o tem
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Odprite { -brand-firefox } v tej napravi

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Dokončajte seznanjanje v aplikaciji

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Da povežete napravo
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Na računalniku odprite { -brand-firefox(sklon: "tozilnik") }, obiščite <b>firefox.com/pair</b> in po navodilih na zaslonu povežite mobilno napravo.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Več o tem
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Pripravljeno za skeniranje

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Vaša naprava je povezana
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Sinhronizacija je v teku. Lahko traja nekaj časa, preden se vaši sinhronizirani podatki pojavijo. Lahko nadaljujte z brskanjem.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Naprava povezana

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Kaže, da nam je potekla časovna omejitev
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Če želite povezati mobilno napravo in sinhronizirati podatke { -brand-firefox(sklon: "rodilnik") }, z računalnikom obiščite <b>firefox.com/pair</b>.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Preklicano
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Napravo lahko kadarkoli povežete tako, da z računalnikom obiščete <b>firefox.com/pair</b>.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Ta naprava je že prijavljena
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Za povezavo z namiznim računom se odjavite iz { -brand-firefox } v tej napravi in nato v računalniku obiščite <b>firefox.com/pair</b> za dokončanje prijave.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Povezava je potekla
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Seznanjanje preklicano
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Naprava je že prijavljena

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } želi dostop do:
permissions-label-email = E-poštni naslov
permissions-label-display-name = Prikazno ime
permissions-label-avatar = Slika računa
permissions-continue-button = Nadaljuj
permissions-cancel-button = Prekliči
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Preglejte dovoljenja

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Spremenite svoje geslo
force-password-change-info = Na vaši napravi { -product-mozilla-account } smo zaznali sumljivo vedenje. Za zaščito svojega računa ustvarite novo geslo. To geslo boste uporabili za ponovno prijavo v vse svoje storitve { -product-mozilla-account }.
force-password-change-data-info = Sinhronizirana zgodovina, zaznamki, prijave in drugi osebni podatki ne bodo izgubljeni.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Spremenite svoje geslo

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account(zacetnica: "velika") } potrjen
service-welcome-signin-success-banner = Prijava uspešna!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Naslednje: Vklopite VPN
service-welcome-vpn-description = Še koraki več za večjo zasebnost brskalnika. Pojdite na odprto ploščo in jo omogočite.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Vklopi VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Ustvarite geslo za sinhronizacijo
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = S tem se vaši podatki šifrirajo. Geslo mora biti drugačno od gesla vašega računa { -brand-google } ali { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = To geslo šifrira vaše sinhronizirane podatke in jih zagotavlja varno.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Ustvarite geslo za sinhronizacijo

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Počakajte, poteka preusmeritev na pooblaščeno aplikacijo.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Vnesite ključ za obnovitev računa
account-recovery-confirm-key-instruction = Ta ključ obnovi podatke, kot so gesla in zaznamki, ki so šifrirani shranjeni v strežnikih { -brand-firefox(sklon: "rodilnik") }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Vnesite 32-mestni ključ za obnovitev računa
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Vaš namig za shranjevanje je:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Nadaljuj
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Ne najdete ključa za obnovitev računa?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Ponastavi geslo z obnovitvenim ključem

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Ustvarite novo geslo
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Geslo je nastavljeno
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Pri nastavljanju gesla je prišlo do težave
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Uporabi ključ za obnovitev računa
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Vaše geslo je bilo ponastavljeno.
reset-password-complete-banner-message = Ne pozabite v nastavitvah { -product-mozilla-account(sklon: "rodilnik") } ustvariti novega ključa za obnovitev računa, da se izognete nadaljnjim težavam pri prijavi.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Ustvarite novo geslo
confirm-backup-code-reset-password-input-label = Vnesite 10-mestno kodo
confirm-backup-code-reset-password-confirm-button = Potrdi
confirm-backup-code-reset-password-subheader = Vnesite rezervno overitveno kodo
confirm-backup-code-reset-password-instruction = Vnesite eno izmed enkratnih kod, ki ste jih shranili ob nastavitvi overjanja v dveh korakih.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Se ne morete prijaviti?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Ponastavi geslo z rezervno kodo

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Preverite e-pošto
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Potrditveno kodo smo poslali na <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Vnesite 8-mestno kodo v 10 minutah
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Nadaljuj
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Znova pošlji kodo
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Uporabi drug račun
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Preverite e-pošto za ponastavitev gesla

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Ponastavite geslo
confirm-totp-reset-password-subheader-v2 = Vnesite kodo za overjanje v dveh korakih
confirm-totp-reset-password-instruction-v2 = V <strong>aplikaciji za overjanje</strong> ponastavite geslo.
confirm-totp-reset-password-trouble-code = Imate težave pri vnosu kode?
confirm-totp-reset-password-confirm-button = Potrdi
confirm-totp-reset-password-input-label-v2 = Vnesite 6-mestno kodo
confirm-totp-reset-password-use-different-account = Uporabi drug račun
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Ponastavi geslo z overjanjem v dveh korakih

## ResetPassword start page

password-reset-flow-heading = Ponastavite geslo
password-reset-forgot-heading = Ali ste pozabili geslo?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Raje poskusite se prijaviti z { -brand-google }, { -brand-apple } ali geslom.</signInLink> Ali vnesite svoj e-poštni naslov, mi pa vam bomo poslali kodo za ponastavitev gesla.
password-reset-email-input =
    .label = Vnesite e-poštni naslov
password-reset-submit-button-2 = Nadaljuj
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Ponastavitev gesla lahko vpliva na to, ali je mogoče obnoviti sinhronizirane podatke brskalnika. <learnMoreLink>Več o tem</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Ponastavite geslo

## ResetPasswordConfirmed

reset-password-complete-header = Vaše geslo je bilo ponastavljeno
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Nadaljuj na { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Ponastavitev gesla končana

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Ponastavite geslo
password-reset-recovery-method-subheader = Izberite način obnovitve
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Prepričajmo se, da ste to naredili vi. Uporabite svoje metode za obnovitev.
password-reset-recovery-method-phone = Telefonska številka za obnovitev
password-reset-recovery-method-code = Rezervne overitvene kode
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } preostala koda
        [two] { $numBackupCodes } preostali kodi
        [few] { $numBackupCodes } preostale kode
       *[other] { $numBackupCodes } preostalih kod
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Pri pošiljanju kode na telefonsko številko za obnovitev je prišlo do težave
password-reset-recovery-method-send-code-error-description = Poskusite znova pozneje ali uporabite rezervne overitvene kode.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Ponastavi geslo z obnovitveno metodo

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Ponastavite geslo
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Vnesite kodo za obnovitev
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Na telefonsko številko, ki se končuje s <span>{ $lastFourPhoneDigits }</span>, je bila poslana 6-mestna koda v obliki sporočila SMS. Koda poteče po 5 minutah. Ne delite je z nikomer.
reset-password-recovery-phone-input-label = Vnesite 6-mestno kodo
reset-password-recovery-phone-code-submit-button = Potrdi
reset-password-recovery-phone-resend-code-button = Znova pošlji kodo
reset-password-recovery-phone-resend-success = Koda poslana
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Se ne morete prijaviti?
reset-password-recovery-phone-send-code-error-heading = Pri pošiljanju kode je prišlo do težave
reset-password-recovery-phone-code-verification-error-heading = Pri preverjanju kode je prišlo do težave
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Poskusite znova kasneje.
reset-password-recovery-phone-invalid-code-error-description = Koda je neveljavna ali ji je potekla veljavnost.
reset-password-recovery-phone-invalid-code-error-link = Želite namesto tega uporabiti rezervne overitvene kode?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Ponastavite geslo s telefonsko številko za obnovitev
reset-password-with-recovery-key-verified-page-title = Ponastavitev gesla je uspela
reset-password-complete-new-password-saved = Novo geslo shranjeno!
reset-password-complete-recovery-key-created = Nov obnovitveni ključ za račun je ustvarjen. Prenesite in shranite ga zdaj.
reset-password-complete-recovery-key-download-info =
    Ta ključ je potreben za
    obnovitev podatkov, če pozabite geslo. <b>Prenesite ga in ga varno shranite
     zdaj, saj se pozneje ne boste več mogli vrniti na to stran.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Dodaj namig za obnovitveni ključ

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Napaka 500
server-error-description = Joj, nekaj je šlo narobe. Prejeli smo obvestilo in se lotimo popravka.
server-error-home-button = Domov
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Napaka strežnika

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Napaka:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Potrjevanje prijave …
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Napaka pri potrjevanju
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Potrditvena povezava je potekla
signin-link-expired-message-2 = Povezavi, ki ste jo kliknili, je potekla veljavnost ali pa je bila že uporabljena.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Napaka pri potrditvi prijave
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Potrjevanje prijave

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Vnesite svoje geslo
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Prijava
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Izberite način prijave
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Vnesite geslo <span>za { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Začni s sinhronizacijo
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Nadaljuj na { $serviceName }
signin-subheader-without-logo-default = Nadaljuj na nastavitve računa
signin-button = Prijava
signin-header = Prijava
signin-use-a-different-account-link = Uporabi drug račun
signin-forgot-password-link = Pozabljeno geslo?
signin-password-button-label = Geslo
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.
signin-code-expired-error = Koda je potekla. Prijavite se znova.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Nekaj je šlo narobe. Ponovno se prijavite.
signin-account-locked-banner-heading = Ponastavite geslo
signin-account-locked-banner-description = Vaš račun smo zaklenili, da bi ga zaščitili pred sumljivo dejavnostjo.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Ponastavite geslo za prijavo

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Povezavi, ki ste jo kliknili, je manjkalo nekaj znakov. Morda jo je pokvaril vaš poštni odjemalec. Poskusite jo previdno kopirati še enkrat.
report-signin-header = Prijavi nepooblaščeno prijavo?
report-signin-body = Prejeli ste sporočilo o poskusu dostopa do vašega računa. Želite to dejavnost prijaviti kot sumljivo?
report-signin-submit-button = Prijavi sumljivo dejavnost
report-signin-support-link = Zakaj se to dogaja?
report-signin-error = Pri pošiljanju poročila je prišlo do napake.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Prijavi nepooblaščeno prijavo
signin-bounced-header = Oprostite. Zaklenili smo vaš račun.
# $email (string) - The user's email.
signin-bounced-message = Potrditveno sporočilo, ki smo ga poslali na { $email }, je bilo vrnjeno, vaš račun pa smo zaradi zaščite vaših podatkov v { -brand-firefox(sklon: "mestnik") } zaklenili.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Če je to veljaven e-poštni naslov, <linkExternal>nam to sporočite</linkExternal> in pomagali vam bomo odkleniti vaš račun.
signin-bounced-create-new-account = Ne uporabljate več tega naslova? Ustvarite nov račun
back = Nazaj
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Račun zaklenjen

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Dokončaj prijavo
signin-passkey-fallback-heading = Vnesite geslo za sinhronizacijo
signin-passkey-fallback-body = Da ohranite svoje podatke varne, morate pri uporabi tega gesla vnesti svoje geslo.
signin-passkey-fallback-password-label = Geslo
signin-passkey-fallback-continue = Nadaljuj
signin-passkey-fallback-forgot-password-link = Ste pozabili geslo?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = V tej napravi je potrebno geslo
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Ta brskalnik ali naprava ne moreta uporabiti gesla za prijavo v sinhronizacijo sama po sebi.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Vašega gesla ni bilo mogoče odkleniti sinhronizacije
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Nekaj je šlo narobe, zato boste tokrat potrebovali geslo.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Več o tem
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Vnesite geslo za sinhronizacijo

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Vnesite potrditveno kodo
signin-passwordless-code-subheading = Če uporabljate to kodo, boste opravili samo en korak.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] V { $expirationMinutes } minuti vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
        [two] V { $expirationMinutes } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
        [few] V { $expirationMinutes } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
       *[other] V { $expirationMinutes } minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
    }
signin-passwordless-code-input-label-v2 = Vnesite 6-mestno kodo
signin-passwordless-code-confirm-button = Potrdi
signin-passwordless-code-required-error = Zahtevana je potrditvena koda
signin-passwordless-code-expired = Je koda potekla?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Pošlji novo kodo čez { $seconds } sekundo
        [two] Pošlji novo kodo čez { $seconds } sekundi
        [few] Pošlji novo kodo čez { $seconds } sekunde
       *[other] Pošlji novo kodo čez { $seconds } sekund
    }
signin-passwordless-code-resend-link = Pošlji novo kodo.
signin-passwordless-code-resend-error = Prišlo je do napake. Nove kode ni bilo mogoče poslati.
signin-passwordless-code-other-account-link = Uporabi drug račun

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Če uporabite to kodo, boste opravili samo en korak.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Overitev v dveh korakih je v vašem računu omogočena. Prijavite se s svojim geslom.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Prijava z e-poštno kodo
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Prijavite se z e-poštno kodo

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Prijava
signin-recovery-method-subheader = Izberite način obnovitve
signin-recovery-method-details = Prepričajmo se, da ste to naredili vi. Uporabite svoje metode za obnovitev.
signin-recovery-method-phone = Telefonska številka za obnovitev
signin-recovery-method-code-v2 = Rezervne overitvene kode
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } preostala koda
        [two] { $numBackupCodes } preostali kodi
        [few] { $numBackupCodes } preostale kode
       *[other] { $numBackupCodes } preostalih kod
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Pri pošiljanju kode na telefonsko številko za obnovitev je prišlo do težave
signin-recovery-method-send-code-error-description = Poskusite znova pozneje ali uporabite rezervne overitvene kode.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Prijava z obnovitvenim načinom

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Prijava
signin-recovery-code-sub-heading = Vnesite rezervno overitveno kodo
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Vnesite eno izmed enkratnih kod, ki ste jih shranili ob nastavitvi overjanja v dveh korakih.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Vnesite 10-mestno kodo
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Potrdi
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Uporabi telefonsko številko za obnovitev
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Se ne morete prijaviti?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Zahtevana je rezervna overitvena koda
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Pri pošiljanju kode na telefonsko številko za obnovitev je prišlo do težave
signin-recovery-code-use-phone-failure-description = Poskusite znova kasneje.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Prijavite se z rezervno kodo

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Prijava
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Vnesite kodo za obnovitev
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Na telefonsko številko, ki se končuje s <span>{ $lastFourPhoneDigits }</span>, je bila poslana 6-mestna koda v obliki sporočila SMS. Koda poteče po 5 minutah. Ne delite je z nikomer.
signin-recovery-phone-input-label = Vnesite 6-mestno kodo
signin-recovery-phone-code-submit-button = Potrdi
signin-recovery-phone-resend-code-button = Znova pošlji kodo
signin-recovery-phone-resend-success = Koda poslana
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Se ne morete prijaviti?
signin-recovery-phone-send-code-error-heading = Pri pošiljanju kode je prišlo do težave
signin-recovery-phone-code-verification-error-heading = Pri preverjanju kode je prišlo do težave
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Poskusite znova kasneje.
signin-recovery-phone-invalid-code-error-description = Koda je neveljavna ali ji je potekla veljavnost.
signin-recovery-phone-invalid-code-error-link = Želite namesto tega uporabiti rezervne overitvene kode?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Prijava uspešna. Če ponovno uporabite telefonsko številko za obnovitev, lahko veljajo omejitve.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Prijavite se s telefonsko številko za obnovitev

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Hvala za vašo pozornost
signin-reported-message = Naša ekipa je bila obveščena. Takšna poročila nam pomagajo odgnati vsiljivce.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Prijava sporočena

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Vnesite potrditveno kodo<span> za svoj { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = V 5 minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
signin-token-code-input-label-v2 = Vnesite 6-mestno kodo
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Potrdi
signin-token-code-code-expired = Je koda potekla?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Pošlji novo kodo.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Pošlji novo kodo čez { $seconds } sekundo
        [two] Pošlji novo kodo čez { $seconds } sekundi
        [few] Pošlji novo kodo čez { $seconds } sekunde
       *[other] Pošlji novo kodo čez { $seconds } sekund
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Zahtevana je potrditvena koda
signin-token-code-resend-error = Prišlo je do napake. Nove kode ni bilo mogoče poslati.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Potrdite prijavo z e-poštno kodo

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Prijava
signin-totp-code-subheader-v2 = Vnesite kodo za overjanje v dveh korakih
signin-totp-code-instruction-v4 = V <strong>aplikaciji za overjanje</strong> potrdite prijavo.
signin-totp-code-input-label-v4 = Vnesite 6-mestno kodo
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Zakaj se zahteva overjanje?
signin-totp-code-aal-banner-content = Za svoj račun ste nastavili overjanje v dveh korakih, vendar se na tej napravi še niste prijavili s kodo.
signin-totp-code-aal-sign-out = Odjava v tej napravi
signin-totp-code-aal-sign-out-error = Oprostite, prišlo je do težave pri odjavljanju
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Potrdi
signin-totp-code-other-account-link = Uporabi drug račun
signin-totp-code-recovery-code-link = Imate težave pri vnosu kode?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Zahtevana je overitvena koda
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Prijava s overjanjem v dveh korakih

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Pooblasti to prijavo
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Med svojo e-pošto poiščite overitveno kodo, poslano na { $email }.
signin-unblock-code-input = Vnesite overitveno kodo
signin-unblock-submit-button = Nadaljuj
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Zahtevana je overitvena koda
signin-unblock-code-incorrect-length = Overitvena koda mora vsebovati 8 znakov
signin-unblock-code-incorrect-format-2 = Koda lahko vsebuje samo črke in/ali številke
signin-unblock-resend-code-button = Ni med prejeto ali vsiljeno pošto? Pošlji znova
signin-unblock-support-link = Zakaj se to dogaja?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Overi to prijavo

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Potrdite e-poštni naslov
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Vnesite potrditveno kodo <span>za svoj { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = V 5 minutah vnesite kodo, ki je bila poslana na <email>{ $email }</email>.
confirm-signup-code-input-label = Vnesite 6-mestno kodo
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Potrdi
confirm-signup-code-sync-button = Začni s sinhronizacijo
confirm-signup-code-code-expired = Je koda potekla?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Pošlji novo kodo.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Pošlji novo kodo čez { $seconds } sekundo
        [two] Pošlji novo kodo čez { $seconds } sekundi
        [few] Pošlji novo kodo čez { $seconds } sekunde
       *[other] Pošlji novo kodo čez { $seconds } sekund
    }
confirm-signup-code-success-alert = Račun uspešno potrjen
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Zahtevana je potrditvena koda
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Po prijavi vas bo { -brand-firefox } poskusil poslati nazaj na uporabo e-poštne maske.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Ustvarite geslo
signup-relay-info = Geslo je potrebno za varno upravljanje zamaskirane e-pošte in dostop do { -brand-mozilla(sklon: "rodilnik") } varnostnih orodij.
signup-sync-info = Sinhronizirajte gesla, zaznamke in ostale podatke povsod, kjer uporabljate { -brand-firefox(sklon: "tozilnik") }.
signup-sync-info-with-payment = Sinhronizirajte gesla, plačilna sredstva, zaznamke in ostale podatke povsod, kjer uporabljate { -brand-firefox(sklon: "tozilnik") }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Spremeni e-pošto
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Ustvarite račun

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Sinhronizacija je vključena
signup-confirmed-sync-success-banner = { -product-mozilla-account(zacetnica: "velika") } potrjen
signup-confirmed-sync-button = Začnite z brskanjem
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Vaša gesla, plačilna sredstva, naslovi, zaznamki, zgodovina in drugi podatki se lahko sinhronizirajo povsod, kjer uporabljate { -brand-firefox(sklon: "tozilnik") }.
signup-confirmed-sync-description-v2 = Vaša gesla, naslovi, zaznamki, zgodovina in drugi podatki se lahko sinhronizirajo povsod, kjer uporabljate { -brand-firefox(sklon: "tozilnik") }.
signup-confirmed-sync-add-device-link = Dodaj drugo napravo
signup-confirmed-sync-manage-sync-button = Upravljanje sinhronizacije
signup-confirmed-sync-set-password-success-banner = Geslo za sinhronizacijo ustvarjeno
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Sinhronizacija je vključena

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Potrebna je posodobitev za { -brand-firefox }
update-firefox-description = Vaš { -product-mozilla-account } uporablja funkcije, ki niso podprte v vaši različici { -brand-firefox }a. Za nadaljevanje prenesite in namestite najnovejšo različico { -brand-firefox }.
update-firefox-download-button = Prenesi najnovejšo različico
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Potrebna je posodobitev za { -brand-firefox }
