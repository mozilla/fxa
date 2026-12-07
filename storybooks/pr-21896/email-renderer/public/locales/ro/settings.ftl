# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Ți-am trimis un cod nou pe adresa ta de e-mail.
resend-link-success-banner-heading = Ți-am trimis un link nou pe adresa ta de e-mail.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Adaugă { $accountsEmail } la contacte ca să te asiguri de o livrare fără probleme.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Înapoi
button-back-title = Înapoi

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Descarcă și continuă
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Ne pare rău, a apărut o problemă la descărcarea cheii tale de recuperare a contului

## ButtonPasskeySignin

button-passkey-signin = Autentificare cu cheie de acces
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Autentificare securizată…

## Dark mode toggle

dark-mode-toggle-light = Luminos
dark-mode-toggle-dark = Întunecat
dark-mode-toggle-system = Sistem
dark-mode-toggle-label = Schimbă tema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Descărcat
datablock-copy =
    .message = Copiat
datablock-print =
    .message = Printat

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] cod copiat
        [few] coduri copiate
       *[other] de coduri copiate
    }
datablock-download-success =
    { $count ->
        [one] cod descărcat
        [few] coduri descărcate
       *[other] de coduri descărcate
    }
datablock-print-success =
    { $count ->
        [one] cod printat
        [few] coduri printate
       *[other] de coduri printate
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Copiat

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (estimate)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (estimate)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (estimate)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (estimată)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Locație necunoscută
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } pe { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } pe { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Adresă IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Obține { -brand-firefox } oriunde te afli
firefox-promo-banner-mobile-description = Sincronizează-ți filele, marcajele și parolele pe toate dispozitivele. În plus, totul rămâne criptat în siguranță.
firefox-promo-banner-mobile-cta = Conectează un dispozitiv
firefox-promo-banner-switch-heading = Schimbare rapidă. Acomodare ușoară.
firefox-promo-banner-switch-description = Când treci la { -brand-firefox }, poți să-ți iei marcajele, parolele, istoricul și multe altele, astfel încât să poți începe navigarea fără probleme.
firefox-promo-banner-switch-cta = Treci pe { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Subsol
# Link to the Mozilla accounts help site
footer-help-link = Ajutor
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Limbă și temă
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Limbă
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Temă
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Temă

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Parolă
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Repetă parola
form-password-with-inline-criteria-signup-submit-button = Creează un cont
form-password-with-inline-criteria-reset-new-password =
    .label = Parolă nouă
form-password-with-inline-criteria-confirm-password =
    .label = Confirmă parola
form-password-with-inline-criteria-reset-submit-button = Creează o parolă nouă
form-password-with-inline-criteria-old-password-label =
    .label = Parola veche
form-password-with-inline-criteria-change-password-submit-button = Schimbă parola
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Parolă
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Repetă parola
form-password-with-inline-criteria-set-password-submit-button = Începe sincronizarea
form-password-with-inline-criteria-match-error = Parolele nu se potrivesc
form-password-with-inline-criteria-sr-too-short-message = Parola trebuie să aibă cel puțin 8 caractere.
form-password-with-inline-criteria-sr-not-email-message = Parola nu trebuie să conțină adresa ta de e-mail.
form-password-with-inline-criteria-sr-not-common-message = Parola nu trebuie să fie o parolă utilizată în mod obișnuit.
form-password-with-inline-criteria-sr-requirements-met = Parola introdusă respectă toate cerințele pentru parole.
form-password-with-inline-criteria-sr-passwords-match = Parolele introduse se potrivesc.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Câmp obligatoriu

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Introdu codul de { $codeLength } cifre pentru a continua
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Introdu codul de { $codeLength } caractere pentru a continua
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Cheie de recuperare a contului { -brand-firefox }
get-data-trio-title-backup-verification-codes = Coduri de autentificare de rezervă
get-data-trio-download-2 =
    .aria-label = Descarcă
    .title = Descarcă
get-data-trio-copy-2 =
    .aria-label = Copiază
    .title = Copiază
get-data-trio-print-2 =
    .aria-label = Printează
    .title = Printează

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Alertă
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Atenție
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Avertisment
authenticator-app-aria-label =
    .aria-label = Aplicație de autentificare
backup-codes-icon-aria-label-v2 =
    .aria-label = Coduri de rezervă de autentificare activate
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Coduri de rezervă de autentificare dezactivate
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS de recuperare activat
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS de recuperare dezactivat
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Drapelul canadian
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Bifează
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Succes
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Activat
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Săgeată la dreapta
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Închide mesajul
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Cod
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Editează
error-icon-aria-label =
    .aria-label = Eroare
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informații
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Steagul Statelor Unite
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Se încarcă
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Cheie de acces
hearts-broken-image-aria-label =
    .aria-label = Un calculator și un telefon mobil și o imagine a unei inimi frânte pe fiecare
hearts-verified-image-aria-label =
    .aria-label = Un calculator, un telefon mobil și o tabletă cu câte o inimă pulsând pe fiecare
signin-recovery-code-image-description =
    .aria-label = Document care conține text ascuns.
signin-totp-code-image-label =
    .aria-label = Un dispozitiv cu un cod ascuns de 6 cifre.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Ilustrație care reprezintă o cheie de recuperare a contului.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Ilustrație care reprezintă o cheie de recuperare a contului.
password-image-aria-label =
    .aria-label = O ilustrație care reprezintă tastarea unei parole.
lightbulb-aria-label =
    .aria-label = Ilustrație care reprezintă crearea unui indiciu de stocare.
email-code-image-aria-label =
    .aria-label = Ilustrație care reprezintă un e-mail care conține un cod.
recovery-phone-image-description =
    .aria-label = Dispozitiv mobil care primește un cod prin mesaj text.
recovery-phone-code-image-description =
    .aria-label = Cod primit pe un dispozitiv mobil.
backup-recovery-phone-image-aria-label =
    .aria-label = Dispozitiv mobil cu funcții de trimitere mesaje text SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Ecranul dispozitivului cu coduri
sync-clouds-image-aria-label =
    .aria-label = Nori cu o pictogramă de sincronizare
confetti-falling-image-aria-label =
    .aria-label = Confeti animate care cad
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Fereastră { -brand-firefox } cu o insignă circulară care prezintă o bifă verde și „VPN”, indicând că VPN-ul este activ.
sync-devices-image-aria-label =
    .aria-label = O fereastră de browser pe desktop și un telefon mobil, ambele sincronizându-se, cu mascota { -brand-firefox } alături
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Ilustrația care reprezintă o schimbare reușită a parolei.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Ești autentificat(ă) în { -brand-firefox }.
inline-recovery-key-setup-create-header = Securizează-ți contul
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Ai un minut să-ți protejezi datele?
inline-recovery-key-setup-info = Creează o cheie de recuperare a contului pentru a-ți restaura datele de navigare sincronizate dacă uiți parola.
inline-recovery-key-setup-start-button = Creează o cheie de recuperare a contului
inline-recovery-key-setup-later-button = Fă-o mai târziu

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Ascunde parola
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Afișează parola
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Parola ta este vizibilă acum pe ecran.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Parola ta este ascunsă acum.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Parola ta este vizibilă acum pe ecran.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Parola ta este ascunsă acum.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Selectează țara
input-phone-number-enter-number = Introdu numărul de telefon
input-phone-number-country-united-states = Statele Unite
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Link de resetare a parolei corupt
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Link de confirmare corupt
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Link corupt
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Raportează un link deteriorat
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Linkul pe care ai dat clic avea caractere lipsă și este posibil să fi fost corupt de către clientul de e-mail. Copiază adresa cu grijă și încearcă din nou.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Primește un link nou

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Îți amintești parola?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Ai o cheie de acces sau îți amintești parola?
# link navigates to the sign in page
remember-password-signin-link = Intră în cont

## Locale Toggle Component

locale-toggle-select-label = Selectează limba
locale-toggle-browser-default = Implicit în browser
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Cerere nereușită
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Cerere nereușită

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Finalizează asocierea în aplicație
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Închide această pagină
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Atinge <b>meniul aplicației</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Intră în cont</b> și apoi scanează codul
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Află mai multe

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Alege o parolă puternică pe care nu ai mai folosit-o pe alte site-uri. Asigură-te că îndeplinește cerințele de securitate:
password-strength-short-instruction = Alege o parolă puternică:
password-strength-inline-min-length = Cel puțin 8 caractere
password-strength-inline-not-email = Nu adresa ta de e-mail
password-strength-inline-not-common = Nu o parolă utilizată frecvent
password-strength-inline-confirmed-must-match = Confirmarea corespunde cu noua parolă
password-strength-inline-passwords-match = Parolele se potrivesc

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Telefonul tău. Regulile tale.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Continuă de unde ai rămas, oriunde ai fi
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Filele și multe altele - gata pe telefon
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Browserul în care ai încredere, pe telefon
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Același { -brand-firefox }. Alt ecran.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Confidențialitatea ta nu ar trebui să se oprească aici
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Păstrează-ți navigarea mai privată
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Telefonul ar putea avea mai puțin zgomot de fundal
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Ia cu tine o experiență de navigare mai liniștită
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Scanează pentru descărcarea aplicației mobile
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Cod QR pentru descărcarea aplicației mobile { -brand-firefox }. Poziționează camera telefonului în colțul din dreapta jos al ecranului pentru a-l scana.

## Notification Promo Banner component

account-recovery-notification-cta = Creează
account-recovery-notification-header-value = Nu-ți pierde datele dacă uiți parola
account-recovery-notification-header-description = Creează o cheie de recuperare a contului pentru a-ți restaura datele de navigare sincronizate dacă uiți parola.
recovery-phone-promo-cta = Adaugă un număr de telefon de recuperare
recovery-phone-promo-heading = Adaugă protecție suplimentară contului tău cu un număr de telefon de recuperare
recovery-phone-promo-description = Acum te poți autentifica cu o parolă de unică folosință prin SMS dacă nu poți folosi aplicația de autentificare în doi pași.
recovery-phone-promo-info-link = Află mai multe despre recuperare și riscul de schimbare a cartelei SIM
promo-banner-dismiss-button =
    .aria-label = Închide bannerul

## Ready component

ready-complete-set-up-instruction = Finalizează configurarea prin introducerea noii parole pe celelalte dispozitive { -brand-firefox }.
manage-your-account-button = Gestionează-ți contul
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Acum ești gata să utilizezi { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Acum ești gata să utilizezi setările contului
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Contul tău este gata!
ready-continue = Continuă
sign-in-complete-header = Autentificare confirmată
sign-up-complete-header = Cont confirmat
primary-email-verified-header = Adresă de e-mail primară confirmată
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Autentificare confirmată
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Cont confirmat
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Adresă de e-mail primară confirmată

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Locuri unde poți păstra cheia:
flow-recovery-key-download-storage-ideas-folder-v2 = Dosar pe dispozitiv securizat
flow-recovery-key-download-storage-ideas-cloud = Stocare de încredere în cloud
flow-recovery-key-download-storage-ideas-print-v2 = Copie fizică scoasă la imprimantă
flow-recovery-key-download-storage-ideas-pwd-manager = Manager de parole

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Adaugă un indiciu pentru a te ajuta să-ți găsești cheia
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Indiciul ar trebui să te ajute să-ți amintești unde ai stocat cheia de recuperare a contului. Ți-l putem arăta în timpul resetării parolei pentru a-ți recupera datele.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Introdu un indiciu (opțional)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Finalizează
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Indiciul trebuie să conțină mai puțin de 255 de caractere.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Indiciul nu poate conține caractere Unicode nesigure. Sunt permise doar litere, cifre, semne de punctuație și simboluri.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Avertisment
password-reset-chevron-expanded = Restrânge avertismentul
password-reset-chevron-collapsed = Extinde avertismentul
password-reset-warning-review-sign-in-options = Revezi opțiunile de autentificare pentru a păstra datele browserului
password-reset-warning-have-key = Ai o cheie de recuperare a contului?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Folosește-o ca să-ți resetezi parola și să îți păstrezi datele din browser
password-reset-warning-signed-in-device = Încă ești autentificat(ă) pe alt dispozitiv?
password-reset-warning-signed-in-device-description = Este posibil ca datele din browser să fie disponibile. Resetează-ți parola, apoi intră în cont pe dispozitivul respectiv ca să îți restaurezi și să îți sincronizezi datele.
password-reset-warning-restore-data-link = Află cum îți poți restaura datele din browser de pe un dispozitiv pe care ești autentificat(ă)
password-reset-warning-new-device = Folosești un dispozitiv nou, dar nu le poți accesa pe cele vechi?
password-reset-warning-new-device-description = După ce ți-ai resetat parola, datele criptate din browser de pe serverele { -brand-firefox } nu vor mai fi disponibile pe acest dispozitiv.

## Alert Bar

alert-bar-close-message = Închide mesajul

## User's avatar

avatar-your-avatar =
    .alt = Avatarul tău
avatar-default-avatar =
    .alt = Avatar implicit

##

bento-menu-title-3 = Produse { -brand-mozilla }
bento-menu-tagline = Mai multe produse de la { -brand-mozilla } care îți protejează confidențialitatea
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Browserul { -brand-firefox } pentru desktop
bento-menu-firefox-mobile = Browserul { -brand-firefox } pentru dispozitiv mobil
bento-menu-made-by-mozilla = Realizat de { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Obține { -brand-firefox } pe dispozitivul mobil sau tabletă
connect-another-find-fx-mobile-2 = Caută { -brand-firefox } în { -google-play } și { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Descarcă { -brand-firefox } din { -google-play }
connect-another-app-store-image-3 =
    .alt = Descarcă { -brand-firefox } din { -app-store }

## Connected services section

cs-heading = Servicii conectate
cs-description = Tot ce folosești și în care ești autentificat.
cs-cannot-refresh =
    Ne pare rău, a apărut o problemă la actualizarea listei de servicii
    conectate.
cs-cannot-disconnect = Clientul nu a fost găsit, imposibil de deconectat
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Deconectat de la { $service }
cs-refresh-button =
    .title = Reîmprospătează serviciile conectate
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Conectează un dispozitiv
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Obiecte lipsă sau duplicate?
cs-disconnect-sync-heading = Deconectare de la Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Datele de navigare vor rămâne pe <span>{ $device }</span>, 
    însă nu se vor mai sincroniza cu contul tău.
cs-disconnect-sync-reason-3 = Care este principalul motiv pentru deconectarea <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Dispozitivul este:
cs-disconnect-sync-opt-suspicious = Suspect
cs-disconnect-sync-opt-lost = Pierdut sau furat
cs-disconnect-sync-opt-old = Vechi sau înlocuit
cs-disconnect-sync-opt-duplicate = Duplicat
cs-disconnect-sync-opt-not-say = Prefer să nu spun

##

cs-disconnect-advice-confirm = OK, am înțeles
cs-disconnect-lost-advice-heading = Dispozitiv pierdut sau furat deconectat
cs-disconnect-lost-advice-content-3 = Întrucât dispozitivul a fost pierdut sau furat, pentru a-ți păstra informațiile în siguranță, ar trebui să schimbi parola { -product-mozilla-account } în setările contului. De asemenea, ar trebui să cauți informații de la producătorul dispozitivului despre ștergerea datelor de la distanță.
cs-disconnect-suspicious-advice-heading = Dispozitiv suspect deconectat
cs-disconnect-suspicious-advice-content-2 = Dacă dispozitivul deconectat este într-adevăr suspect, pentru a-ți păstra în siguranță informațiile, ar trebui să îți schimbi parola { -product-mozilla-account } în setările contului. Ar trebui să schimbi și orice alte parole pe care le-ai salvat în { -brand-firefox } tastând about:logins în bara de adrese.
cs-sign-out-button = Ieși din cont

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = VPN încorporat în { -brand-firefox }

## Data collection section

dc-heading = Colectarea și utilizarea datelor
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Browser { -brand-firefox }
dc-subheader-content-2 = Permite ca { -product-mozilla-accounts } să trimită informații tehnice și de interacțiune către { -brand-mozilla }.
dc-subheader-ff-content = Pentru revizuirea sau actualizarea setărilor tehnice și de interacțiune ale browserului { -brand-firefox }, deschide setările { -brand-firefox } și mergi la Confidențialitate și securitate.
dc-opt-out-success-2 = Dezactivare realizată cu succes. { -product-mozilla-accounts } nu va trimite date tehnice sau de interacțiune către { -brand-mozilla }.
dc-opt-in-success-2 = Îți mulțumim! Partajarea acestor date ne ajută să îmbunătățim { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Ne pare rău, a apărut o problemă la modificarea preferințelor de colectare a datelor
dc-learn-more = Află mai multe

## Synced data row

dc-subheader-synced-data = Date sincronizate
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Șterge datele sincronizate stocate pe serverele { -brand-mozilla }. Acțiunea nu va șterge automat datele de pe dispozitivele tale și nici nu va dezactiva sincronizarea. Pentru a gestiona ce se sincronizează pe acest dispozitiv, <accountSettingsLink>mergi în Cont și sincronizare</accountSettingsLink> din setările { -brand-firefox }.
dc-synced-data-delete-button = Șterge datele sincronizate
drop-down-menu-title-2 = Meniu { -product-mozilla-account }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Autentificat(ă) ca
drop-down-menu-sign-out = Ieși din cont
drop-down-menu-sign-out-error-2 = Ne pare rău, a apărut o problemă la deconectare

## Flow Container

flow-container-back = Înapoi

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Pasul 1 din 2
delete-sync-data-confirm-pwd-heading = Reintrodu parola pentru securitate
delete-sync-data-confirm-pwd-input-label = Introdu parola
delete-sync-data-confirm-pwd-submit-button = Continuă

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Pasul 2 din 2
delete-sync-data-heading = Ștergi datele sincronizate?
delete-sync-data-content = Acțiunea va șterge datele sincronizate de pe serverele { -brand-mozilla }, nu și de pe dispozitivele tale. Dacă sincronizarea este activată, datele vor fi sincronizate din nou cu serverele { -brand-mozilla }. Sincronizarea va continua pe toate dispozitivele pe care ești autentificat(ă).
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (acest dispozitiv)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Dispozitiv necunoscut
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Ieși din cont pentru a opri sincronizarea datelor
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Ieși din cont
delete-sync-data-cancel = Anulează
delete-sync-data-delete = Șterge
delete-sync-data-delete-and-sign-out = Șterge și ieși din cont

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Reintrodu parola pentru securitate
flow-recovery-key-confirm-pwd-input-label = Introdu parola
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Creează o cheie de recuperare a contului
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Creează o cheie nouă de recuperare a contului

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Cheia de recuperare a contului a fost creată — Descarc-o și salveaz-o acum
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Cheia îți permite să îți recuperezi datele dacă uiți parola. Descarc-o acum și stocheaz-o undeva unde să ții minte că ai pus-o — nu veți putea reveni la această pagină mai târziu.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Continuă fără descărcare

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Cheia de recuperare a contului a fost creată

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Creează o cheie de recuperare a contului pentru cazul în care uiți parola
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Schimbă-ți cheia de recuperare a contului
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Criptăm datele de navigare –– parole, marcaje și multe altele. Este excelent pentru confidențialitate, dar îți poți pierde datele dacă uiți parola.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = De aceea, crearea unei chei de recuperare a contului este atât de importantă –– o poți folosi pentru restaurarea datelor.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Începe
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Anulează

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Conectează-te la aplicația ta de autentificare
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Pasul 1:</strong> Scanează acest cod QR folosind orice aplicație de autentificare, cum ar fi Duo sau Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Cod QR pentru configurarea autentificării în doi pași. Scanează-l sau alege „Nu poți scana codul QR?” pentru a obține în schimb o cheie secretă de configurare.
flow-setup-2fa-cant-scan-qr-button = Nu poți scana codul QR?
flow-setup-2fa-manual-key-heading = Introdu codul manual
flow-setup-2fa-manual-key-instruction = <strong>Pasul 1:</strong> Introdu codul din aplicația de autentificare preferată.
flow-setup-2fa-scan-qr-instead-button = Scanezi codul QR în schimb?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Află mai multe despre aplicațiile de autentificare
flow-setup-2fa-button = Continuă
flow-setup-2fa-step-2-instruction = <strong>Pasul 2:</strong> Introdu codul din aplicația de autentificare.
flow-setup-2fa-input-label = Introdu codul de 6 cifre
flow-setup-2fa-code-error = Cod nevalid sau expirat. Verifică aplicația de autentificare și încearcă din nou.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Alege o metodă de recuperare
flow-setup-2fa-backup-choice-description = Îți permite să te conectezi dacă nu poți accesa dispozitivul mobil sau aplicația de autentificare.
flow-setup-2fa-backup-choice-phone-title = Număr de telefon de recuperare
flow-setup-2fa-backup-choice-phone-badge = Cel mai ușor
flow-setup-2fa-backup-choice-phone-info = Primește un cod de recuperare prin mesaj text. Disponibil în SUA și Canada.
flow-setup-2fa-backup-choice-code-title = Coduri de autentificare de rezervă
flow-setup-2fa-backup-choice-code-badge = Cel mai sigur
flow-setup-2fa-backup-choice-code-info = Creează și salvează coduri de autentificare de unică folosință.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Află despre recuperare și riscul de schimbare a cartelei SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Introdu codul de autentificare de rezervă
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Confirmă că ai salvat codurile introducând unul. Fără aceste coduri, este posibil să nu poți intra în cont dacă nu ai aplicația de autentificare.
flow-setup-2fa-backup-code-confirm-code-input = Introdu codul de 10 caractere
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Termină

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Salvează codurile de autentificare de rezervă
flow-setup-2fa-backup-code-dl-save-these-codes = Păstrează-le într-un loc pe care să îl ții minte. Dacă nu ai acces la aplicația de autentificare, va trebui să introduci unul ca să intri în cont.
flow-setup-2fa-backup-code-dl-button-continue = Continuă

##

flow-setup-2fa-inline-complete-success-banner = Autentificare în doi pași activată
flow-setup-2fa-inline-complete-success-banner-description = Pentru a-ți proteja toate dispozitivele conectate, trebuie să ieși din cont de peste tot pe unde îl folosești și apoi să intri iar în cont utilizând noua autentificare în doi pași.
flow-setup-2fa-inline-complete-backup-code = Coduri de autentificare de rezervă
flow-setup-2fa-inline-complete-backup-phone = Număr de telefon de recuperare
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } cod rămas
        [few] { $count } coduri rămase
       *[other] { $count } de coduri rămase
    }
flow-setup-2fa-inline-complete-backup-code-description = Este cea mai sigură metodă de recuperare dacă nu poți intra în cont cu dispozitivul mobil sau aplicația de autentificare.
flow-setup-2fa-inline-complete-backup-phone-description = Este cea mai ușoară metodă de recuperare dacă nu poți intra în cont cu aplicația de autentificare.
flow-setup-2fa-inline-complete-learn-more-link = Cum îți protejează contul
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Continuă cu { $serviceName }
flow-setup-2fa-prompt-heading = Configurează autentificarea în doi pași
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } necesită configurarea autentificării în doi pași ca să îți menții contul în siguranță.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Te-ai conectat cu succes folosind cheia de acces
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } necesită și autentificarea în doi pași pentru contul tău { -product-mozilla-account }. După configurare, nu vei mai avea nevoie de ea când te conectezi cu o cheie de acces.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Poți folosi oricare dintre <authenticationAppsLink>aceste aplicații de autentificare</authenticationAppsLink> pentru a continua.
flow-setup-2fa-prompt-continue-button = Continuă

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Introdu codul de verificare
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = A fost trimis prin SMS un cod de 6 cifre la <span>{ $phoneNumber }</span>. Codul expiră după 5 minute.
flow-setup-phone-confirm-code-input-label = Introdu codul de 6 cifre
flow-setup-phone-confirm-code-button = Confirmă
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Codul a expirat?
flow-setup-phone-confirm-code-resend-code-button = Retrimite codul
flow-setup-phone-confirm-code-resend-code-success = Cod trimis
flow-setup-phone-confirm-code-success-message-v2 = Număr de telefon de recuperare adăugat
flow-change-phone-confirm-code-success-message = Număr de telefon de recuperare modificat
flow-setup-phone-submit-number-heading = Verifică numărul de telefon
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Vei primi un mesaj text de la { -brand-mozilla } cu un cod pentru verificarea numărului. Nu-l distribui nimănui.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Numărul de telefon pentru recuperare este disponibil numai în Statele Unite și Canada. Numerele VoIP și măștile telefonice nu sunt recomandate.
flow-setup-phone-submit-number-legal = Prin furnizarea numărului, ești de acord să îl stocăm pentru a-ți putea trimite mesaje text doar pentru verificarea contului. Se pot aplica tarife pentru mesaje și date.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Trimite codul

## HeaderLockup component, the header in account settings

header-menu-open = Închide meniul
header-menu-closed = Meniu de navigare pe site
header-back-to-top-link =
    .title = Înapoi în partea de sus
header-back-to-settings-link =
    .title = Înapoi la setările { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Ajutor

## Linked Accounts section

la-heading = Conturi asociate
la-description = Ai acces autorizat la următoarele conturi.
la-unlink-button = Anulează asocierea
la-unlink-account-button = Anulează asocierea
la-set-password-button = Setează parola
la-unlink-heading = Anulează asocierea cu contul terț
la-unlink-content-3 = Sigur vrei să anulezi asocierea contului? Anularea asocierii nu te deconectează automat de la Serviciile Conectate. Pentru asta va trebui să te deconectezi manual din secțiunea Servicii Conectate.
la-unlink-content-4 = Înainte de anularea asocierii contului, trebuie să setezi o parolă. Fără parolă nu ai cum să te autentifici după anularea asocierii contului.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Închide
modal-cancel-button = Anulează
modal-default-confirm-button = Confirmă

## ModalMfaProtected

modal-mfa-protected-title = Introdu codul de confirmare
modal-mfa-protected-subtitle = Ajută-ne să ne asigurăm că tu ești cel/cea care modifici informațiile contului
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Introdu codul trimis la <email>{ $email }</email> în { $expirationTime } minut
        [few] Introdu codul trimis la <email>{ $email }</email> în { $expirationTime } minute
       *[other] Introdu codul trimis la <email>{ $email }</email> în { $expirationTime } de minute
    }
modal-mfa-protected-input-label = Introdu codul de 6 cifre
modal-mfa-protected-cancel-button = Anulează
modal-mfa-protected-confirm-button = Confirmă
modal-mfa-protected-code-expired = Cod expirat?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Trimite un cod nou prin e-mail.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Ceasul dispozitivului este greșit. Corectează data și ora dispozitivului, apoi încearcă iar.

## Modal Verify Session

mvs-verify-your-email-2 = Confirmă adresa de e-mail
mvs-enter-verification-code-2 = Introdu codul de confirmare
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Te rugăm să introduci, în termen de 5 minute, codul de confirmare trimis către <email>{ $email }</email>.
msv-cancel-button = Anulează
msv-submit-button-2 = Confirmă

## Settings Nav

nav-settings = Setări
nav-profile = Profil
nav-security = Securitate
nav-connected-services = Servicii conectate
nav-data-collection = Colectarea și utilizarea datelor
nav-paid-subs = Abonamente cu plată
nav-email-prefs = Preferințe de e-mail

## Page2faChange

page-2fa-change-title = Modifică autentificarea în doi pași
page-2fa-change-success = Autentificarea în doi pași a fost actualizată
page-2fa-change-success-additional-message = Pentru a-ți proteja toate dispozitivele conectate, trebuie să ieși din cont de peste tot pe unde îl folosești și apoi să intri iar în cont utilizând noua autentificare în doi pași.
page-2fa-change-totpinfo-error = A apărut o eroare la înlocuirea aplicației de autentificare în doi pași. Încearcă din nou mai târziu.
page-2fa-change-qr-instruction = <strong>Pasul 1:</strong> Scanează acest cod QR folosind orice aplicație de autentificare, cum ar fi Duo sau Google Authenticator. Creează o conexiune nouă; orice conexiune veche nu va mai funcționa.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Coduri de autentificare de rezervă
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = A apărut o problemă la înlocuirea codurilor de autentificare de rezervă
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = A apărut o problemă la crearea codurilor de autentificare de rezervă
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Codurile de autentificare de rezervă au fost actualizate
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Coduri de autentificare de rezervă create
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Păstrează-le într-un loc pe care să îl ții minte. Vechile coduri vor fi înlocuite după ce termini pasul următor.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Confirmă că ți-ai salvat codurile introducând unul. Vechile coduri de autentificare de rezervă vor fi dezactivate după finalizarea acestui pas.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Cod de autentificare de rezervă incorect

## Page2faSetup

page-2fa-setup-title = Autentificare în doi pași
page-2fa-setup-totpinfo-error = A apărut o eroare la setarea autentificării în doi pași. Încearcă din nou mai târziu.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Codul nu este corect. Încearcă din nou.
page-2fa-setup-success = Autentificarea în doi pași a fost activată
page-2fa-setup-success-additional-message = Pentru a-ți proteja toate dispozitivele conectate, trebuie să ieși din cont de peste tot pe unde îl folosești și apoi să intri iar în cont utilizând noua autentificare în doi pași.

## Avatar change page

avatar-page-title =
    .title = Poză de profil
avatar-page-add-photo = Adaugă o fotografie
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fă o fotografie
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Elimină fotografia
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Refă fotografia
avatar-page-cancel-button = Anulează
avatar-page-save-button = Salvează
avatar-page-saving-button = Se salvează…
avatar-page-zoom-out-button =
    .title = Micșorează
avatar-page-zoom-in-button =
    .title = Mărește
avatar-page-rotate-button =
    .title = Rotește
avatar-page-camera-error = Nu s-a putut inițializa camera
avatar-page-new-avatar =
    .alt = poză de profil nouă
avatar-page-file-upload-error-3 = A apărut o problemă la încărcarea fotografiei de profil
avatar-page-delete-error-3 = A apărut o problemă la ștergerea fotografiei de profil
avatar-page-image-too-large-error-2 = Fișierul de imagine este prea mare și nu poate fi încărcat

## Password change page

pw-change-header =
    .title = Schimbă parola
pw-8-chars = Cel puțin 8 caractere
pw-not-email = Nu adresa ta de e-mail
pw-change-must-match = Noua parolă să se potrivească cu confirmarea
pw-commonly-used = Nu o parolă utilizată frecvent
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Rămâi în siguranță — nu reutiliza parolele. Vezi mai multe ponturi despre <linkExternal>cum să creezi parole puternice</linkExternal>.
pw-change-cancel-button = Anulează
pw-change-save-button = Salvează
pw-change-forgot-password-link = Ți-ai uitat parola?
pw-change-current-password =
    .label = Introdu parola actuală
pw-change-new-password =
    .label = Introdu parola nouă
pw-change-confirm-password =
    .label = Confirmă noua parolă
pw-change-success-alert-2 = Parolă actualizată

## Password create page

pw-create-header =
    .title = Creează parola
pw-create-success-alert-2 = Parolă setată
pw-create-error-2 = Ne pare rău, a apărut o problemă la setarea parolei

## Delete account page

delete-account-header =
    .title = Șterge contul
delete-account-step-1-2 = Pasul 1 din 2
delete-account-step-2-2 = Pasul 2 din 2
delete-account-confirm-title-4 = Este posibil să îți fi conectat { -product-mozilla-account } la unul sau mia multe dintre următoarele produse sau servicii { -brand-mozilla } care te mențin în siguranță și îți asigură productivitatea pe web:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Se sincronizează datele { -brand-firefox }
delete-account-product-firefox-addons = Suplimente { -brand-firefox }
delete-account-acknowledge = Te rugăm să iei la cunoștință că prin ștergerea contului:
delete-account-chk-box-1-v4 =
    .label = Orice abonamente cu plată pe care le ai vor fi anulate
delete-account-chk-box-2 =
    .label = Este posibil să pierzi informațiile și funcțiile salvate în cadrul produselor { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Reactivarea cu acest e-mail este posibil să nu îți restabilească informațiile salvate
delete-account-chk-box-4 =
    .label = Orice extensie și temă pe care le-ai publicat pe addons.mozilla.org vor fi șterse
delete-account-continue-button = Continuă
delete-account-delete-button-passwordless = Șterge contul
delete-account-password-input =
    .label = Introdu parola
delete-account-cancel-button = Anulează
delete-account-delete-button-2 = Șterge

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Șterge datele sincronizate
delete-sync-data-back-button-title = Înapoi la setări
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Datele sincronizate au fost șterse de pe serverele { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Datele sincronizate au fost șterse de pe serverele { -brand-mozilla }. Datele se vor sincroniza din nou pe toate dispozitivele pe care ești încă autentificat(ă).
delete-sync-data-error = Nu am putut șterge datele sincronizate de pe serverele { -brand-mozilla }. Încearcă din nou mai târziu.
delete-sync-data-sign-out-error = Datele sincronizate au fost șterse de pe serverele { -brand-mozilla }. Nu am putut să ne deconectăm de pe unele dispozitive. Încearcă din nou mai târziu.

## Display name page

display-name-page-title =
    .title = Nume afișat
display-name-input =
    .label = Introdu numele afișat
submit-display-name = Salvează
cancel-display-name = Anulează
display-name-update-error-2 = A apărut o problemă la actualizarea numelui tău afișat
display-name-success-alert-2 = Nume afișat actualizat

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Se creează cheia de acces…
page-passkey-add-follow-prompts = Urmează instrucțiunile de pe dispozitiv.
page-passkey-add-cancel = Anulează

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Cheia de acces a fost creată
page-passkey-add-error-system-v2 = A apărut o problemă la crearea cheii de acces. Încercă din nou mai târziu.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Activitate recentă în cont
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Afișează mai mult
recent-activity-account-create-v2 = Cont creat
recent-activity-account-disable-v2 = Cont dezactivat
recent-activity-account-enable-v2 = Cont activat
recent-activity-account-login-v2 = Autentificarea în cont a fost inițiată
recent-activity-account-reset-v2 = Resetarea parolei a fost inițiată
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Respingerile de e-mail au fost eliminate
recent-activity-account-login-failure = Încercarea de autentificare în cont a eșuat
recent-activity-account-two-factor-added = Autentificare în doi pași activată
recent-activity-account-two-factor-requested = Autentificare în doi pași solicitată
recent-activity-account-two-factor-failure = Autentificare în doi pași a eșuat
recent-activity-account-two-factor-success = Autentificare în doi pași reușită
recent-activity-account-two-factor-removed = Autentificarea în doi pași a fost eliminată
recent-activity-account-password-reset-requested = Contul a solicitat resetarea parolei
recent-activity-account-password-reset-success = Parolă cont resetată cu succes
recent-activity-account-recovery-key-added = Cheie de recuperare a contului activată
recent-activity-account-recovery-key-verification-failure = Verificarea cheii de recuperare a contului a eșuat
recent-activity-account-recovery-key-verification-success = Cheie de recuperare a contului verificată cu succes
recent-activity-account-recovery-key-removed = Cheie de recuperare a contului eliminată
recent-activity-account-password-added = Parolă nouă adăugată
recent-activity-account-password-changed = Parolă modificată
recent-activity-account-secondary-email-added = Adresă de e-mail secundară adăugată
recent-activity-account-secondary-email-removed = Adresă de e-mail secundară eliminată
recent-activity-account-emails-swapped = Adresele de e-mail principală și secundară au fost schimbate între ele
recent-activity-session-destroy = Deconectat(ă) de la sesiune
recent-activity-account-recovery-phone-send-code = Cod de număr de telefon de recuperare trimis
recent-activity-account-recovery-phone-setup-complete = Configurare număr de telefon de recuperare finalizată
recent-activity-account-recovery-phone-signin-complete = Autentificare cu număr de telefon de recuperare finalizată
recent-activity-account-recovery-phone-signin-failed = Autentificarea nu numărul de telefon de recuperare a eșuat
recent-activity-account-recovery-phone-removed = Număr de telefon de recuperare eliminat
recent-activity-account-recovery-codes-replaced = Coduri de recuperare înlocuite
recent-activity-account-recovery-codes-created = Codurile de recuperare au fost create
recent-activity-account-recovery-codes-signin-complete = Autentificare cu coduri de recuperare finalizată
recent-activity-password-reset-otp-sent = Codul de confirmare a resetării parolei a fost trimis
recent-activity-password-reset-otp-verified = Codul de confirmare a resetării parolei a fost verificat
recent-activity-must-reset-password = Necesită resetarea parolei
recent-activity-account-recovery-phone-replace-complete = Numărul de telefon de recuperare a fost schimbat
recent-activity-account-recovery-phone-replace-failure = Înlocuirea numărului de telefon de recuperare a eșuat
recent-activity-account-two-factor-replace-success = Autentificare în doi pași înlocuită
recent-activity-account-two-factor-replace-failure = Înlocuirea autentificării în doi pași a eșuat
recent-activity-account-recovery-phone-setup-failed = Configurarea numărului de telefon de recuperare a eșuat
recent-activity-account-recovery-phone-reset-password-complete = Resetarea parolei cu numărul de telefon de recuperare a fost finalizată
recent-activity-account-recovery-phone-reset-password-failed = Resetarea parolei cu numărul de telefon de recuperare a eșuat
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Necesită autorizație pentru modificarea contului
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Modificare de cont autorizată
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorizarea modificării contului a eșuat
recent-activity-account-passkey-registration-success = Cheie de acces adăugată
recent-activity-account-passkey-registration-failure = Înregistrarea cheii de acces a eșuat
recent-activity-account-passkey-removed = Cheia de acces a fost eliminată
recent-activity-account-passkey-authentication-success = Autentificare cu cheia de acces finalizată
recent-activity-account-passkey-authentication-failure = Autentificare cu cheia de acces eșuată
recent-activity-account-passwordless-login-otp-sent = Cod de autentificare fără parolă trimis
recent-activity-account-passwordless-login-otp-failed = Codul de autentificare fără parolă a eșuat
recent-activity-account-passwordless-login-otp-verified = Cod de autentificare fără parolă verificat
recent-activity-account-passwordless-registration-complete = Înregistrarea contului fără parolă a fost finalizată
recent-activity-account-recovery-codes-set = Coduri de recuperare setate
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Cheie de acces activată pentru sincronizare
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Configurarea sincronizării cu cheia de acces a eșuat
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Accesul la sincronizare cu cheie de acces a fost eliminat
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Eliminarea accesului la sincronizare cu cheie de acces a eșuat
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Accesul la sincronizare cu cheie de acces a fost eliminat după resetarea parolei
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Alte activități din cont

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Cheie de recuperare a contului
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Înapoi la setări

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Elimină numărul de telefon de recuperare
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Va elimina <strong>{ $formattedFullPhoneNumber }</strong> ca număr de telefon de recuperare.
settings-recovery-phone-remove-recommend = Îți recomandăm să păstrezi această metodă pentru că e mai ușoară decât să salvezi coduri de autentificare de rezervă.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Dacă îl ștergi, asigură-te că mai ai codurile de autentificare de rezervă salvate. <linkExternal>Compară metodele de recuperare</linkExternal>
settings-recovery-phone-remove-button = Elimină numărul de telefon
settings-recovery-phone-remove-cancel = Anulează
settings-recovery-phone-remove-success = Număr de telefon de recuperare eliminat

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Adaugă un număr de telefon de recuperare
page-change-recovery-phone = Schimbă numărul de telefon de recuperare
page-setup-recovery-phone-back-button-title = Înapoi la setări
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Schimbă numărul de telefon

## Add secondary email page

add-secondary-email-step-1 = Pasul 1 din 2
add-secondary-email-error-2 = A apărut o problemă la crearea acestui e-mail
add-secondary-email-page-title =
    .title = E-mail secundar
add-secondary-email-enter-address =
    .label = Introdu adresa de e-mail
add-secondary-email-cancel-button = Anulează
add-secondary-email-save-button = Salvează
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Măștile de e-mail nu pot fi folosite ca adresă de e-mail secundară

## Verify secondary email page

add-secondary-email-step-2 = Pasul 2 din 2
verify-secondary-email-page-title =
    .title = E-mail secundar
verify-secondary-email-verification-code-2 =
    .label = Introdu codul de confirmare
verify-secondary-email-cancel-button = Anulează
verify-secondary-email-verify-button-2 = Confirmă
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Te rugăm să introduci în 5 minute codul de confirmare trimis la <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } adăugată cu succes
verify-secondary-email-resend-code-button = Retrimite codul de confirmare

##

# Link to delete account on main Settings page
delete-account-link = Șterge contul
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Autentificare reușită. { -product-mozilla-account } și datele vor rămâne active.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Află unde sunt expuse informațiile tale private și preia controlul
# Links out to the Monitor site
product-promo-monitor-cta = Obține o scanare gratuită
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Descoperă un nivel suplimentar de navigare anonimă și de protecție.
# Links out to the VPN site
product-promo-vpn-cta = Obține { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Fotografie
profile-display-name =
    .header = Nume afișat
profile-primary-email =
    .header = E-mail principal

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Pasul { $currentStep } din { $numberOfSteps }.

## Security section of Setting

security-heading = Securitate
security-password =
    .header = Parolă
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Creată în { $date }
security-not-set = Nu este setat
security-action-create = Creează
security-set-password = Setează o parolă pentru sincronizare și folosirea anumitor funcții de securitate ale contului.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Vezi activitatea recentă din cont
signout-sync-header = Sesiune expirată
signout-sync-session-expired = Ne pare rău, ceva nu a mers. Te rugăm să ieși din cont, din meniul browserului, și să încerci din nou.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sesiunea a expirat

## SubRow component

tfa-row-backup-codes-title = Coduri de autentificare de rezervă
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Nu sunt disponibile coduri
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } cod rămas
        [few] { $numCodesAvailable } coduri rămase
       *[other] { $numCodesAvailable } de coduri rămase
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Creează coduri noi
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Adaugă
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Este cea mai sigură metodă de recuperare dacă nu îți poți folosi dispozitivul mobil sau aplicația de autentificare.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Număr de telefon de recuperare
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nu a fost adăugat niciun număr de telefon
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Modifică
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Adaugă
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Elimină
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Elimină numărul de telefon de recuperare
tfa-row-backup-phone-delete-restriction-v2 = Dacă vrei să elimini numărul de telefon de recuperare, adaugă mai întâi coduri de autentificare de rezervă sau dezactivează autentificarea în doi pași ca să eviți blocarea accesului la cont.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Este cea mai simplă metodă de recuperare dacă nu poți folosi aplicația de autentificare.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Află despre riscul de schimbare a cartelei SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Creat la: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Ultima utilizare: { $lastUsedDate }
passkey-sub-row-delete-title = Șterge cheia de acces
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Șterge { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Elimină
passkey-delete-modal-heading = Ștergi cheia de acces?
passkey-delete-modal-content-v3 = Cheia de acces va fi eliminată din cont. Va trebui să te conectezi folosind o parolă, o altă cheie de acces sau un cont asociat.
passkey-delete-modal-cancel-button = Anulează
passkey-delete-modal-confirm-button = Șterge cheia de acces
passkey-delete-success = Cheia de acces a fost ștearsă
passkey-delete-error = A apărut o problemă la ștergerea cheii. Încearcă din nou peste câteva minute.
passkey-sub-row-rename-title = Redenumește cheia de acces
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Redenumește { $nickname }
passkey-rename-modal-heading = Redenumește cheia de acces
passkey-rename-modal-description = Introdu o denumire nouă pentru această cheie de acces.
passkey-rename-input-label = Denumire cheie de acces
passkey-rename-save-button = Salvează
passkey-rename-cancel-button = Anulează
passkey-rename-error-empty = Introdu o denumire pentru această cheie de acces
passkey-rename-error-too-long = Denumirea trebuie să aibă mai puțin de 256 de caractere.
passkey-rename-error-invalid = Sunt permise numai litere, cifre, semne de punctuație și simboluri.
passkey-rename-error-duplicate = Există deja o cheie de acces cu această denumire
passkey-rename-success = Cheia de acces a fost redenumită
passkey-rename-error = A apărut o problemă la redenumirea cheii de acces. Încearcă din  nou în câteva minute.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Oprește
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Pornește
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Se trimite…
switch-is-on = pornit
switch-is-off = oprit

## Sub-section row Defaults

row-defaults-action-add = Adaugă
row-defaults-action-change = Modifică
row-defaults-action-disable = Dezactivează
row-defaults-status = Niciunul

## UnitRowPasskey

passkey-row-header = Chei de acces
passkey-row-enabled = Activată
passkey-row-not-set = Nu este setată
passkey-row-action-create = Creează
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Creează o cheie de acces
passkey-row-description = Simplifică intrarea în cont și securizeaz-o folosindu-ți telefonul sau alt dispozitiv acceptat ca să intri în cont.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Află mai multe
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Ai folosit { $count } cheia de acces. Șterge-o ca să creezi una nouă.
        [few] Ai folosit toate cele { $count } chei de acces. Șterge una ca să creezi una nouă.
       *[other] Ai folosit toate cele { $count } de chei de acces. Șterge una ca să creezi una nouă.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Ai atins numărul maxim de chei de acces.

## Account recovery key sub-section on main Settings page

rk-header-1 = Cheie de recuperare a contului
rk-enabled = Activat
rk-not-set = Nu este setată
rk-action-create = Creează
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Modifică
rk-action-remove = Elimină
rk-key-removed-2 = Cheie de recuperare a contului eliminată
rk-cannot-remove-key = Cheia de recuperare a contului nu a putut fi eliminată.
rk-refresh-key-1 = Reîmprospătează cheia de recuperare a contului
rk-content-explain = Restaurează-ți informațiile când uiți parola.
rk-cannot-verify-session-4 = Ne pare rău, a apărut o problemă la confirmarea sesiunii
rk-remove-modal-heading-1 = Elimini cheia de recuperare a contului?
rk-remove-modal-content-1 =
    Dacă îți resetezi parola, nu vei mai putea
    utiliza cheia de recuperare a contului ca să îți accesezi datele. Acțiunea este ireversibilă.
rk-remove-error-2 = Cheia de recuperare a contului nu a putut fi eliminată
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Șterge cheia de recuperare a contului

## Secondary email sub-section on main Settings page

se-heading = E-mail secundar
    .header = E-mail secundar
se-cannot-refresh-email = Ne pare rău, a apărut o problemă la reîmprospătarea acestui e-mail.
se-cannot-resend-code-3 = Ne pare rău, a apărut o problemă la retrimiterea codului de confirmare
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } este acum adresa ta de e-mail primară
se-set-primary-error-2 = Ne pare rău, a apărut o problemă la modificarea adresei principale de e-mail
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } ștearsă cu succes
se-delete-email-error-2 = Ne pare rău, a apărut o problemă la ștergerea adresei de e-mail
se-verify-session-3 = Va trebui să îți confirmi sesiunea actuală pentru a efectua această acțiune.
se-verify-session-error-3 = Ne pare rău, a apărut o problemă la confirmarea sesiunii
# Button to remove the secondary email
se-remove-email =
    .title = Elimină adresa de e-mail
# Button to refresh secondary email status
se-refresh-email =
    .title = Reîmprospătează e-mailul
se-unverified-2 = neconfirmată
se-resend-code-2 =
    Necesită confirmare. <button>Retrimite codul de confirmare</button>
    dacă nu se află în dosarul de mesaje primite sau spam.
# Button to make secondary email the primary
se-make-primary = Setează ca e-mail principal
se-default-content = Accesează contul dacă nu te poți autentifica în e-mailul principal.
se-content-note-1 =
    Notă: o adresă secundară de e-mail nu îți va restabili informațiile — vei
    avea nevoie de o <a>cheie de recuperare a contului</a>.
# Default value for the secondary email
se-secondary-email-none = Niciunul

## Two Step Auth sub-section on Settings main page

tfa-row-header = Autentificare în doi pași
tfa-row-enabled = Activat
tfa-row-disabled-status = Dezactivat
tfa-row-action-add = Adaugă
tfa-row-action-disable = Dezactivează
tfa-row-action-change = Modifică
tfa-row-button-refresh =
    .title = Reîmprospătează autentificarea în doi pași
tfa-row-cannot-refresh =
    Ne pare rău, a apărut o problemă la reîmprospătarea
    autentificării în doi pași.
tfa-row-enabled-description = Contul este protejat prin autentificare în doi pași. Va trebui să introduci o parolă de unică folosință din aplicația de autentificare când vrei să intri în { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Cum îți protejează contul
tfa-row-disabled-description-v2 = Securizează-ți contul utilizând o aplicație de autentificare terță ca al doilea pas pentru autentificare.
tfa-row-cannot-verify-session-4 = Ne pare rău, a apărut o problemă la confirmarea sesiunii
tfa-row-disable-modal-heading = Dezactivezi autentificarea în doi pași?
tfa-row-disable-modal-confirm = Dezactivează
tfa-row-disable-modal-explain-1 =
    Acțiunea este ireversibilă. Mai ai și
    opțiunea <linkExternal>să înlocuiești codurile de autentificare de rezervă</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Autentificare în doi pași dezactivată
tfa-row-cannot-disable-2 = Autentificarea în doi pași nu a putut fi dezactivată
tfa-row-verify-session-info = Trebuie să confirmi sesiunea curentă pentru a configura autentificarea în doi pași

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Prin continuare, ești de acord cu următoarele:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Condiții de utilizare</termsLink> și <privacyLink>Notificare privind confidențialitatea</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Condiții de utilizare</mozillaAccountsTos> și <mozillaAccountsPrivacy>Notificare privind confidențialitatea</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Prin continuare, ești de acord cu <mozillaAccountsTos>Condițiile de utilizare a serviciilor</mozillaAccountsTos> și <mozillaAccountsPrivacy>Notificarea privind confidențialitatea</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = sau
continue-with-google-button = Continuă cu { -brand-google }
continue-with-apple-button = Continuă cu { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Cont necunoscut
auth-error-103 = Parolă incorectă
auth-error-105-2 = Cod de confirmare nevalid
auth-error-110 = Jeton nevalid
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Ai încercat de prea multe ori. Te rugăm să încerci din nou mai târziu.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Ai încercat de prea multe ori. Te rugăm să încerci din nou { $retryAfter }.
auth-error-125 = Cererea a fost blocată din motive de securitate
auth-error-129-2 = Ai introdus un număr de telefon nevalid. Te rugăm să îl verifici și să încerci din nou.
auth-error-138-2 = Sesiune neconfirmată
auth-error-139 = Adresa de e-mail secundară trebuie să fie diferită de adresa de e-mail a contului
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Această adresă de e-mail este rezervată de alt cont. Încearcă din nou mai târziu sau folosește altă adresă de e-mail.
auth-error-155 = Jetonul TOTP nu a fost găsit
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Cod de autentificare de rezervă negăsit
auth-error-159 = Cheie nevalidă de recuperare a contului
auth-error-183-2 = Cod de confirmare nevalid sau expirat
auth-error-202 = Funcționalitate neactivată
auth-error-203 = Sistem indisponibil; încearcă din nou mai târziu
auth-error-206 = Nu se poate crea o parolă, parola este deja setată.
auth-error-214 = Numărul de telefon de recuperare există deja
auth-error-215 = Numărul de telefon de recuperare nu există
auth-error-216 = Ai atins limita pentru mesaje text
auth-error-218 = Nu se poate elimina numărul de telefon de recuperare, lipsesc codurile de autentificare de rezervă.
auth-error-219 = Acest număr de telefon a fost înregistrat cu prea multe conturi. Te rugăm să încerci alt număr.
auth-error-224 = Nu s-a găsit cheia de acces
auth-error-225 = Cheia de acces este deja înregistrată
auth-error-226 = S-a atins limita de chei de acces
auth-error-227 = Autentificarea cu cheie de acces a eșuat
auth-error-228 = Înregistrarea cheii de acces a eșuat
auth-error-233 = Pentru crearea unei chei de acces, setează o blocare a ecranului, PIN, amprentă digitală sau recunoaștere facială pe dispozitiv sau o cheie de securitate. Apoi încearcă din nou.
auth-error-238 = Verificarea cheii de acces a eșuat
auth-error-239 = Ne pare rău, nu ți-am putut șterge contul. Te rugăm să încerci din nou sau să contactezi asistența dacă problema persistă.
auth-error-240 = Contul a fost dezactivat
auth-error-999 = Eroare neașteptată
auth-error-1001 = Încercare de autentificare anulată
auth-error-1002 = Sesiune expirată. Intră în cont pentru a continua.
auth-error-1003 = Stocarea locală sau cookie-urile sunt încă dezactivate
auth-error-1008 = Noua ta parolă trebuie să fie diferită
auth-error-1010 = Este necesară o parolă validă
auth-error-1011 = Este necesară o adresă de e-mail validă
auth-error-1018 = Mesajul de confirmare pe e-mail tocmai a fost returnat. Ai scris corect adresa?
auth-error-1020 = Ai scris greșit adresa de e-mail? firefox.com nu e un serviciu valid de poștă electronică
auth-error-1031 = Trebuie să introduci vârsta ca să îți faci cont
auth-error-1032 = Trebuie să introduci o vârstă validă ca să îți faci cont
auth-error-1054 = Cod de autentificare în doi pași nevalid
auth-error-1056 = Cod de autentificare de rezervă nevalid
auth-error-1062 = Redirecționare nevalidă
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Ai scris greșit adresa de e-mail? { $domain } nu e un serviciu valid de poștă electronică
auth-error-1066 = Măștile de e-mail nu pot fi folosite la creat conturi.
auth-error-1067 = Ai scris greșit adresa de e-mail?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Număr care se termină în { $lastFourPhoneNumber }
oauth-error-1000 = Ceva nu a mers. Închide fila și încearcă din nou.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Setarea cheii de acces a eșuat sau nu este disponibilă. Încearcă iar sau alege altă metodă.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Configurarea de chei de acces nu este disponibilă pe acest dispozitiv. Ori dispozitivul a fost deja înregistrat, ori a fost anulată procedura de configurare.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Setarea cheii de acces a fost anulată. Încearcă din nou.
passkey-registration-canceled-v2 = Configurarea cheii de acces a expirat sau a fost anulată.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Află mai multe
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Browserul sau dispozitivul nu acceptă chei de acces.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Află mai multe
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Configurarea cheii de acces nu a putut fi finalizată. Încercă altă metodă sau un alt dispozitiv.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Află mai multe
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Nu poți seta chei de acces pe această pagină. Folosește site-ul securizat și încearcă din nou.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Cheia de acces este deja înregistrată. Folosește-o ca să intri în cont sau adaugă altă cheie de acces.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nu am putut accesa aplicația de autentificare. Încearcă din nou sau alege altă metodă.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Nu poți seta chei de acces cu acest dispozitiv. Încearcă altă metodă sau alt dispozitiv.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Setarea cheii de acces a eșuat. Încearcă din nou sau alege altă metodă.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Nu am reușit autentificarea cu o cheie de acces
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Încearcă din nou sau folosește o altă opțiune de autentificare.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Cum să utilizezi cheile de acces
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Autentificarea cu cheie de acces a eșuat sau nu este disponibilă. Încearcă din nou sau alege altă metodă.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Configurarea de chei de acces nu este disponibilă pe acest dispozitiv. Te rugăm să încerci din nou sau să alegi altă metodă.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Timpul de așteptare pentru cheia de acces a expirat. Te rugăm să încerci din nou.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = A expirat timpul alocat pentru autentificarea cu cheie de acces. Încercă din nou.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Browserul sau dispozitivul nu acceptă chei de acces.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Nu poți folosi chei de acces pe această pagină. Verifică dacă ești pe site-ul securizat corect și încearcă din nou.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Ceva nu a mers cu cheia ta de acces. Încearcă din nou sau folosește altă metodă de autentificare.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nu am putut accesa aplicația de autentificare. Încearcă din nou sau folosește altă metodă de autentificare.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Ceva nu a mers. Încearcă din nou sau folosește altă metodă de autentificare.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Cheia de acces nu a fost recunoscută. Folosește altă metodă de autentificare.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Ești autentificat(ă) în { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Adresă de e-mail confirmată
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Autentificare confirmată
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Autentifică-te în acest { -brand-firefox } pentru a finaliza configurarea
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Intră în cont
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Încă adaugi dispozitive? Autentifică-te în { -brand-firefox } de pe alt dispozitiv pentru a finaliza configurarea
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Autentifică-te în { -brand-firefox } de pe alt dispozitiv pentru a finaliza configurarea
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Vrei să îți salvezi filele, marcajele și parolele pe un alt dispozitiv?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Conectează alt dispozitiv
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Nu acum
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Autentifică-te în { -brand-firefox } pentru Android pentru a finaliza configurarea
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Autentifică-te în { -brand-firefox } pentru iOS pentru a finaliza configurarea
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Conectează alt dispozitiv

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Necesită stocare locală și cookie-uri
cookies-disabled-enable-prompt-2 = Te rugăm să activezi în browser cookie-urile și stocarea locală pentru a acces la { -product-mozilla-account }. Astfel, va fi activată funcționalitatea de a ține minte contul între sesiuni.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Încearcă din nou
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Află mai multe
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Sunt necesare cookie-urile și stocarea locală

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Intră în cont sau fă-ți un cont
index-header = Introdu adresa ta de e-mail
index-sync-header = Continuă spre { -product-mozilla-account }
index-sync-subheader = Sincronizează-ți parolele, filele și marcajele oriunde folosești { -brand-firefox }.
index-relay-header = Creează o mască de e-mail
index-relay-subheader = Te rugăm să ne dai adresa de e-mail la care vrei să îți redirecționezi mesajele de la adresa de e-mail mascată.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Continuă cu { $serviceName }
index-subheader-default = Continuă spre setările contului
index-cta = Fă-ți un cont sau intră în cont
index-account-info = Un { -product-mozilla-account } îți deblochează și accesul la mai multe produse de la { -brand-mozilla } care îți protejează confidențialitatea.
index-email-input =
    .label = Introdu adresa ta de e-mail
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Cont șters cu succes
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Datele sincronizate au fost șterse de pe serverele { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Datele sincronizate au fost șterse de pe serverele { -brand-mozilla }. Datele se vor sincroniza din nou pe toate dispozitivele pe care ești încă autentificat(ă).
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Mesajul de confirmare pe e-mail tocmai a fost returnat. Ai scris corect adresa?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Sari peste parolă data viitoare?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Te-ai autentificat și sincronizarea este activată
inline-passwordless-sync-setup-heading = Sari peste parolă data viitoare?
inline-passwordless-sync-setup-description = Folosește cheia de acces pentru a intra în cont mai rapid.
inline-passwordless-sync-setup-enable-button = Activează cheia de acces
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Se activează…
inline-passwordless-sync-setup-not-now-button = Nu acum
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Cheia de acces este activată pentru autentificarea pentru sincronizare
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Confirmarea cheii de acces nu s-a finalizat
inline-passwordless-sync-setup-error-cancelled-description = Confirmă cu cheia de acces pentru a omite parola data viitoare.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Nu am putut activa cheia de acces pentru autentificarea pentru sincronizare. Data viitoare vei avea nevoie de parolă.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Ups! Nu am putut crea cheia de recuperare a contului. Te rugăm să încerci din nou mai târziu.
inline-recovery-key-setup-recovery-created = Cheia de recuperare a contului a fost creată
inline-recovery-key-setup-download-header = Securizează-ți contul
inline-recovery-key-setup-download-subheader = Descarcă și salveaz-o acum
inline-recovery-key-setup-download-info = Păstrează această cheie într-un loc pe care să îl ții minte — nu vei putea reveni la această pagină mai târziu.
inline-recovery-key-setup-hint-header = Recomandare de securitate
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Creează o cheie de recuperare a contului
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Descarcă cheia de recuperare a contului
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Adaugă un pont pentru cheia de recuperare
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Alege o metodă de recuperare
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Salvează-ți codurile de rezervă
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Confirmă un cod de rezervă
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Adaugă un număr de telefon de recuperare
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Confirmă-ți numărul de telefon de recuperare
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Autentificarea în doi pași este activată

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Anulează configurarea
inline-totp-setup-continue-button = Continuă
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Adaugă un plus de securitate contului prin solicitarea de coduri de autentificare de la una dintre aceste <authenticationAppsLink>aplicații de autentificare</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Activează autentificarea în doi pași <span>pentru a continua cu setările contului</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Activează autentificarea în doi pași <span>pentru a continua cu { $serviceName }</span>
inline-totp-setup-ready-button = Gata
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scanează codul de autentificare <span>pentru a continua cu { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Introdu manual codul <span>pentru a continua cu { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scanează codul de autentificare <span>pentru a continua cu setările contului</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Introdu manual codul <span>pentru a continua cu setările contului</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Tastează această cheie secretă în aplicația de autentificare. <toggleToQRButton>Scanei codul QR în schimb?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scanează codul QR în aplicația de autentificare și apoi introdu codul de autentificare furnizat. <toggleToManualModeButton>Nu poți scana codul?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Când ai terminat, va începe să genereze coduri de autentificare pe care să le introduci.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Cod de autentificare
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Necesită cod de autentificare
tfa-qr-code-alt = Folosește codul { $code } și configurează autentificarea în doi pași în aplicațiile acceptate.
inline-totp-setup-page-title = Autentificare în doi pași
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Configurează autentificarea în doi pași
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Conectează aplicația de autentificare

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Pagina nu a fost găsită
page-not-found-description = Pagina pe care ai solicitat-o nu a fost găsită. Am fost anunțați și vom repara orice linkuri care ar putea fi defecte.
page-not-found-home-button = Acasă
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Pagina nu a fost găsită

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Tocmai te-ai autentificat în { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Da, aprobă dispozitivul
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Dacă nu ai fost tu, <a>schimbă-ți parola</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Aprobă autentificarea în { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Dispozitiv conectat
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Acum te sincronizezi cu: { $deviceFamily } pe { $deviceOS }
pair-auth-complete-sync-benefits-text = Acum poți accesa filele deschise, parolele și marcajele pe toate dispozitivele tale.
pair-auth-complete-see-tabs-button = Vezi file de pe dispozitivele sincronizate
pair-auth-complete-manage-devices-link = Gestionează dispozitivele

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Ești gata să trimiți niște file
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } pentru { $deviceOS } este conectat.
pair-auth-complete-send-tab-benefits = Poți trimite instant file deschise, parole și marcaje între dispozitive.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Dispozitiv conectat
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Gata pentru trimitere de file

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Introdu codul de autentificare <span>pentru a continua cu setările contului</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Introdu codul de autentificare <span>pentru a continua cu { $serviceName }</span>
auth-totp-instruction = Deschide aplicația de autentificare și introdu codul de autentificare furnizat.
auth-totp-input-label = Introdu codul de 6 cifre
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Confirmă
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Necesită cod de autentificare
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Asociază cu autentificarea în doi pași

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Acum este necesară aprobarea <span>de pe celălalt dispozitiv</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Aprobă pe celălalt dispozitiv

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Asociere dispozitive eșuată
pair-failure-message-v2 = Configurarea nu a putut fi finalizată. Te rugăm să te autentifici cu adresa de e-mail.
pair-failure-try-again-link = Încearcă din nou
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Asocierea dispozitivelor a eșuat

## Pair index page

pair-sync-header = Sincronizează { -brand-firefox } pe telefon sau tabletă
pair-cad-header-v2 = Conectează alt dispozitiv
pair-already-have-firefox-paragraph = Ai deja { -brand-firefox } pe telefon sau tabletă?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Sincronizează-ți dispozitivul
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Sau descarcă
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scanează ca să descarci { -brand-firefox } pentru mobil sau trimite-ți un <linkExternal>link de descărcare</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Nu acum
pair-take-your-data-message = Ia cu tine filele, marcajele și parolele oriunde folosești { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Începe
# This is the aria label on the QR code image
pair-qr-code-aria-label = Cod QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Sincronizează-ți experiența cu { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Vezi parolele salvate, filele, istoricul de navigare și multe altele — pe toate dispozitivele.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Descarcă sau deschide { -brand-firefox } pe dispozitivul unde vrei să trimiți filele
# Legend for the radio button fieldset
pair-choice-legend = Selectează o opțiune pentru a continua:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Am deja { -brand-firefox } pentru mobil
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Începe sincronizarea acum dacă ai deja { -brand-firefox } pe dispozitivul mobil.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Nu am { -brand-firefox } pentru mobil
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Descarcă { -brand-firefox } pe dispozitivul mobil, apoi începe sincronizarea.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Continuă
# Success banner shown after signing in
pair-signed-in-successfully = Autentificare reușită!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Contul a fost creat. Acum te sincronizezi.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Parola a fost creată. Acum te sincronizezi.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Descarcă { -brand-firefox } pentru mobil
# Description for the download screen
pair-download-description = Pentru a sincroniza { -brand-firefox } pe telefon sau tabletă, trebuie mai întâi să descarci { -brand-firefox } pentru mobil. Iată cum:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Pasul { $stepNumber }</b>: Descarcă { -brand-firefox } scanând acest cod QR cu camera dispozitivului mobil:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Pasul { $stepNumber }</b>: Selectează „Continuă cu sincronizarea” pentru sincronizarea experienței tale { -brand-firefox } pe dispozitivul mobil.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Continuă cu sincronizarea
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Conectează alt dispozitiv
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Trimite file spre alt dispozitiv
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Descarcă { -brand-firefox } pentru dispozitive mobile

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Dispozitiv conectat
pair-success-message-2 = Asociere reușită.
pair-success-tab-close-message = Fila va fi închisă automat de { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Dispozitiv conectat

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Confirmă asocierea <span>pentru { $email }</span>
pair-supp-allow-confirm-button = Confirmă asocierea
pair-supp-allow-cancel-link = Anulează
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Confirmă asocierea

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Acum este necesară aprobarea <span>de pe celălalt dispozitiv</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Aprobă pe celălalt dispozitiv

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Asociere folosind o aplicație
pair-unsupported-message = Ai folosit camera sistemului? Trebuie să efectuezi o asociere dintr-o aplicație { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ups! Se pare că nu folosești { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Treci pe { -brand-firefox } și deschide această pagină ca să conectezi alt dispozitiv.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ups! Se pare că nu folosești { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Dispozitivul tău este în curs de conectare cu { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Deschide { -brand-firefox } pe calculator, intră pe <b>firefox.com/pair</b> și urmează instrucțiunile de pe ecran ca să îți conectezi dispozitivul mobil.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Află mai multe
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ups! Ceva nu a funcționat.
pair-unsupported-desktop-firefox-fallback-message-v2 = Te rugăm să închizi această filă și să încerci din nou.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Necesită { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Asociază folosind o aplicație
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Conectează-ți dispozitivul mobil
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Ceva nu a mers bine

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Aprobi conectarea?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Da, aprobă conectarea
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Nu ești tu? <changePassword>Schimbă-ți parola</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Aprobă autentificarea

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Continuă pe dispozitivul mobil
pair2-authority-continue-on-mobile-description = Urmează pașii de pe telefon sau tabletă.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Anulează
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Continuă pe dispozitivul mobil

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Deschide { -brand-firefox } pentru sincronizare
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Pentru a configura sincronizarea pe toate dispozitivele, deschide { -brand-firefox } pe acest dispozitiv și accesează<b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Descarcă { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Deschide { -brand-firefox } pentru sincronizare

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Scanează pentru conectarea dispozitivului mobil
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scanează codul QR cu telefonul sau tableta pentru a-ți sincroniza marcajele, filele și multe altele din { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Cod QR pentru conectarea dispozitivului mobil
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Alte modalități de autentificare
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Treci peste deocamdată
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Scanează pentru conectarea dispozitivului mobil

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Dispozitivul este conectat
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Sincronizarea este în curs. Poate dura puțin până când apar datele sincronizate. Între timp, poți naviga în continuare.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Gestionează setările de sincronizare
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Dispozitiv conectat

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Încă vrei să conectezi un dispozitiv?
pair2-authority-timeout-and-cancel-timeout-description = Se pare că timpul de conectare a expirat. Încercă din nou dacă dorești în continuare să-ți conectezi dispozitivul mobil și să-ți sincronizezi datele { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Anulat
pair2-authority-timeout-and-cancel-canceled-description = Dacă te-ai răzgândit sau dorești să conectezi un alt dispozitiv, încercă din nou.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Încearcă din nou
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Setări de sincronizare
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Timpul de conectare a expirat
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Asociere anulată

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Un ultim pas pentru sincronizare
pair2-supplicant-approve-sign-in-instruction = Aprobă autentificarea pe calculator.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Anulează
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Un ultim pas pentru sincronizare

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Conectezi acest dispozitiv la contul tău?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Conectează
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Anulează
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Conectează acest dispozitiv

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Deschide { -brand-firefox } pe acest dispozitiv
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Descarcă { -brand-firefox } pentru a-ți sincroniza marcajele, istoricul și multe altele pe toate dispozitivele.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Continuă în { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Se deschide { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Descarcă { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Am deja { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Află mai multe
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Deschide { -brand-firefox } pe acest dispozitiv

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Finalizează asocierea în aplicație

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Pentru a conecta un dispozitiv
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Pe calculator, deschide { -brand-firefox } și accesează <b>firefox.com/pair</b> și urmează instrucțiunile de pe ecran pentru a conecta acest dispozitiv mobil.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Află mai multe
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Gata de scanare

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Dispozitivul tău este conectat
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Sincronizarea este în curs. Poate dura puțin până când apar datele sincronizate. Între timp, poți naviga în continuare.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Dispozitiv conectat

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Se pare că timpul de conectare a expirat
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Pentru a-ți conecta dispozitivul mobil și a-ți sincroniza datele { -brand-firefox }, accesează <b>firefox.com/pair</b> pe calculator.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Anulat
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Pentru a conecta un dispozitiv oricând, accesează <b>firefox.com/pair</b> pe calculator.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Deja ești autentificat(ă) pe acest dispozitiv
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Pentru autentificarea în contul de pe calculator, ieși din contul { -brand-firefox } de pe acest dispozitiv, apoi intră pe <b>firefox.com/pair</b> de pe calculator ca să finalizezi autentificarea.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Timpul de conectare a expirat
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Asociere anulată
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Dispozitiv deja conectat

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } vrea acces la:
permissions-label-email = Adresa de e-mail
permissions-label-display-name = Nume afișat
permissions-label-avatar = Imaginea contului
permissions-continue-button = Continuă
permissions-cancel-button = Anulează
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Revizuiește permisiunile

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Te rugăm să îți schimbi parola
force-password-change-info = Am detectat un comportament suspect în { -product-mozilla-account }. Pentru a-ți proteja contul, te rugăm să creezi o parolă nouă. O vei folosi pentru a te conecta din nou la toate serviciile { -product-mozilla-account }.
force-password-change-data-info = Istoricul, marcajele, datele de autentificare și alte date personale sincronizate nu se vor pierde.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Schimbă-ți parola

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } confirmat
service-welcome-signin-success-banner = Autentificare reușită!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Apoi: Activează VPN-ul
service-welcome-vpn-description = Încă un pas pentru a îmbunătăți confidențialitatea browserului tău. Accesează panoul deschis și activează-l.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Activează VPN-ul

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Creează o parolă pentru sincronizare
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Îți criptează datele. Trebuie să fie diferită de parola contului { -brand-google } sau { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Această parolă îți criptează datele sincronizate și le păstrează în siguranță.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Creează o parolă pentru sincronizare

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Te rugăm să aștepți, ești redirecționat(ă) către aplicația autorizată.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Introdu cheia de recuperare a contului
account-recovery-confirm-key-instruction = Cheia recuperează datele de navigare criptate, cum ar fi parolele și marcajele, de pe serverele { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Introdu cheia de recuperare a contului din 32 de caractere
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Sugestia ta de stocare:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Continuă
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Nu găsești cheia de recuperare a contului?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Resetează parola cu cheia de recuperare

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Creează o parolă nouă
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Parolă setată
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Ne pare rău, a apărut o problemă la setarea parolei
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Folosește cheia de recuperare a contului
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Parola a fost resetată.
reset-password-complete-banner-message = Nu uita să generezi o cheie nouă de recuperare a contului din setările { -product-mozilla-account } pentru a preveni viitoare probleme la intrarea în cont.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Creează o parolă nouă
confirm-backup-code-reset-password-input-label = Introdu codul de 10 caractere
confirm-backup-code-reset-password-confirm-button = Confirmă
confirm-backup-code-reset-password-subheader = Introdu codul de autentificare de rezervă
confirm-backup-code-reset-password-instruction = Introdu unul dintre codurile de unică folosință pe care le-ai salvat când ai configurat autentificarea în doi pași.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Ți-ai blocat accesul la cont?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Resetează parola cu un cod de rezervă

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Verifică-ți e-mailul
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Am trimis un cod de confirmare la adresa <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Introdu în 10 minute codul din 8 cifre
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Continuă
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Retrimite codul
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Folosește alt cont
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Verifică-ți e-mailul pentru resetarea parolei

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Resetează-ți parola
confirm-totp-reset-password-subheader-v2 = Introdu codul de autentificare în doi pași
confirm-totp-reset-password-instruction-v2 = Verifică-ți <strong>aplicația de autentificare</strong> pentru resetarea parolei.
confirm-totp-reset-password-trouble-code = Ai probleme cu introducerea codului?
confirm-totp-reset-password-confirm-button = Confirmă
confirm-totp-reset-password-input-label-v2 = Introdu codul de 6 cifre
confirm-totp-reset-password-use-different-account = Folosește alt cont
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Resetează parola prin autentificare în doi pași

## ResetPassword start page

password-reset-flow-heading = Resetează-ți parola
password-reset-forgot-heading = Ți-ai uitat parola?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Încearcă să intri în cont cu { -brand-google }, { -brand-apple } sau o cheie de acces.</signInLink> Sau introdu adresa de e-mail și îți vom trimite un cod ca să îți resetezi parola.
password-reset-email-input =
    .label = Introdu adresa de e-mail
password-reset-submit-button-2 = Continuă
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Resetarea parolei poate afecta recuperarea datelor sincronizate din browser. <learnMoreLink>Află mai multe</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Resetează-ți parola

## ResetPasswordConfirmed

reset-password-complete-header = Parola a fost resetată
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Continuă cu { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Resetarea parolei a fost finalizată

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Resetează-ți parola
password-reset-recovery-method-subheader = Alege o metodă de recuperare
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Hai să ne asigurăm că tu folosești metodele de recuperare.
password-reset-recovery-method-phone = Număr de telefon de recuperare
password-reset-recovery-method-code = Coduri de autentificare de rezervă
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } cod rămas
        [few] { $numBackupCodes } coduri rămase
       *[other] { $numBackupCodes } de coduri rămase
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = A apărut o problemă la trimiterea unui cod către numărul tău de telefon de recuperare
password-reset-recovery-method-send-code-error-description = Te rugăm să încerci din nou mai târziu sau să folosești codurile de autentificare de rezervă.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Resetează-ți parola cu o metodă de recuperare

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Resetează-ți parola
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Introdu codul de recuperare
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = A fost trimis prin SMS un cod de 6 cifre la numărul de telefon care se termină în <span>{ $lastFourPhoneDigits }</span>. Codul expiră după 5 minute. Nu distribui acest cod nimănui.
reset-password-recovery-phone-input-label = Introdu codul de 6 cifre
reset-password-recovery-phone-code-submit-button = Confirmă
reset-password-recovery-phone-resend-code-button = Retrimite codul
reset-password-recovery-phone-resend-success = Cod trimis
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Ți-ai blocat accesul la cont?
reset-password-recovery-phone-send-code-error-heading = A apărut o problemă la trimiterea unui cod
reset-password-recovery-phone-code-verification-error-heading = A apărut o problemă la verificarea codului
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Te rugăm să încerci din nou mai târziu.
reset-password-recovery-phone-invalid-code-error-description = Codul este nevalid sau expirat.
reset-password-recovery-phone-invalid-code-error-link = Folosești în schimb coduri de autentificare de rezervă?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Resetează-ți parola cu numărul de telefon de recuperare
reset-password-with-recovery-key-verified-page-title = Parolă resetată cu succes
reset-password-complete-new-password-saved = Parolă nouă salvată!
reset-password-complete-recovery-key-created = Cheia nouă de recuperare a contului a fost creată. Descarc-o și salveaz-o acum.
reset-password-complete-recovery-key-download-info =
    Cheia este esențială pentru
    recuperarea datelor în caz că uiți parola. <b>Descarc-o acum și salveaz-o în siguranță
    pentru că nu vei mai avea acces mai târziu la această pagină.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Adaugă un pont pentru cheia de recuperare

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Eroare 500
server-error-description = Vai, ceva nu a funcționat! Am fost anunțați și vom lucra la o soluție.
server-error-home-button = Acasă
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Eroare de server

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Eroare:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Se validează autentificarea în cont…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Eroare de confirmare
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Link de confirmare expirat
signin-link-expired-message-2 = Linkul pe care ai dat clic a expirat sau a fost deja utilizat.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Eroare de confirmare a autentificării
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Se confirmă autentificarea

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Introdu parola
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Intră în cont
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Alege o metodă de autentificare
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Introdu parola <span> pentru contul { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Începe sincronizarea
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Continuă cu { $serviceName }
signin-subheader-without-logo-default = Continuă spre setările contului
signin-button = Intră în cont
signin-header = Intră în cont
signin-use-a-different-account-link = Folosește alt cont
signin-forgot-password-link = Ți-ai uitat parola?
signin-password-button-label = Parolă
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.
signin-code-expired-error = Codul a expirat. Te rugăm să intri din nou în cont.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Ceva nu a funcționat. Te rugăm să te autentifici din nou în cont.
signin-account-locked-banner-heading = Resetează-ți parola
signin-account-locked-banner-description = Ți-am blocat contul pentru a-l proteja de activități suspecte.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Resetează-ți parola ca să intri în cont

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Linkul pe care ai dat clic avea caractere lipsă și este posibil să fi fost corupt de către clientul de e-mail. Copiază adresa cu grijă și încearcă din nou.
report-signin-header = Raportezi autentificarea neautorizată?
report-signin-body = Ai primit un mesaj pe e-mail cu privire la o tentativă de acces la cont. Vrei să raportezi activitatea ca suspicioasă?
report-signin-submit-button = Raportează activitatea
report-signin-support-link = De ce s-a întâmplat asta?
report-signin-error = Ne pare rău, a apărut o problemă la trimiterea raportului.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Raportează o autentificare neautorizată
signin-bounced-header = Ne pare rău. Ți-am blocat contul.
# $email (string) - The user's email.
signin-bounced-message = Mesajul de confirmare trimis pe e-mail la { $email } a fost returnat și ți-am blocat contul pentru a-ți proteja datele { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Dacă este o adresă de e-mail validă, <linkExternal>anunță-ne</linkExternal> și te putem ajuta să-ți deblochezi contul.
signin-bounced-create-new-account = Nu mai deții adresa de e-mail? Creează un cont nou
back = Înapoi
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Cont blocat

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Finalizează autentificarea
signin-passkey-fallback-heading = Introdu parola pentru sincronizare
signin-passkey-fallback-body = Pentru a-ți păstra datele în siguranță, trebuie să introduci parola când folosești această cheie de acces.
signin-passkey-fallback-password-label = Parolă
signin-passkey-fallback-continue = Continuă
signin-passkey-fallback-forgot-password-link = Ți-ai uitat parola?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Dispozitivul necesită parola
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Browserul sau dispozitivul nu îți poate folosi cheia de acces pentru a intra în cont și a face singur sincronizarea.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Cheia de acces nu a putut debloca sincronizarea
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Ceva nu a mers bine, așa că vei avea nevoie de parolă de data aceasta.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Află mai multe
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Introdu parola pentru sincronizare

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Introdu codul de confirmare
signin-passwordless-code-subheading = Intri în cont dintr-un singur pas când folosești acest cod.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Introdu codul care a fost trimis la <email>{ $email }</email> în termen de { $expirationMinutes } minut.
        [few] Introdu codul care a fost trimis la <email>{ $email }</email> în termen de { $expirationMinutes } minute.
       *[other] Introdu codul care a fost trimis la <email>{ $email }</email> în termen de { $expirationMinutes } de minute.
    }
signin-passwordless-code-input-label-v2 = Introdu codul de 6 cifre
signin-passwordless-code-confirm-button = Confirmă
signin-passwordless-code-required-error = Necesită cod de confirmare
signin-passwordless-code-expired = A expirat codul?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Trimite codul nou prin e-mail în { $seconds } secundă
        [few] Trimite codul nou prin e-mail în { $seconds } secunde
       *[other] Trimite codul nou prin e-mail în { $seconds } de secunde
    }
signin-passwordless-code-resend-link = Trimite codul nou prin e-mail.
signin-passwordless-code-resend-error = Ceva nu a mers bine. Nu s-a putut trimite un cod nou.
signin-passwordless-code-other-account-link = Folosește alt cont

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Îți faci cont dintr-un singur pas când folosești acest cod.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Ai activată autentificarea în doi pași în cont. Te rugăm să te conectezi cu parola.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Intră în cont cu un cod pe e-mail
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Fă-ți un cont cu un cod pe e-mail

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Intră în cont
signin-recovery-method-subheader = Alege o metodă de recuperare
signin-recovery-method-details = Hai să ne asigurăm că tu folosești metodele de recuperare.
signin-recovery-method-phone = Număr de telefon de recuperare
signin-recovery-method-code-v2 = Coduri de autentificare de rezervă
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } cod rămas
        [few] { $numBackupCodes } coduri rămase
       *[other] { $numBackupCodes } de coduri rămase
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = A apărut o problemă la trimiterea unui cod către numărul tău de telefon de recuperare
signin-recovery-method-send-code-error-description = Te rugăm să încerci din nou mai târziu sau să folosești codurile de autentificare de rezervă.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Intră în cont cu o metodă de recuperare

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Intră în cont
signin-recovery-code-sub-heading = Introdu codul de autentificare de rezervă
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Introdu unul dintre codurile de unică folosință pe care le-ai salvat când ai configurat autentificarea în doi pași.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Introdu codul de 10 caractere
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Confirmă
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Folosește numărul de telefon de recuperare
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Ți-ai blocat accesul la cont?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Necesită cod de autentificare de rezervă
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = A apărut o problemă la trimiterea unui cod către numărul tău de telefon de recuperare
signin-recovery-code-use-phone-failure-description = Te rugăm să încerci din nou mai târziu.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Intră în cont cu un cod de rezervă

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Intră în cont
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Introdu codul de recuperare
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = A fost trimis prin SMS un cod de 6 cifre la numărul de telefon care se termină în <span>{ $lastFourPhoneDigits }</span>. Codul expiră după 5 minute. Nu distribui acest cod nimănui.
signin-recovery-phone-input-label = Introdu codul de 6 cifre
signin-recovery-phone-code-submit-button = Confirmă
signin-recovery-phone-resend-code-button = Retrimite codul
signin-recovery-phone-resend-success = Cod trimis
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Ți-ai blocat accesul la cont?
signin-recovery-phone-send-code-error-heading = A apărut o problemă la trimiterea unui cod
signin-recovery-phone-code-verification-error-heading = A apărut o problemă la verificarea codului
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Te rugăm să încerci din nou mai târziu.
signin-recovery-phone-invalid-code-error-description = Codul este nevalid sau expirat.
signin-recovery-phone-invalid-code-error-link = Folosești în schimb coduri de autentificare de rezervă?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Autentificare cu succes. Este posibil să se aplice limite dacă îți folosești iar numărul de telefon de recuperare.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Intră în cont cu un număr de telefon de recuperare

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Îți mulțumim pentru vigilență
signin-reported-message = Echipa noastră a fost notificată. Raporturi precum acestea ne ajută să ținem departe intrușii.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Autentificare raportată

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Introdu codul de confirmare<span> pentru contul { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Introdu în 5 minute codul trimis la <email>{ $email }</email>.
signin-token-code-input-label-v2 = Introdu codul de 6 cifre
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Confirmă
signin-token-code-code-expired = A expirat codul?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Trimite un cod nou pe e-mail.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Trimite codul nou prin e-mail în { $seconds } secundă
        [few] Trimite codul nou prin e-mail în { $seconds } secunde
       *[other] Trimite codul nou prin e-mail în { $seconds } de secunde
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Necesită cod de confirmare
signin-token-code-resend-error = Ceva nu a mers bine. Nu s-a putut trimite un cod nou.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Confirmă autentificarea cu un cod pe e-mail

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Intră în cont
signin-totp-code-subheader-v2 = Introdu codul de autentificare în doi pași
signin-totp-code-instruction-v4 = Verifică-ți <strong>aplicația de autentificare</strong> pentru confirmarea intrării în cont.
signin-totp-code-input-label-v4 = Introdu codul de 6 cifre
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = De ce ți se cere să te autentifici?
signin-totp-code-aal-banner-content = Ai configurat autentificarea în doi pași în cont, dar nu te-ai conectat încă cu un cod pe acest dispozitiv.
signin-totp-code-aal-sign-out = Ieși din cont pe acest dispozitiv
signin-totp-code-aal-sign-out-error = Ne pare rău, a apărut o problemă la ieșirea din cont
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Confirmă
signin-totp-code-other-account-link = Folosește un alt cont
signin-totp-code-recovery-code-link = Ai probleme cu introducerea codului?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Necesită cod de autentificare
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Intră în cont prin autentificare în doi pași

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorizează această autentificare
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Verifică-ți căsuța de e-mail pentru codul de autorizare trimis către { $email }.
signin-unblock-code-input = Introdu codul de autorizare
signin-unblock-submit-button = Continuă
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Necesită cod de autorizare
signin-unblock-code-incorrect-length = Codul de autorizare trebuie să conțină 8 caractere
signin-unblock-code-incorrect-format-2 = Codul de autorizare poate conține doar litere și/sau cifre
signin-unblock-resend-code-button = Nu e în căsuța poștală sau în dosarul de spam? Retrimite
signin-unblock-support-link = De ce s-a întâmplat asta?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Autorizează această autentificare

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Confirmă adresa de e-mail
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Introdu codul de confirmare <span>pentru contul { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Introdu în 5 minute codul trimis la <email>{ $email }</email>.
confirm-signup-code-input-label = Introdu codul de 6 cifre
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Confirmă
confirm-signup-code-sync-button = Începe sincronizarea
confirm-signup-code-code-expired = A expirat codul?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Trimite codul nou prin e-mail.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Trimite codul nou prin e-mail în { $seconds } secundă
        [few] Trimite codul nou prin e-mail în { $seconds } secunde
       *[other] Trimite codul nou prin e-mail în { $seconds } de secunde
    }
confirm-signup-code-success-alert = Cont confirmat cu succes
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Necesită cod de confirmare
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } va încerca să te trimită înapoi ca să folosești o mască de e-mail după ce intri în cont.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Creează o parolă
signup-relay-info = Necesită parolă pentru gestionarea în siguranță a adreselor de e-mail mascate și pentru accesarea instrumentelor de securitate { -brand-mozilla }.
signup-sync-info = Sincronizează-ți parolele, marcajele și multe altele oriunde folosești { -brand-firefox }.
signup-sync-info-with-payment = Sincronizează-ți parolele, metodele de plată, marcajele și multe altele oriunde folosești { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Schimbă e-mailul
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Creează-ți contul

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Sincronizarea este activată
signup-confirmed-sync-success-banner = { -product-mozilla-account } confirmat
signup-confirmed-sync-button = Începe să navighezi
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Parolele, metodele de plată, adresele, marcajele, istoricul și multe altele se pot sincroniza oriunde folosești { -brand-firefox }.
signup-confirmed-sync-description-v2 = Parolele, adresele, marcajele, istoricul și multe altele se pot sincroniza oriunde folosești { -brand-firefox }.
signup-confirmed-sync-add-device-link = Adaugă alt dispozitiv
signup-confirmed-sync-manage-sync-button = Gestionează sincronizarea
signup-confirmed-sync-set-password-success-banner = Parola de sincronizare a fost creată
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Sincronizarea este activată

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } trebuie actualizat
update-firefox-description = { -product-mozilla-account } utilizează funcționalități care nu au suport în versiunea ta de { -brand-firefox }. Te rugăm să descarci și să instalezi cea mai recentă versiune de { -brand-firefox } pentru a continua.
update-firefox-download-button = Descarcă cea mai recentă versiune
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } trebuie actualizat
