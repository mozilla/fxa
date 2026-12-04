# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = È stato inviato un nuovo codice alla tua email.
resend-link-success-banner-heading = È stato inviato un nuovo link al tuo indirizzo email.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Aggiungi { $accountsEmail } ai tuoi contatti per garantire una consegna senza problemi.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Indietro
button-back-title = Indietro

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Scarica e continua
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Siamo spiacenti, si è verificato un problema durante il download della chiave di recupero dell’account.

## ButtonPasskeySignin

button-passkey-signin = Accedi con passkey
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Accesso sicuro in corso…

## Dark mode toggle

dark-mode-toggle-light = Chiaro
dark-mode-toggle-dark = Scuro
dark-mode-toggle-system = Sistema
dark-mode-toggle-label = Attiva/disattiva tema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Scaricato
datablock-copy =
    .message = Copiato
datablock-print =
    .message = Stampato

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Codice copiato
       *[other] Codici copiati
    }
datablock-download-success =
    { $count ->
        [one] Codice scaricato
       *[other] Codici scaricati
    }
datablock-print-success =
    { $count ->
        [one] Codice stampato
       *[other] Codici stampati
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Copiato

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (stimato)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (stimato)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (stimato)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (stimato)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Posizione sconosciuta
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } su { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } su { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Indirizzo IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Usa { -brand-firefox } ovunque ti trovi
firefox-promo-banner-mobile-description = Sincronizza schede, segnalibri e password su tutti i tuoi dispositivi. Tutti i tuoi dati sono protetti da crittografia.
firefox-promo-banner-mobile-cta = Connetti un dispositivo
firefox-promo-banner-switch-heading = Basta un attimo per cambiare. Ambientarsi è semplice.
firefox-promo-banner-switch-description = Quando passi a { -brand-firefox }, puoi portare con te segnalibri, password, cronologia e molto altro per iniziare a navigare senza perdere un colpo.
firefox-promo-banner-switch-cta = Passa a { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Immagine di pié di pagina
# Link to the Mozilla accounts help site
footer-help-link = Supporto
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Lingua e tema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Lingua
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Tema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Tema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Password
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Ripeti password
form-password-with-inline-criteria-signup-submit-button = Crea un account
form-password-with-inline-criteria-reset-new-password =
    .label = Nuova password
form-password-with-inline-criteria-confirm-password =
    .label = Conferma password
form-password-with-inline-criteria-reset-submit-button = Crea nuova password
form-password-with-inline-criteria-old-password-label =
    .label = Password precedente
form-password-with-inline-criteria-change-password-submit-button = Cambia password
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Password
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Ripeti password
form-password-with-inline-criteria-set-password-submit-button = Avvia la sincronizzazione
form-password-with-inline-criteria-match-error = Le password non corrispondono
form-password-with-inline-criteria-sr-too-short-message = La password deve contenere almeno 8 caratteri.
form-password-with-inline-criteria-sr-not-email-message = La password non deve contenere il tuo indirizzo email.
form-password-with-inline-criteria-sr-not-common-message = La password non deve essere una password di uso comune.
form-password-with-inline-criteria-sr-requirements-met = La password inserita rispetta tutti i requisiti per le password.
form-password-with-inline-criteria-sr-passwords-match = Le password inserite corrispondono.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Campo obbligatorio

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Inserisci un codice di { $codeLength } cifre per continuare
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Inserisci un codice di { $codeLength } caratteri per continuare
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Chiave di recupero dell’account { -brand-firefox }
get-data-trio-title-backup-verification-codes = Codici di autenticazione di backup
get-data-trio-download-2 =
    .aria-label = Scarica
    .title = Scarica
get-data-trio-copy-2 =
    .aria-label = Copia
    .title = Copia
get-data-trio-print-2 =
    .aria-label = Stampa
    .title = Stampa

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Avviso
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Attenzione
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Avvertenza
authenticator-app-aria-label =
    .aria-label = Applicazione di autenticazione
backup-codes-icon-aria-label-v2 =
    .aria-label = Codici di autenticazione di backup attivati
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Codici di autenticazione di backup disattivati
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS di recupero attivato
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS di recupero disattivato
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Bandiera del Canada
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Spunta
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Completato
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Attivo
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Freccia a destra
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Chiudi messaggio
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Codice
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Modifica
error-icon-aria-label =
    .aria-label = Errore
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informazioni
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Bandiera degli Stati Uniti
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Caricamento in corso…
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Passkey
hearts-broken-image-aria-label =
    .aria-label = Un computer, un telefono cellulare e l’immagine di un cuore spezzato su ciascuno
hearts-verified-image-aria-label =
    .aria-label = Un computer, un telefono cellulare e un tablet con un cuore pulsante su ciascuno
signin-recovery-code-image-description =
    .aria-label = Documento che contiene testo nascosto.
signin-totp-code-image-label =
    .aria-label = Un dispositivo con un codice nascosto a 6 cifre.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Illustrazione per rappresentare una chiave di recupero dell’account.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustrazione per rappresentare una chiave di recupero dell’account.
password-image-aria-label =
    .aria-label = Un’illustrazione per rappresentare la digitazione di una password.
lightbulb-aria-label =
    .aria-label = Illustrazione per rappresentare la creazione di un suggerimento per l’archiviazione.
email-code-image-aria-label =
    .aria-label = Illustrazione per rappresentare un’email contenente un codice.
recovery-phone-image-description =
    .aria-label = Dispositivo mobile che riceve un codice tramite SMS.
recovery-phone-code-image-description =
    .aria-label = Codice ricevuto su un dispositivo mobile.
backup-recovery-phone-image-aria-label =
    .aria-label = Dispositivo mobile con funzionalità SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Schermo del dispositivo con codici
sync-clouds-image-aria-label =
    .aria-label = Nuvole con un’icona che rappresenta la sincronizzazione
confetti-falling-image-aria-label =
    .aria-label = Animazione con coriandoli che cadono
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Finestra di { -brand-firefox } con un badge circolare che mostra un segno di spunta verde e la scritta “VPN”, per indicare che la VPN è attiva.
sync-devices-image-aria-label =
    .aria-label = Una finestra del browser su desktop e uno smartphone che si stanno sincronizzando, con la mascotte di { -brand-firefox } accanto
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo di { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustrazione che indica il successo del cambio password.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Hai effettuato l’accesso a { -brand-firefox }.
inline-recovery-key-setup-create-header = Proteggi il tuo account
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Hai un minuto per proteggere i tuoi dati?
inline-recovery-key-setup-info = Genera una chiave di recupero dell’account in modo da poter ripristinare i dati di navigazione sincronizzati nel caso in cui dimenticassi la password.
inline-recovery-key-setup-start-button = Genera una chiave di recupero dell’account
inline-recovery-key-setup-later-button = Più tardi

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Nascondi password
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Mostra password
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = La password è attualmente visibile sullo schermo.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = La password è attualmente nascosta.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = La password è ora visibile sullo schermo.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = La password è ora nascosta.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Scegli il Paese
input-phone-number-enter-number = Inserisci il numero di telefono
input-phone-number-country-united-states = Stati Uniti
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Link per la reimpostazione della password danneggiato
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Il link di conferma è danneggiato
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Link danneggiato
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Segnala link non funzionante
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Nel link su cui hai fatto clic mancano alcuni caratteri, probabilmente è un problema causato dal client di posta elettronica. Riprova assicurandoti di selezionare e copiare con cura il link.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Ricevi un nuovo link

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Ricordi la password?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Hai una passkey o ricordi la password?
# link navigates to the sign in page
remember-password-signin-link = Accedi

## Locale Toggle Component

locale-toggle-select-label = Scegli lingua
locale-toggle-browser-default = Predefinita del browser
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Richiesta non valida
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Richiesta non valida

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Completa l’associazione nell’app
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Chiudi questa pagina
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tocca il <b>menu dell’app</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Accedi</b>, quindi scansiona il codice
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Ulteriori informazioni

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Scegli una password complessa che non hai utilizzato su altri siti. Assicurati che soddisfi i requisiti di sicurezza:
password-strength-short-instruction = Scegli una password complessa:
password-strength-inline-min-length = Almeno 8 caratteri
password-strength-inline-not-email = Non uguale al tuo indirizzo email
password-strength-inline-not-common = Non una password di uso comune
password-strength-inline-confirmed-must-match = La conferma corrisponde alla nuova password
password-strength-inline-passwords-match = Le password corrispondono

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Il tuo telefono. Le tue regole.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Riprendi da dove eri rimasto, ovunque tu vada
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Le tue schede e molto altro, subito disponibili sul telefono
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Il browser di cui ti fidi, sul tuo telefono
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Lo stesso { -brand-firefox }. Su un altro schermo.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = La tua privacy deve seguirti ovunque
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Più privacy per la tua navigazione
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Al tuo telefono farebbe bene un po’ meno confusione
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Porta con te un modo più sereno di navigare
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Scansiona per scaricare l’app mobile
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Codice QR per ottenere l’app mobile di { -brand-firefox }. Scarica l’app inquadrando con la fotocamera del tuo telefono l’angolo in basso a destra dello schermo per scansionarlo.

## Notification Promo Banner component

account-recovery-notification-cta = Genera
account-recovery-notification-header-value = Non perdere i tuoi dati se dimentichi la password
account-recovery-notification-header-description = Genera una chiave di recupero dell’account in modo da poter ripristinare i dati di navigazione sincronizzati nel caso in cui dimenticassi la password.
recovery-phone-promo-cta = Aggiungi telefono per il recupero dell’account
recovery-phone-promo-heading = Aggiungi ulteriore protezione al tuo account con un telefono per il recupero dell’account
recovery-phone-promo-description = Ora puoi accedere con una password monouso via SMS se non puoi utilizzare l’app di autenticazione in due passaggi.
recovery-phone-promo-info-link = Ulteriori informazioni sul recupero e sui rischi legati allo scambio di SIM (SIM swap)
promo-banner-dismiss-button =
    .aria-label = Chiudi banner

## Ready component

ready-complete-set-up-instruction = Per completare la configurazione inserisci la nuova password sugli altri dispositivi { -brand-firefox }.
manage-your-account-button = Gestisci il tuo account
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Ora puoi utilizzare { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Ora puoi utilizzare le impostazioni dell’account
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Il tuo account è pronto
ready-continue = Continua
sign-in-complete-header = Accesso confermato
sign-up-complete-header = Account confermato
primary-email-verified-header = Indirizzo email principale confermato
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Accesso confermato
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Account confermato
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Indirizzo email principale confermato

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Luoghi in cui conservare la chiave:
flow-recovery-key-download-storage-ideas-folder-v2 = Cartella su un dispositivo sicuro
flow-recovery-key-download-storage-ideas-cloud = Spazio di archiviazione su cloud affidabile
flow-recovery-key-download-storage-ideas-print-v2 = Copia cartacea
flow-recovery-key-download-storage-ideas-pwd-manager = Gestore di password

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Aggiungi un suggerimento per trovare la chiave
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Questo suggerimento dovrebbe aiutarti a ricordare dove hai memorizzato la chiave di recupero dell’account. Possiamo mostrartelo durante la reimpostazione della password per recuperare i tuoi dati.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Inserisci un suggerimento (facoltativo)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Fine
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Il suggerimento deve contenere meno di 255 caratteri.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Il suggerimento non può contenere caratteri Unicode non sicuri. Sono consentiti solo lettere, numeri, segni di punteggiatura e simboli.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Attenzione
password-reset-chevron-expanded = Comprimi avviso
password-reset-chevron-collapsed = Espandi avviso
password-reset-warning-review-sign-in-options = Controlla le opzioni di accesso per conservare i dati del browser
password-reset-warning-have-key = Hai una chiave di recupero dell’account?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Utilizzala per reimpostare la password e conservare i dati del browser
password-reset-warning-signed-in-device = Sei ancora connesso su un altro dispositivo?
password-reset-warning-signed-in-device-description = I dati del browser potrebbero essere disponibili. Reimposta la password, quindi accedi su quel dispositivo per ripristinare e sincronizzare i tuoi dati.
password-reset-warning-restore-data-link = Scopri come ripristinare i dati del browser da un dispositivo ancora connesso
password-reset-warning-new-device = Utilizzi un nuovo dispositivo ma non hai accesso a quelli precedenti?
password-reset-warning-new-device-description = Dopo aver reimpostato la password, i dati crittati del browser sui server di { -brand-firefox } non saranno più disponibili su questo dispositivo.

## Alert Bar

alert-bar-close-message = Chiudi messaggio

## User's avatar

avatar-your-avatar =
    .alt = Il tuo avatar
avatar-default-avatar =
    .alt = Avatar predefinito

##

bento-menu-title-3 = Prodotti { -brand-mozilla }
bento-menu-tagline = Altri prodotti { -brand-mozilla } che proteggono la tua privacy
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Browser { -brand-firefox } per desktop
bento-menu-firefox-mobile = Browser { -brand-firefox } per dispositivi mobili
bento-menu-made-by-mozilla = Realizzato da { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Ottieni { -brand-firefox } sul cellulare o tablet
connect-another-find-fx-mobile-2 = Trova { -brand-firefox } in { -google-play } e { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Scarica { -brand-firefox } su { -google-play }
connect-another-app-store-image-3 =
    .alt = Scarica { -brand-firefox } su { -app-store }

## Connected services section

cs-heading = Servizi connessi
cs-description = Tutti i servizi ai quali hai effettuato l’accesso e che stai utilizzando.
cs-cannot-refresh = Siamo spiacenti, si è verificato un problema durante l’aggiornamento della lista dei servizi connessi.
cs-cannot-disconnect = Client non trovato, impossibile effettuare la disconnessione
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Disconnesso da { $service }
cs-refresh-button =
    .title = Aggiorna i servizi connessi
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Connetti un dispositivo
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Elementi duplicati o mancanti?
cs-disconnect-sync-heading = Disconnetti da Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = I dati relativi alla navigazione rimarranno nel dispositivo <span>{ $device }</span>, ma non verranno più sincronizzati con il tuo account.
cs-disconnect-sync-reason-3 = Per quale motivo stai disconnettendo <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Il dispositivo è:
cs-disconnect-sync-opt-suspicious = Sospetto
cs-disconnect-sync-opt-lost = Perso o rubato
cs-disconnect-sync-opt-old = Vecchio o sostituito
cs-disconnect-sync-opt-duplicate = Duplicato
cs-disconnect-sync-opt-not-say = Preferisco non rispondere

##

cs-disconnect-advice-confirm = OK
cs-disconnect-lost-advice-heading = Dispositivo perso o rubato disconnesso
cs-disconnect-lost-advice-content-3 = Poiché il tuo dispositivo è stato smarrito o rubato, per mantenere le tue informazioni al sicuro è consigliato cambiare la password dell’{ -product-mozilla-account } nelle impostazioni. Dovresti anche verificare con il produttore del tuo dispositivo come cancellare i dati da remoto.
cs-disconnect-suspicious-advice-heading = Dispositivo sospetto disconnesso
cs-disconnect-suspicious-advice-content-2 = Se il dispositivo disconnesso è effettivamente sospetto, ti consigliamo di modificare la password dell’{ -product-mozilla-account } nelle impostazioni del tuo account per mantenere le tue informazioni al sicuro. Ti consigliamo anche di modificare qualsiasi altra password salvata in { -brand-firefox } digitando about:logins nella barra degli indirizzi.
cs-sign-out-button = Disconnetti

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = VPN integrata in { -brand-firefox }

## Data collection section

dc-heading = Raccolta e utilizzo dati
dc-subheader-moz-accounts = { -product-mozilla-accounts(capitalization: "uppercase") }
dc-subheader-ff-browser = Browser { -brand-firefox }
dc-subheader-content-2 = Consenti al servizio di { -product-mozilla-accounts } di inviare a { -brand-mozilla } dati tecnici e di interazione.
dc-subheader-ff-content = Per controllare o aggiornare le impostazioni relative ai dati tecnici e di interazione del browser { -brand-firefox }, apri le impostazioni di { -brand-firefox } e accedi a Privacy e sicurezza.
dc-opt-out-success-2 = Disattivazione riuscita. Il servizio di { -product-mozilla-accounts } non invierà a { -brand-mozilla } dati tecnici o di interazione.
dc-opt-in-success-2 = Grazie! La condivisione di questi dati ci aiuta a migliorare il servizio di { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Siamo spiacenti, si è verificato un problema durante la modifica delle preferenze relative alla raccolta dati
dc-learn-more = Ulteriori informazioni

## Synced data row

dc-subheader-synced-data = Dati sincronizzati
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Elimina i dati sincronizzati archiviati sui server di { -brand-mozilla }. Questa operazione non eliminerà automaticamente i dati dai tuoi dispositivi né disattiverà la sincronizzazione. Per scegliere quali dati sincronizzare su questo dispositivo, nelle impostazioni di { -brand-firefox } <accountSettingsLink>vai a Account e sincronizzazione</accountSettingsLink>.
dc-synced-data-delete-button = Elimina i dati sincronizzati
drop-down-menu-title-2 = Menu dell’{ -product-mozilla-account }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Accesso effettuato come
drop-down-menu-sign-out = Disconnetti
drop-down-menu-sign-out-error-2 = Si è verificato un problema durante la disconnessione

## Flow Container

flow-container-back = Indietro

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Passaggio 1 di 2
delete-sync-data-confirm-pwd-heading = Per sicurezza, inserisci di nuovo la password
delete-sync-data-confirm-pwd-input-label = Inserisci la password
delete-sync-data-confirm-pwd-submit-button = Continua

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Passaggio 2 di 2
delete-sync-data-heading = Eliminare i dati sincronizzati?
delete-sync-data-content = Questa operazione elimina i dati sincronizzati dai server di { -brand-mozilla }, ma non dai tuoi dispositivi. Se la sincronizzazione è attiva, i dati verranno nuovamente sincronizzati con i server di { -brand-mozilla }. La sincronizzazione continuerà su tutti i dispositivi su cui hai effettuato l’accesso.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (questo dispositivo)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Dispositivo sconosciuto
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Disconnetti i dispositivi per interrompere la sincronizzazione dei dati
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Disconnetti
delete-sync-data-cancel = Annulla
delete-sync-data-delete = Elimina
delete-sync-data-delete-and-sign-out = Elimina e disconnettiti

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Reinserisci la password per motivi di sicurezza
flow-recovery-key-confirm-pwd-input-label = Inserisci la password
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Genera una chiave di recupero dell’account
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Genera una nuova chiave di recupero dell’account

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Chiave di recupero dell’account generata: scaricala e salvala subito
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Questa chiave ti consente di recuperare i tuoi dati se dimentichi la password. Scaricala adesso e conservala in un luogo facile da ricordare (non sarà possibile ritornare a questa pagina).
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Continua senza scaricare

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = La chiave di recupero dell’account è stata generata

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Genera una chiave di recupero dell’account nel caso in cui dimentichi la password
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Modifica la chiave di recupero dell’account
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Crittiamo i dati di navigazione: password, segnalibri e altro ancora. È ottimo per la privacy, ma potresti perdere i tuoi dati se dimentichi la password.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Ecco perché è così importante generare una chiave di recupero dell’account: puoi usarla per ripristinare i tuoi dati.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Inizia
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Annulla

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Connettiti all’app di autenticazione
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Passaggio 1:</strong> scansiona questo codice QR utilizzando un’app di autenticazione, come Duo o Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Codice QR per impostare l’autenticazione in due passaggi. Scansionalo o scegli “Non riesci a scansionare il codice QR?” per ottenere una chiave segreta di configurazione.
flow-setup-2fa-cant-scan-qr-button = Non riesci a scansionare il codice QR?
flow-setup-2fa-manual-key-heading = Inserisci il codice manualmente
flow-setup-2fa-manual-key-instruction = <strong>Passaggio 1:</strong> inserisci questo codice nell’app di autenticazione che preferisci.
flow-setup-2fa-scan-qr-instead-button = Vuoi scansionare il codice QR?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Ulteriori informazioni sulle app di autenticazione
flow-setup-2fa-button = Continua
flow-setup-2fa-step-2-instruction = <strong>Passaggio 2:</strong> inserisci il codice dall’app di autenticazione.
flow-setup-2fa-input-label = Inserisci il codice a 6 cifre
flow-setup-2fa-code-error = Codice non valido o scaduto. Controlla l’app di autenticazione e riprova.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Scegli un metodo di recupero
flow-setup-2fa-backup-choice-description = Questo ti consente di completare l’accesso se non riesci ad accedere al tuo dispositivo mobile o all’app di autenticazione.
flow-setup-2fa-backup-choice-phone-title = Telefono per il recupero dell’account
flow-setup-2fa-backup-choice-phone-badge = Più semplice
flow-setup-2fa-backup-choice-phone-info = Ricevi un codice di recupero via SMS. Attualmente disponibile negli Stati Uniti e in Canada.
flow-setup-2fa-backup-choice-code-title = Codici di autenticazione di backup
flow-setup-2fa-backup-choice-code-badge = Più sicuro
flow-setup-2fa-backup-choice-code-info = Crea e salva codici di autenticazione monouso.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Ulteriori informazioni sul recupero e sui rischi legati allo scambio di SIM (SIM swap)

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Digita il codice di autenticazione di backup
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Conferma di aver salvato i codici inserendone uno. Senza questi codici potresti non essere in grado di accedere se non hai accesso all’app di autenticazione.
flow-setup-2fa-backup-code-confirm-code-input = Inserisci il codice di 10 caratteri
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Fine

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Salva i codici di autenticazione di backup
flow-setup-2fa-backup-code-dl-save-these-codes = Conservali in un posto facile da ricordare. Se non hai accesso alla tua app di autenticazione, dovrai inserirne uno per accedere.
flow-setup-2fa-backup-code-dl-button-continue = Continua

##

flow-setup-2fa-inline-complete-success-banner = Autenticazione in due passaggi attivata
flow-setup-2fa-inline-complete-success-banner-description = Per proteggere tutti i tuoi dispositivi connessi, devi disconnetterti da tutti i dispositivi in cui stai utilizzando questo account, quindi accedere nuovamente utilizzando la nuova autenticazione in due passaggi.
flow-setup-2fa-inline-complete-backup-code = Codici di autenticazione di backup
flow-setup-2fa-inline-complete-backup-phone = Telefono per il recupero dell’account
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } codice rimanente
       *[other] { $count } codici rimanenti
    }
flow-setup-2fa-inline-complete-backup-code-description = Questo è il metodo di recupero più sicuro se non riesci ad accedere con il tuo dispositivo mobile o l’app di autenticazione.
flow-setup-2fa-inline-complete-backup-phone-description = Questo è il metodo di recupero più semplice se non riesci ad accedere con l’app di autenticazione.
flow-setup-2fa-inline-complete-learn-more-link = Come aiuta a proteggere il tuo account
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Continua su { $serviceName }
flow-setup-2fa-prompt-heading = Configura l’autenticazione in due passaggi
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } richiede la configurazione dell’autenticazione in due passaggi per mantenere il tuo account al sicuro.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Accesso con passkey effettuato correttamente
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } richiede l’autenticazione in due passaggi anche per il tuo { -product-mozilla-account }. Una volta configurata, non sarà più necessaria quando accedi con una passkey.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Per procedere puoi utilizzare una di <authenticationAppsLink>queste app di autenticazione</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Continua

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Inserisci il codice di verifica
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = È stato inviato un codice a 6 cifre a <span>{ $phoneNumber }</span> tramite SMS. Questo codice scade dopo 5 minuti.
flow-setup-phone-confirm-code-input-label = Inserisci il codice a 6 cifre
flow-setup-phone-confirm-code-button = Conferma
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Codice scaduto?
flow-setup-phone-confirm-code-resend-code-button = Invia di nuovo il codice
flow-setup-phone-confirm-code-resend-code-success = Codice inviato
flow-setup-phone-confirm-code-success-message-v2 = Aggiunto telefono per il recupero dell’account
flow-change-phone-confirm-code-success-message = Modificato telefono per il recupero dell’account
flow-setup-phone-submit-number-heading = Verifica il tuo numero di telefono
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Riceverai un SMS da { -brand-mozilla } con un codice per verificare il tuo numero. Non condividere questo codice con nessuno.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Il telefono per il recupero dell’account è disponibile solo negli Stati Uniti e in Canada. I numeri VoIP e gli alias telefonici non sono consigliati.
flow-setup-phone-submit-number-legal = Fornendo il tuo numero, accetti che venga salvato in modo che possiamo inviarti un messaggio solo per la verifica dell’account. Potrebbero essere applicate tariffe per messaggi e traffico dati.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Invia codice

## HeaderLockup component, the header in account settings

header-menu-open = Chiudi menu
header-menu-closed = Menu di navigazione del sito
header-back-to-top-link =
    .title = Torna su
header-back-to-settings-link =
    .title = Torna alle impostazioni di { -product-mozilla-account }
header-title-2 = { -product-mozilla-account(capitalization: "uppercase") }
header-help = Aiuto

## Linked Accounts section

la-heading = Account collegati
la-description = Hai autorizzato l’accesso ai seguenti account.
la-unlink-button = Scollega
la-unlink-account-button = Scollega
la-set-password-button = Imposta password
la-unlink-heading = Scollega da account di terze parti
la-unlink-content-3 = Sei sicuro di voler scollegare il tuo account? Scollegando il tuo account non verrai disconnesso automaticamente dai servizi attualmente connessi. Per farlo dovrai disconnetterti manualmente dalla sezione Servizi connessi.
la-unlink-content-4 = Prima di scollegare il tuo account, devi impostare una password. Senza una password, non potrai più accedere dopo aver scollegato il tuo account.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Chiudi
modal-cancel-button = Annulla
modal-default-confirm-button = Conferma

## ModalMfaProtected

modal-mfa-protected-title = Inserisci il codice di conferma
modal-mfa-protected-subtitle = Aiutaci a verificare che sia davvero tu a modificare le informazioni del tuo account
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Inserisci il codice che è stato inviato a <email>{ $email }</email> entro { $expirationTime } minuto.
       *[other] Inserisci il codice che è stato inviato a <email>{ $email }</email> entro { $expirationTime } minuti.
    }
modal-mfa-protected-input-label = Inserisci il codice a 6 cifre
modal-mfa-protected-cancel-button = Annulla
modal-mfa-protected-confirm-button = Conferma
modal-mfa-protected-code-expired = Codice scaduto?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Invia email con nuovo codice.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = L’orologio del dispositivo non è sincronizzato. Correggi la data e l’ora del dispositivo, quindi riprova.

## Modal Verify Session

mvs-verify-your-email-2 = Conferma il tuo indirizzo email
mvs-enter-verification-code-2 = Inserisci il codice di conferma
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Inserisci entro 5 minuti il codice di conferma che è stato inviato a <email>{ $email }</email>.
msv-cancel-button = Annulla
msv-submit-button-2 = Conferma

## Settings Nav

nav-settings = Impostazioni
nav-profile = Profilo
nav-security = Sicurezza
nav-connected-services = Servizi connessi
nav-data-collection = Raccolta e utilizzo dati
nav-paid-subs = Abbonamenti a pagamento
nav-email-prefs = Preferenze email

## Page2faChange

page-2fa-change-title = Modifica l’autenticazione in due passaggi
page-2fa-change-success = L’autenticazione in due passaggi è stata aggiornata
page-2fa-change-success-additional-message = Per proteggere tutti i tuoi dispositivi connessi, devi disconnetterti da tutti i dispositivi in cui stai utilizzando questo account, quindi accedere nuovamente utilizzando la nuova autenticazione in due passaggi.
page-2fa-change-totpinfo-error = Si è verificato un errore durante la sostituzione dell’app per l’autenticazione in due passaggi. Riprova più tardi.
page-2fa-change-qr-instruction = <strong>Passaggio 1:</strong> scansiona questo codice QR utilizzando un’app di autenticazione, come Duo o Google Authenticator. Questa operazione crea una nuova connessione; tutte le connessioni esistenti smetteranno di funzionare.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Codici di autenticazione di backup
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Si è verificato un problema durante la sostituzione dei codici di autenticazione di backup
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Si è verificato un problema durante la generazione dei codici di autenticazione di backup
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Codici di autenticazione di backup aggiornati
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Codici di autenticazione di backup generati
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Conservali in un posto facile da ricordare. I codici precedenti verranno sostituiti al termine del passaggio successivo.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Conferma di aver salvato i codici inserendone uno. I precedenti codici di autenticazione di backup verranno disattivati al termine di questo passaggio.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Codice di autenticazione di backup errato

## Page2faSetup

page-2fa-setup-title = Autenticazione in due passaggi
page-2fa-setup-totpinfo-error = Si è verificato un errore durante la configurazione dell’autenticazione in due passaggi. Riprova più tardi.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Il codice non è corretto. Riprova.
page-2fa-setup-success = L’autenticazione in due passaggi è stata attivata
page-2fa-setup-success-additional-message = Per proteggere tutti i tuoi dispositivi connessi, devi disconnetterti da tutti i dispositivi in cui stai utilizzando questo account, quindi accedere nuovamente utilizzando l’autenticazione in due passaggi.

## Avatar change page

avatar-page-title =
    .title = Immagine del profilo
avatar-page-add-photo = Aggiungi foto
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Scatta foto
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Rimuovi foto
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Scatta di nuovo la foto
avatar-page-cancel-button = Annulla
avatar-page-save-button = Salva
avatar-page-saving-button = Salvataggio in corso…
avatar-page-zoom-out-button =
    .title = Riduci zoom
avatar-page-zoom-in-button =
    .title = Aumenta zoom
avatar-page-rotate-button =
    .title = Ruota
avatar-page-camera-error = Impossibile inizializzare la fotocamera
avatar-page-new-avatar =
    .alt = nuova immagine del profilo
avatar-page-file-upload-error-3 = Si è verificato un problema durante il caricamento dell’immagine del profilo
avatar-page-delete-error-3 = Si è verificato un problema durante l’eliminazione dell’immagine del profilo
avatar-page-image-too-large-error-2 = Il file dell’immagine è troppo grande e non può essere caricato

## Password change page

pw-change-header =
    .title = Modifica password
pw-8-chars = Almeno 8 caratteri
pw-not-email = Non uguale al tuo indirizzo email
pw-change-must-match = La nuova password corrisponde alla conferma
pw-commonly-used = Non una password di uso comune
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Rimani al sicuro: non riutilizzare la stessa password in servizi diversi. Scopri altri suggerimenti per <linkExternal>generare password complesse</linkExternal>.
pw-change-cancel-button = Annulla
pw-change-save-button = Salva
pw-change-forgot-password-link = Password dimenticata?
pw-change-current-password =
    .label = Inserisci la password attuale
pw-change-new-password =
    .label = Inserisci una nuova password
pw-change-confirm-password =
    .label = Conferma la nuova password
pw-change-success-alert-2 = Password aggiornata

## Password create page

pw-create-header =
    .title = Crea password
pw-create-success-alert-2 = Password impostata
pw-create-error-2 = Spiacenti, si è verificato un problema durante l’impostazione della password

## Delete account page

delete-account-header =
    .title = Elimina account
delete-account-step-1-2 = Passaggio 1 di 2
delete-account-step-2-2 = Passaggio 2 di 2
delete-account-confirm-title-4 = Potresti aver connesso il tuo { -product-mozilla-account } a uno o più dei seguenti prodotti o servizi { -brand-mozilla } che ti garantiscono un’esperienza sul Web sicura e produttiva:
delete-account-product-mozilla-account = { -product-mozilla-account(capitalization: "uppercase") }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Sincronizzazione dei dati di { -brand-firefox }
delete-account-product-firefox-addons = Componenti aggiuntivi di { -brand-firefox }
delete-account-acknowledge = Eliminando il tuo account riconosci che:
delete-account-chk-box-1-v4 =
    .label = Eventuali abbonamenti a pagamento saranno annullati
delete-account-chk-box-2 =
    .label = Potresti perdere alcuni dati e funzionalità che fanno parte dei prodotti { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Anche riattivando l’account con l’indirizzo email corrente, potrebbe non essere possibile ripristinare i dati salvati
delete-account-chk-box-4 =
    .label = Tutte le estensioni e i temi da te pubblicati su addons.mozilla.org verranno eliminati
delete-account-continue-button = Continua
delete-account-delete-button-passwordless = Elimina account
delete-account-password-input =
    .label = Inserisci la password
delete-account-cancel-button = Annulla
delete-account-delete-button-2 = Elimina

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Elimina i dati sincronizzati
delete-sync-data-back-button-title = Torna alle impostazioni
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = I dati sincronizzati sono stati eliminati dai server di { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = I dati sincronizzati sono stati eliminati dai server di { -brand-mozilla }. Verranno sincronizzati nuovamente sui dispositivi in cui hai ancora effettuato l’accesso.
delete-sync-data-error = Non è stato possibile eliminare i dati sincronizzati dai server di { -brand-mozilla }. Riprova più tardi.
delete-sync-data-sign-out-error = I tuoi dati sincronizzati sono stati eliminati dai server di { -brand-mozilla }. Non è stato possibile disconnettere alcuni dispositivi. Riprova più tardi.

## Display name page

display-name-page-title =
    .title = Nome visualizzato
display-name-input =
    .label = Inserisci il nome visualizzato
submit-display-name = Salva
cancel-display-name = Annulla
display-name-update-error-2 = Si è verificato un problema durante l’aggiornamento del nome visualizzato
display-name-success-alert-2 = Il nome visualizzato è stato aggiornato

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Creazione passkey…
page-passkey-add-follow-prompts = Segui le istruzioni sul dispositivo.
page-passkey-add-cancel = Annulla

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Passkey creata
page-passkey-add-error-system-v2 = Si è verificato un problema durante la creazione della passkey. Riprova più tardi.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Attività recente dell’account
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Mostra dettagli
recent-activity-account-create-v2 = Account creato
recent-activity-account-disable-v2 = Account disattivato
recent-activity-account-enable-v2 = Account attivato
recent-activity-account-login-v2 = Accesso all’account iniziato
recent-activity-account-reset-v2 = Reimpostazione password iniziata
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Notifiche per mancato recapito delle email cancellate
recent-activity-account-login-failure = Tentativo di accesso all’account non riuscito
recent-activity-account-two-factor-added = Autenticazione in due passaggi attivata
recent-activity-account-two-factor-requested = Autenticazione in due passaggi richiesta
recent-activity-account-two-factor-failure = Autenticazione in due passaggi non riuscita
recent-activity-account-two-factor-success = Autenticazione in due passaggi completata correttamente
recent-activity-account-two-factor-removed = Autenticazione in due passaggi disattivata
recent-activity-account-password-reset-requested = Richiesta la reimpostazione della password per l’account
recent-activity-account-password-reset-success = Reimpostazione password dell’account completata correttamente
recent-activity-account-recovery-key-added = Chiave di recupero dell’account attivata
recent-activity-account-recovery-key-verification-failure = Verifica della chiave di recupero dell’account non riuscita
recent-activity-account-recovery-key-verification-success = Verifica della chiave di recupero dell’account completata correttamente
recent-activity-account-recovery-key-removed = Eliminata chiave di recupero dell’account
recent-activity-account-password-added = Nuova password aggiunta
recent-activity-account-password-changed = Password modificata
recent-activity-account-secondary-email-added = Indirizzo email secondario aggiunto
recent-activity-account-secondary-email-removed = Indirizzo email secondario rimosso
recent-activity-account-emails-swapped = Indirizzo email principale e secondario scambiati
recent-activity-session-destroy = Disconnesso dalla sessione
recent-activity-account-recovery-phone-send-code = Il codice è stato inviato al telefono per il recupero dell’account
recent-activity-account-recovery-phone-setup-complete = Configurazione del telefono per il recupero dell’account completata
recent-activity-account-recovery-phone-signin-complete = Completato accesso con telefono per il recupero dell’account
recent-activity-account-recovery-phone-signin-failed = Accesso con telefono per il recupero dell’account non riuscito
recent-activity-account-recovery-phone-removed = Il telefono per il recupero dell’account è stato rimosso
recent-activity-account-recovery-codes-replaced = Sostituiti codici di recupero
recent-activity-account-recovery-codes-created = Creati codici di recupero
recent-activity-account-recovery-codes-signin-complete = L’accesso è stato completato con i codici di recupero
recent-activity-password-reset-otp-sent = Inviato codice di conferma per reimpostare la password
recent-activity-password-reset-otp-verified = Verificato codice di conferma per reimpostare la password
recent-activity-must-reset-password = È richiesta la reimpostazione della password
recent-activity-account-recovery-phone-replace-complete = Sostituito telefono per il recupero dell’account
recent-activity-account-recovery-phone-replace-failure = Sostituzione del telefono per il recupero dell’account non riuscita
recent-activity-account-two-factor-replace-success = Sostituita autenticazione in due passaggi
recent-activity-account-two-factor-replace-failure = Sostituzione dell’autenticazione in due passaggi non riuscita
recent-activity-account-recovery-phone-setup-failed = Configurazione del telefono per il recupero dell’account non riuscita
recent-activity-account-recovery-phone-reset-password-complete = Reimpostazione della password con telefono per il recupero dell’account completata
recent-activity-account-recovery-phone-reset-password-failed = Reimpostazione password con telefono per il recupero dell’account non riuscita
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Richiesta autorizzazione per modificare l’account
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Autorizzata modifica dell’account
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorizzazione alla modifica dell’account non riuscita
recent-activity-account-passkey-registration-success = Aggiunta passkey
recent-activity-account-passkey-registration-failure = Registrazione passkey non riuscita
recent-activity-account-passkey-removed = Rimossa passkey
recent-activity-account-passkey-authentication-success = Accesso con passkey completato
recent-activity-account-passkey-authentication-failure = Accesso con passkey non riuscito
recent-activity-account-passwordless-login-otp-sent = Inviato codice di accesso senza password
recent-activity-account-passwordless-login-otp-failed = Codice di accesso senza password non riuscito
recent-activity-account-passwordless-login-otp-verified = Codice di accesso senza password verificato
recent-activity-account-passwordless-registration-complete = Completata registrazione dell’account senza password
recent-activity-account-recovery-codes-set = Impostati codici di recupero
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Passkey attivata per la sincronizzazione
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Configurazione della sincronizzazione con passkey non riuscita
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Accesso della passkey ai dati sincronizzati revocato
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Impossibile rimuovere l’accesso alla sincronizzazione con passkey
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Accesso alla sincronizzazione tramite passkey revocato dopo la reimpostazione della password
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Altre attività dell’account

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Chiave di recupero dell’account
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Torna alle impostazioni

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Rimuovi telefono per il recupero dell’account
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Questo rimuoverà <strong>{ $formattedFullPhoneNumber }</strong> come telefono per il recupero dell’account.
settings-recovery-phone-remove-recommend = Ti consigliamo di mantenere questo metodo perché è più semplice rispetto al salvataggio dei codici di autenticazione di backup.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Se lo elimini, assicurati di avere ancora i codici di autenticazione di backup salvati. <linkExternal>Confronta i metodi di recupero</linkExternal>
settings-recovery-phone-remove-button = Rimuovi numero di telefono
settings-recovery-phone-remove-cancel = Annulla
settings-recovery-phone-remove-success = Il telefono per il recupero dell’account è stato rimosso

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Aggiungi telefono per il recupero dell’account
page-change-recovery-phone = Cambia il telefono per il recupero dell’account
page-setup-recovery-phone-back-button-title = Torna alle impostazioni
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Cambia numero di telefono

## Add secondary email page

add-secondary-email-step-1 = Passaggio 1 di 2
add-secondary-email-error-2 = Si è verificato un problema durante la creazione di questa email
add-secondary-email-page-title =
    .title = Email secondaria
add-secondary-email-enter-address =
    .label = Inserisci il tuo indirizzo email
add-secondary-email-cancel-button = Annulla
add-secondary-email-save-button = Salva
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Non è possibile utilizzare alias di posta elettronica come indirizzo email secondario

## Verify secondary email page

add-secondary-email-step-2 = Passaggio 2 di 2
verify-secondary-email-page-title =
    .title = Email secondaria
verify-secondary-email-verification-code-2 =
    .label = Inserisci il codice di conferma
verify-secondary-email-cancel-button = Annulla
verify-secondary-email-verify-button-2 = Conferma
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Inserisci entro 5 minuti il codice di conferma che è stato inviato a <strong>{ $email }</strong>.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = Indirizzo { $email } aggiunto correttamente
verify-secondary-email-resend-code-button = Invia nuovamente il codice di conferma

##

# Link to delete account on main Settings page
delete-account-link = Elimina account
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Accesso effettuato correttamente. Il tuo { -product-mozilla-account } e i tuoi dati rimarranno attivi.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Scopri dove sono esposte le tue informazioni personali e riprendine il controllo
# Links out to the Monitor site
product-promo-monitor-cta = Ottieni una scansione gratuita
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Scopri un grado superiore di protezione e navigazione anonima.
# Links out to the VPN site
product-promo-vpn-cta = Ottieni { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profilo
profile-picture =
    .header = Immagine
profile-display-name =
    .header = Nome visualizzato
profile-primary-email =
    .header = Email principale

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Passaggio { $currentStep } di { $numberOfSteps }.

## Security section of Setting

security-heading = Sicurezza
security-password =
    .header = Password
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Data di creazione: { $date }
security-not-set = Non impostata
security-action-create = Crea
security-set-password = Imposta una password per sincronizzare e utilizzare specifiche funzioni di sicurezza dell’account.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Visualizza l’attività recente dell’account
signout-sync-header = Sessione scaduta
signout-sync-session-expired = Si è verificato un errore. Disconnettiti dal menu del browser e riprova.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sessione scaduta

## SubRow component

tfa-row-backup-codes-title = Codici di autenticazione di backup
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Nessun codice disponibile
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } codice rimanente
       *[other] { $numCodesAvailable } codici rimanenti
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Crea nuovi codici
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Aggiungi
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Questo è il metodo di recupero più sicuro se non puoi utilizzare il tuo dispositivo mobile o l’app di autenticazione.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefono per il recupero dell’account
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nessun numero di telefono configurato
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Modifica
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Aggiungi
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Rimuovi
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Rimuovi telefono per il recupero dell’account
tfa-row-backup-phone-delete-restriction-v2 = Se desideri rimuovere il telefono per il recupero dell’account, aggiungi i codici di autenticazione di backup o disattiva l’autenticazione in due passaggi per evitare di rimanere bloccato fuori dal tuo account.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Questo è il metodo di recupero più semplice se non puoi utilizzare l’app di autenticazione.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Ulteriori informazioni sul rischio legato allo scambio di SIM (SIM swap)
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Creata: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Ultimo utilizzo: { $lastUsedDate }
passkey-sub-row-delete-title = Elimina passkey
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Elimina { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Rimuovi
passkey-delete-modal-heading = Eliminare la passkey?
passkey-delete-modal-content-v3 = Questa passkey verrà eliminata dal tuo account. Dovrai accedere utilizzando una password, un’altra passkey o un account collegato.
passkey-delete-modal-cancel-button = Annulla
passkey-delete-modal-confirm-button = Elimina passkey
passkey-delete-success = Passkey eliminata
passkey-delete-error = Si è verificato un problema durante l’eliminazione della passkey. Riprova tra qualche minuto.
passkey-sub-row-rename-title = Rinomina passkey
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Rinomina { $nickname }
passkey-rename-modal-heading = Rinomina passkey
passkey-rename-modal-description = Inserisci un nuovo nome per questa passkey.
passkey-rename-input-label = Nome passkey
passkey-rename-save-button = Salva
passkey-rename-cancel-button = Annulla
passkey-rename-error-empty = Inserisci un nome per questa passkey
passkey-rename-error-too-long = Il nome deve contenere meno di 256 caratteri.
passkey-rename-error-invalid = Sono consentiti solo lettere, numeri, segni di punteggiatura e simboli.
passkey-rename-error-duplicate = Esiste già una passkey con questo nome
passkey-rename-success = Passkey rinominata
passkey-rename-error = Si è verificato un errore durante la modifica del nome della passkey. Riprova tra qualche minuto.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Disattiva
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Attiva
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Invio in corso…
switch-is-on = attivo
switch-is-off = inattivo

## Sub-section row Defaults

row-defaults-action-add = Aggiungi
row-defaults-action-change = Modifica
row-defaults-action-disable = Disattiva
row-defaults-status = Nessuno

## UnitRowPasskey

passkey-row-header = Passkey
passkey-row-enabled = Attiva
passkey-row-not-set = Non impostata
passkey-row-action-create = Crea
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Crea passkey
passkey-row-description = Rendi l’accesso più facile e sicuro utilizzando il tuo telefono o un altro dispositivo supportato per accedere al tuo account.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Ulteriori informazioni
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner = Hai utilizzato tutte le { $count } passkey. Elimina una passkey per crearne una nuova.
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Hai raggiunto il numero massimo di passkey.

## Account recovery key sub-section on main Settings page

rk-header-1 = Chiave di recupero dell’account
rk-enabled = Attiva
rk-not-set = Non impostata
rk-action-create = Crea
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Modifica
rk-action-remove = Rimuovi
rk-key-removed-2 = Eliminata chiave di recupero dell’account
rk-cannot-remove-key = Non è possibile rimuovere la chiave di recupero dell’account.
rk-refresh-key-1 = Aggiorna la chiave di recupero dell’account
rk-content-explain = Ripristina i dati in caso di password dimenticata.
rk-cannot-verify-session-4 = Si è verificato un problema durante la conferma della sessione
rk-remove-modal-heading-1 = Rimuovere la chiave di recupero dell’account?
rk-remove-modal-content-1 = Se decidi di reimpostare la password, non potrai utilizzare la chiave di recupero dell’account per accedere ai tuoi dati. Questa azione è irreversibile.
rk-remove-error-2 = Non è possibile rimuovere la chiave di recupero dell’account.
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Elimina la chiave di recupero dell’account

## Secondary email sub-section on main Settings page

se-heading = Email secondaria
    .header = Email secondaria
se-cannot-refresh-email = Si è verificato un problema durante l’aggiornamento dell’email.
se-cannot-resend-code-3 = Si è verificato un problema durante il nuovo invio del codice di conferma
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } è ora la tua email principale
se-set-primary-error-2 = Si è verificato un problema durante la modifica dell’email principale
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = Indirizzo { $email } eliminato correttamente
se-delete-email-error-2 = Si è verificato un problema durante l’eliminazione dell’email
se-verify-session-3 = È necessario confermare la sessione in corso per effettuare questa operazione
se-verify-session-error-3 = Si è verificato un problema durante la conferma della sessione
# Button to remove the secondary email
se-remove-email =
    .title = Rimuovi l’email
# Button to refresh secondary email status
se-refresh-email =
    .title = Aggiorna l’email
se-unverified-2 = non confermato
se-resend-code-2 = Da confermare. <button>Invia di nuovo il codice di conferma</button> se non lo trovi nella casella di posta in arrivo o nello spam.
# Button to make secondary email the primary
se-make-primary = Rendi principale
se-default-content = Usala per accedere all’account se non riesci a effettuare l’accesso con l’email principale.
se-content-note-1 = Attenzione: non è possibile ripristinare i dati attraverso l’email secondaria. Per questa operazione è necessaria una <a>chiave di recupero dell’account</a>.
# Default value for the secondary email
se-secondary-email-none = Nessuna

## Two Step Auth sub-section on Settings main page

tfa-row-header = Autenticazione in due passaggi
tfa-row-enabled = Attiva
tfa-row-disabled-status = Disattivata
tfa-row-action-add = Aggiungi
tfa-row-action-disable = Disattiva
tfa-row-action-change = Modifica
tfa-row-button-refresh =
    .title = Aggiorna l’autenticazione in due passaggi
tfa-row-cannot-refresh = Si è verificato un problema durante l’aggiornamento dell’autenticazione in due passaggi.
tfa-row-enabled-description = Il tuo account è protetto dall’autenticazione in due passaggi. Quando accedi al tuo { -product-mozilla-account } dovrai inserire un codice monouso dall’app di autenticazione.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Come aiuta a proteggere il tuo account
tfa-row-disabled-description-v2 = Proteggi il tuo account utilizzando un’app di autenticazione di terze parti come secondo passaggio per accedere.
tfa-row-cannot-verify-session-4 = Si è verificato un problema durante la conferma della sessione
tfa-row-disable-modal-heading = Disattivare l’autenticazione in due passaggi?
tfa-row-disable-modal-confirm = Disattiva
tfa-row-disable-modal-explain-1 =
    Questa azione è irreversibile.
    In alternativa, puoi <linkExternal>sostituire i codici di autenticazione di backup</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Autenticazione in due passaggi disattivata
tfa-row-cannot-disable-2 = Impossibile disattivare l’autenticazione in due passaggi.
tfa-row-verify-session-info = È necessario confermare la sessione corrente per impostare l’autenticazione in due passaggi

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Proseguendo, accetti:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>condizioni di utilizzo del servizio</termsLink> e <privacyLink>informativa sulla privacy</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>condizioni di utilizzo del servizio</mozillaAccountsTos> e <mozillaAccountsPrivacy>informativa sulla privacy</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Proseguendo accetti le <mozillaAccountsTos>condizioni di utilizzo del servizio</mozillaAccountsTos> e l’<mozillaAccountsPrivacy>informativa sulla privacy</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Oppure
continue-with-google-button = Continua con { -brand-google }
continue-with-apple-button = Continua con { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Account sconosciuto
auth-error-103 = Password errata
auth-error-105-2 = Codice di conferma non valido
auth-error-110 = Token non valido
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Hai effettuato troppi tentativi. Riprova più tardi.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Hai effettuato troppi tentativi. Riprova { $retryAfter }.
auth-error-125 = La richiesta è stata bloccata per motivi di sicurezza
auth-error-129-2 = Hai inserito un numero di telefono non valido. Controlla e riprova.
auth-error-138-2 = Sessione non confermata
auth-error-139 = L’email secondaria deve essere diversa dall’email principale associata all’account
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Questo indirizzo email è riservato da un altro account. Riprova più tardi o utilizza un altro indirizzo email.
auth-error-155 = Token TOTP non trovato
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Codice di autenticazione di backup non trovato
auth-error-159 = Chiave di recupero dell’account non valida
auth-error-183-2 = Codice di conferma non valido o scaduto
auth-error-202 = Funzionalità non attiva
auth-error-203 = Il sistema non è disponibile, riprova a breve
auth-error-206 = Impossibile creare la password, la password è già stata impostata
auth-error-214 = Il telefono per il recupero dell’account è già presente
auth-error-215 = Il telefono per il recupero dell’account non esiste
auth-error-216 = È stato raggiunto il limite di messaggi di testo
auth-error-218 = Impossibile rimuovere il telefono per il recupero dell’account, codici di autenticazione di backup non presenti.
auth-error-219 = Questo numero di telefono è stato registrato con troppi account. Prova con un numero diverso.
auth-error-224 = Passkey non trovata
auth-error-225 = Passkey già registrata
auth-error-226 = Raggiunto il limite di passkey
auth-error-227 = Autenticazione con passkey non riuscita
auth-error-228 = Registrazione passkey non riuscita
auth-error-233 = Per creare una passkey, configura un blocco schermo, un PIN, l’impronta digitale o il riconoscimento facciale sul tuo dispositivo o sulla chiave di sicurezza. Poi riprova.
auth-error-238 = Verifica passkey non riuscita
auth-error-239 = Ci dispiace, non siamo riusciti a eliminare il tuo account. Riprova oppure contatta l’assistenza se il problema persiste.
auth-error-240 = Questo account è stato disattivato
auth-error-999 = Errore imprevisto
auth-error-1001 = Tentativo di accesso annullato
auth-error-1002 = La sessione è scaduta. Accedi per continuare.
auth-error-1003 = L’archiviazione locale o i cookie sono ancora disattivati
auth-error-1008 = La nuova password deve essere diversa
auth-error-1010 = È necessario inserire una password valida
auth-error-1011 = È necessario inserire un indirizzo email valido
auth-error-1018 = L’email di conferma è stata respinta. C’è un errore di battitura nell’indirizzo email?
auth-error-1020 = C’è un errore di battitura nell’indirizzo email? firefox.com non è un servizio di posta elettronica valido
auth-error-1031 = Per completare la registrazione devi inserire la tua età
auth-error-1032 = Per completare la registrazione devi inserire un’età valida
auth-error-1054 = Codice di autenticazione in due passaggi non valido
auth-error-1056 = Codice di autenticazione di backup non valido
auth-error-1062 = Reindirizzamento non valido
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = C’è un errore di battitura nell’indirizzo email? { $domain } non è un servizio di posta elettronica valido
auth-error-1066 = Non è possibile utilizzare alias di posta elettronica per creare un account.
auth-error-1067 = C’è un errore di battitura nell’indirizzo email?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Numero che termina con { $lastFourPhoneNumber }
oauth-error-1000 = Si è verificato un problema. Chiudi questa scheda e riprova.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = La configurazione della passkey non è riuscita o non è disponibile. Riprova o scegli un altro metodo.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = La configurazione della passkey non è disponibile con questo dispositivo. Potrebbe essere già stato registrato oppure la procedura di configurazione è stata annullata.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = La configurazione della passkey è stata annullata. Riprova.
passkey-registration-canceled-v2 = Il tempo disponibile per la configurazione della passkey è scaduto oppure la procedura è stata annullata.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Ulteriori informazioni
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Il tuo browser o dispositivo non supporta le passkey.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Ulteriori informazioni
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Impossibile completare la configurazione della passkey. Prova con un altro metodo o dispositivo.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Ulteriori informazioni
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Non è possibile impostare passkey in questa pagina. Utilizza il sito sicuro e riprova.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Questa passkey è già registrata. Utilizzala per accedere o aggiungi un’altra passkey.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Impossibile accedere al dispositivo di autenticazione. Riprova o scegli un altro metodo.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = La configurazione della passkey non è disponibile con questo dispositivo. Prova con un altro metodo o dispositivo.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Configurazione passkey non riuscita. Riprova o scegli un altro metodo.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Impossibile accedere con una passkey
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Riprova o utilizza un’altra opzione di accesso.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Come utilizzare le passkey
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Accesso con passkey non riuscito o non disponibile. Riprova o scegli un altro metodo.
# User already registered a device
passkey-authentication-error-not-allowed-existing = La configurazione della passkey non è possibile con questo dispositivo. Prova di nuovo oppure seleziona un metodo alternativo.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Richiesta passkey scaduta. Riprova.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Tempo esaurito per l’accesso con passkey. Riprova.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Il tuo browser o dispositivo non supporta le passkey.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Non è possibile utilizzare passkey in questa pagina. Verifica di essere sul sito sicuro corretto e riprova.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Si è verificato un errore con la passkey. Riprova o utilizza un altro metodo di accesso.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Impossibile accedere al dispositivo di autenticazione. Riprova o utilizza un altro metodo di accesso.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Si è verificato un errore. Riprova o scegli un altro metodo di accesso.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Passkey non riconosciuta. Utilizza un altro metodo di accesso.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Hai eseguito l’accesso a { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Indirizzo email confermato
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Accesso confermato
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Accedi a questo { -brand-firefox } per completare la configurazione
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Accedi
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Vuoi aggiungere altri dispositivi? Per completare la configurazione accedi a { -brand-firefox } su un altro dispositivo
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Accedi a { -brand-firefox } su un altro dispositivo per completare la configurazione
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Vuoi avere a disposizione schede, segnalibri e password su un altro dispositivo?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Connetti un altro dispositivo
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Non adesso
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Per completare la configurazione accedi a { -brand-firefox } per Android
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Per completare la configurazione accedi a { -brand-firefox } per iOS
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Connetti un altro dispositivo

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = È necessario attivare archiviazione locale e cookie
cookies-disabled-enable-prompt-2 = Attiva i cookie e l’archiviazione locale nel browser per accedere all’{ -product-mozilla-account }. In questo modo verranno attivate funzioni come la memorizzazione dell’utente tra una sessione e l’altra.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Riprova
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Ulteriori informazioni
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookie e archiviazione locale obbligatori

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Accedi o crea un account
index-header = Inserisci la tua email
index-sync-header = Continua sul tuo { -product-mozilla-account }
index-sync-subheader = Sincronizza password, schede e segnalibri ovunque utilizzi { -brand-firefox }.
index-relay-header = Crea un alias di posta elettronica
index-relay-subheader = Fornisci l’indirizzo email a cui desideri inoltrare le email dal tuo alias di posta elettronica.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Continua su { $serviceName }
index-subheader-default = Continua con le impostazioni dell’account
index-cta = Registrati o accedi
index-account-info = Un { -product-mozilla-account } consente inoltre di accedere ad altri prodotti { -brand-mozilla } per la protezione della privacy.
index-email-input =
    .label = Inserisci la tua email
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = L’account è stato correttamente eliminato
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = I dati sincronizzati sono stati eliminati dai server di { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = I dati sincronizzati sono stati eliminati dai server di { -brand-mozilla }. Verranno sincronizzati nuovamente sui dispositivi in cui hai ancora effettuato l’accesso.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = L’email di conferma è stata respinta. C’è un errore di battitura nell’indirizzo email?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Accedere senza password la prossima volta?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Accesso effettuato e sincronizzazione attiva
inline-passwordless-sync-setup-heading = Accedere senza password la prossima volta?
inline-passwordless-sync-setup-description = Utilizza questa passkey per accedere più velocemente.
inline-passwordless-sync-setup-enable-button = Attiva passkey
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Attivazione…
inline-passwordless-sync-setup-not-now-button = Non adesso
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Questa passkey è attiva per accedere e utilizzare la sincronizzazione
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = La conferma della passkey non è stata completata
inline-passwordless-sync-setup-error-cancelled-description = Conferma con la tua passkey per non dover inserire la password la prossima volta.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Non è stato possibile attivare questa passkey per l’accesso con sincronizzazione. La prossima volta dovrai inserire la password.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Oops! Impossibile creare la chiave di recupero dell’account. Riprova più tardi.
inline-recovery-key-setup-recovery-created = La chiave di recupero dell’account è stata generata
inline-recovery-key-setup-download-header = Proteggi il tuo account
inline-recovery-key-setup-download-subheader = Scaricala e salvala adesso
inline-recovery-key-setup-download-info = Conserva questa chiave in un posto facile da ricordare: non potrai tornare a questa pagina più tardi.
inline-recovery-key-setup-hint-header = Raccomandazione di sicurezza
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Crea chiave di recupero dell’account
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Scarica chiave di recupero dell’account
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Aggiungi suggerimento per chiave di recupero
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Scegli metodo di recupero
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Salva codici di backup
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Conferma codice di backup
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Aggiungi telefono di recupero
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Conferma telefono di recupero
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Autenticazione in due passaggi attiva

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Annulla configurazione
inline-totp-setup-continue-button = Continua
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Aggiungi un livello di sicurezza al tuo account richiedendo i codici di autenticazione da una di <authenticationAppsLink>queste app di autenticazione</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Attiva l’autenticazione in due passaggi <span>per continuare con le impostazioni dell’account</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Attiva l’autenticazione in due passaggi <span>per continuare su { $serviceName }</span>
inline-totp-setup-ready-button = Pronto
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scansiona il codice di autenticazione <span>per continuare su { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Inserisci il codice manualmente <span>per continuare su { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scansiona il codice di autenticazione <span>per continuare con le impostazioni dell’account</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Inserisci il codice manualmente <span>per continuare con le impostazioni dell’account</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Digita questa chiave segreta nell’app di autenticazione. <toggleToQRButton>Oppure preferisci fare la scansione del codice QR?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scansiona il codice QR nell’app di autenticazione e inserisci il codice fornito. <toggleToManualModeButton>Non è possibile eseguire la scansione del codice?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Una volta completato, inizierà a generare codici di autenticazione da inserire.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Codice di autenticazione
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Codice di autenticazione obbligatorio
tfa-qr-code-alt = Utilizza il codice { $code } per impostare l’autenticazione in due passaggi nelle applicazioni supportate.
inline-totp-setup-page-title = Autenticazione in due passaggi
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Configura autenticazione in due passaggi
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Connetti app di autenticazione

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Pagina non trovata
page-not-found-description = La pagina richiesta non è stata trovata. Abbiamo ricevuto una segnalazione e correggeremo eventuali link non funzionanti.
page-not-found-home-button = Pagina iniziale
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Pagina non trovata

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Hai appena effettuato l’accesso a { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Sì, approva il dispositivo
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Se questa operazione non è stata eseguita da te, <a>cambia la password</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Autorizza accesso a { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Dispositivo connesso
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Ora stai sincronizzando con: { $deviceFamily } su { $deviceOS }
pair-auth-complete-sync-benefits-text = Ora puoi accedere alle schede aperte, alle password e ai segnalibri su tutti i tuoi dispositivi.
pair-auth-complete-see-tabs-button = Visualizza schede da altri dispositivi sincronizzati
pair-auth-complete-manage-devices-link = Gestisci dispositivi

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Sei pronto per inviare le tue schede
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } per { $deviceOS } è connesso.
pair-auth-complete-send-tab-benefits = Puoi inviare immediatamente schede aperte, password e segnalibri da un dispositivo all’altro.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Dispositivo connesso
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Pronto per invio di schede

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Inserisci il codice di autenticazione <span>per continuare con le impostazioni dell’account</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Inserisci il codice di autenticazione <span>per continuare su { $serviceName }</span>
auth-totp-instruction = Apri l’app di autenticazione e inserisci il codice di autenticazione ottenuto.
auth-totp-input-label = Inserisci il codice a 6 cifre
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Conferma
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Codice di autenticazione obbligatorio
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Associa con autenticazione in due passaggi

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = È ora richiesta l’approvazione <span>dall’altro dispositivo</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Approva sull’altro dispositivo

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Associazione dispositivo non riuscita
pair-failure-message-v2 = Impossibile completare la configurazione. Accedi con il tuo indirizzo email.
pair-failure-try-again-link = Riprova
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Associazione dispositivo non riuscita

## Pair index page

pair-sync-header = Sincronizza { -brand-firefox } sul tuo telefono o tablet
pair-cad-header-v2 = Connetti un altro dispositivo
pair-already-have-firefox-paragraph = Utilizzi già { -brand-firefox } su un telefono o tablet?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Sincronizza il tuo dispositivo
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Oppure scaricalo
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scansiona per scaricare { -brand-firefox } per dispositivi mobili oppure inviati un <linkExternal>link per il download</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Non adesso
pair-take-your-data-message = Porta con te schede, segnalibri e password ovunque utilizzi { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Inizia
# This is the aria label on the QR code image
pair-qr-code-aria-label = Codice QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Sincronizza la tua esperienza con { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Visualizza le password salvate, le schede, la cronologia di navigazione e altro ancora su tutti i tuoi dispositivi.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Scarica o avvia { -brand-firefox } sul dispositivo su cui vuoi inviare le schede
# Legend for the radio button fieldset
pair-choice-legend = Seleziona un’opzione per continuare:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Ho già { -brand-firefox } per dispositivi mobili
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Avvia subito la sincronizzazione se hai già { -brand-firefox } sul tuo dispositivo mobile.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Non ho { -brand-firefox } per dispositivi mobili
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Scarica { -brand-firefox } sul tuo dispositivo mobile, quindi avvia la sincronizzazione.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Continua
# Success banner shown after signing in
pair-signed-in-successfully = Accesso effettuato correttamente.
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Account creato. Sincronizzazione in corso.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Password creata. Sincronizzazione in corso.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Scarica { -brand-firefox } per dispositivi mobili
# Description for the download screen
pair-download-description = Per sincronizzare { -brand-firefox } sul tuo telefono o tablet, devi prima scaricare { -brand-firefox } per dispositivi mobili. Ecco come:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Passaggio { $stepNumber }</b>: scarica { -brand-firefox } scansionando il codice QR con la fotocamera del tuo dispositivo:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Passaggio { $stepNumber }</b>: seleziona “Continua con la sincronizzazione” per sincronizzare la tua esperienza in { -brand-firefox } sul tuo dispositivo mobile.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Continua con la sincronizzazione
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Connetti un altro dispositivo
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Invia schede a un altro dispositivo
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Scarica { -brand-firefox } per dispositivi mobili

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Dispositivo connesso
pair-success-message-2 = Associazione completata.
pair-success-tab-close-message = Questa scheda verrà chiusa automaticamente da { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Dispositivo connesso

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Conferma associazione <span>per { $email }</span>
pair-supp-allow-confirm-button = Conferma associazione
pair-supp-allow-cancel-link = Annulla
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Conferma associazione

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = È ora richiesta l’approvazione <span>dall’altro dispositivo</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Approva sull’altro dispositivo

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Associa utilizzando un’app
pair-unsupported-message = Hai utilizzato la fotocamera di sistema? Bisogna effettuare l’associazione da un’app { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Oops! Sembra che tu non stia utilizzando { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Passa a { -brand-firefox } e apri questa pagina per connettere un altro dispositivo.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Oops! Sembra che tu non stia utilizzando { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Connessione del dispositivo mobile con l’{ -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Apri { -brand-firefox } sul tuo computer, visita <b>firefox.com/pair</b> e segui le istruzioni visualizzate per connettere il tuo dispositivo mobile.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Ulteriori informazioni
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Oops, si è verificato un errore.
pair-unsupported-desktop-firefox-fallback-message-v2 = Chiudi questa scheda e riprova.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } obbligatorio
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Associa utilizzando un’app
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Collega dispositivo mobile
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Si è verificato un errore

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Approvare l’accesso?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Sì, approva l’accesso
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Non sei stato tu? <changePassword>Cambia la password</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Approva accesso

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Continua sul tuo dispositivo mobile
pair2-authority-continue-on-mobile-description = Segui i passaggi sul tuo telefono o tablet.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Annulla
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Continua sul tuo dispositivo mobile

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Apri { -brand-firefox } per sincronizzare
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Per configurare la sincronizzazione tra più dispositivi, apri { -brand-firefox } su questo dispositivo e visita <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Scarica { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Apri { -brand-firefox } per sincronizzare

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Scansiona per connettere il tuo dispositivo mobile
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scansiona il codice QR con il telefono o il tablet per sincronizzare segnalibri, schede e altri dati di { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Codice QR per connettere il tuo dispositivo mobile
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Altri modi per accedere
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Non ora
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Scansiona per connettere dispositivo mobile

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Il dispositivo è connesso
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = La sincronizzazione è in corso. Potrebbe volerci un po’ di tempo prima che vengano visualizzati i dati sincronizzati. Nel frattempo, puoi continuare a navigare.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Gestisci impostazioni di sincronizzazione
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Dispositivo connesso

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Vuoi ancora connettere un dispositivo?
pair2-authority-timeout-and-cancel-timeout-description = Sembra che il tempo a disposizione sia scaduto. Riprova se vuoi ancora connettere il tuo dispositivo mobile e sincronizzare i dati di { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Annullato
pair2-authority-timeout-and-cancel-canceled-description = Se cambi idea o vuoi connettere un altro dispositivo, riprova.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Riprova
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Sincronizza impostazioni
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Connessione fuori tempo massimo
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Associazione annullata

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Un ultimo passaggio per la sincronizzazione
pair2-supplicant-approve-sign-in-instruction = Approva l’accesso sul tuo computer.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Annulla
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Ultimo passaggio per sincronizzazione

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Connettere questo dispositivo al tuo account?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Connetti
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Annulla
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Connetti questo dispositivo

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Apri { -brand-firefox } su questo dispositivo
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Scarica { -brand-firefox } per sincronizzare segnalibri, cronologia e altro ancora tra i tuoi dispositivi.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Continua in { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Avvio di { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Scarica { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Ho già { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Ulteriori informazioni
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Apri { -brand-firefox } su questo dispositivo

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Completa associazione nell’app

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Per connettere un dispositivo
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Sul computer, apri { -brand-firefox }, vai su <b>firefox.com/pair</b> e segui le istruzioni sullo schermo per connettere questo dispositivo mobile.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Ulteriori informazioni
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Pronto per scansione

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Il dispositivo è connesso
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = La sincronizzazione è in corso. Potrebbe volerci un po’ di tempo prima che vengano visualizzati i dati sincronizzati. Nel frattempo, puoi continuare a navigare.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Dispositivo connesso

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Sembra che il tempo a disposizione sia scaduto
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Per connettere il dispositivo mobile e sincronizzare i dati di { -brand-firefox }, visita <b>firefox.com/pair</b> sul computer.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Annullato
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Per connettere un dispositivo in qualsiasi momento, visita <b>firefox.com/pair</b> sul computer.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Questo dispositivo è già connesso
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Per collegarti al tuo account sul computer, disconnettiti da { -brand-firefox } su questo dispositivo, quindi visita <b>firefox.com/pair</b> dal computer per completare l’accesso.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Connessione fuori tempo massimo
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Associazione annullata
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Dispositivo già connesso

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } vuole accedere a:
permissions-label-email = Indirizzo email
permissions-label-display-name = Nome visualizzato
permissions-label-avatar = Immagine dell’account
permissions-continue-button = Continua
permissions-cancel-button = Annulla
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Permessi di revisione

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Cambia la password
force-password-change-info = Abbiamo rilevato attività sospette sul tuo { -product-mozilla-account }. Per proteggerlo, crea una nuova password. Potrai utilizzare questa password per accedere nuovamente a tutti i servizi associati al tuo { -product-mozilla-account }.
force-password-change-data-info = Cronologia, segnalibri, credenziali di accesso e altri dati personali sincronizzati non andranno persi.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Cambia password

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } confermato
service-welcome-signin-success-banner = Accesso effettuato correttamente.
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Prossimo passo: attiva la VPN
service-welcome-vpn-description = Un altro passo per aumentare la privacy del tuo browser. Vai al pannello aperto e attivala.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Attiva VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Crea una password per sincronizzare
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = La password critta i tuoi dati e deve essere diversa da quella del tuo account { -brand-google } o { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Questa password critta i dati sincronizzati e li mantiene al sicuro.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Crea password per sincronizzare

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Attendi, verrai reindirizzato all’applicazione autorizzata.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Inserisci la chiave di recupero dell’account
account-recovery-confirm-key-instruction = Questa chiave ti permette di recuperare i dati di navigazione crittati, come password e segnalibri, dai server di { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Inserisci la chiave di recupero dell’account di 32 caratteri
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Il tuo suggerimento per l’archiviazione è:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Continua
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Non riesci a trovare la chiave di recupero dell’account?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Ripristina password con chiave di recupero

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Crea una nuova password
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Password impostata
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Si è verificato un problema durante l’impostazione della password
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Utilizza la chiave di recupero dell’account
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = La password è stata reimpostata.
reset-password-complete-banner-message = Non dimenticare di generare una nuova chiave di recupero dell’account dalle impostazioni del tuo { -product-mozilla-account } per evitare problemi di accesso in futuro.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Crea nuova password
confirm-backup-code-reset-password-input-label = Inserisci il codice di 10 caratteri
confirm-backup-code-reset-password-confirm-button = Conferma
confirm-backup-code-reset-password-subheader = Digita il codice di autenticazione di backup
confirm-backup-code-reset-password-instruction = Inserisci uno dei codici monouso salvati durante la configurazione dell’autenticazione in due passaggi.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Sei rimasto bloccato fuori dal tuo account?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Reimposta password con codice di backup

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Controlla la tua email
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Abbiamo inviato un codice di conferma a <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Inserisci il codice di 8 cifre entro 10 minuti
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Continua
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Invia di nuovo il codice
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Utilizza un altro account
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Controlla email per reimpostare la password

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Reimpostazione della password
confirm-totp-reset-password-subheader-v2 = Inserisci il codice di autenticazione in due passaggi
confirm-totp-reset-password-instruction-v2 = Controlla l’<strong>app di autenticazione</strong> per reimpostare la password.
confirm-totp-reset-password-trouble-code = Problemi a inserire il codice?
confirm-totp-reset-password-confirm-button = Conferma
confirm-totp-reset-password-input-label-v2 = Inserisci il codice a 6 cifre
confirm-totp-reset-password-use-different-account = Utilizza un altro account
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Reimposta password con autenticazione in due passaggi

## ResetPassword start page

password-reset-flow-heading = Reimpostazione della password
password-reset-forgot-heading = Password dimenticata?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Prova ad accedere con { -brand-google }, { -brand-apple } o una passkey.</signInLink> Oppure inserisci il tuo indirizzo email e ti invieremo un codice per reimpostare la password.
password-reset-email-input =
    .label = Inserisci la tua email
password-reset-submit-button-2 = Continua
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = La reimpostazione della password potrebbe influire sul recupero dei dati sincronizzati del browser. <learnMoreLink>Ulteriori informazioni</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Reimpostazione password

## ResetPasswordConfirmed

reset-password-complete-header = La password è stata reimpostata
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Continua su { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Reimpostazione password completata

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Reimpostazione della password
password-reset-recovery-method-subheader = Scegli un metodo di recupero
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Verifichiamo che sia davvero tu a utilizzare i metodi di recupero.
password-reset-recovery-method-phone = Telefono per il recupero dell’account
password-reset-recovery-method-code = Codici di autenticazione di backup
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } codice rimanente
       *[other] { $numBackupCodes } codici rimanenti
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Si è verificato un problema durante l’invio del codice al telefono per il recupero dell’account
password-reset-recovery-method-send-code-error-description = Riprova più tardi o utilizza i codici di autenticazione di backup.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Reimposta password con metodo di recupero

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Reimpostazione della password
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Inserisci il codice di recupero
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = È stato inviato un codice a 6 cifre al numero di telefono che termina con <span>{ $lastFourPhoneDigits }</span> tramite SMS. Questo codice scade dopo 5 minuti. Non condividere questo codice con nessuno.
reset-password-recovery-phone-input-label = Inserisci il codice a 6 cifre
reset-password-recovery-phone-code-submit-button = Conferma
reset-password-recovery-phone-resend-code-button = Invia di nuovo il codice
reset-password-recovery-phone-resend-success = Codice inviato
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Sei rimasto bloccato fuori dal tuo account?
reset-password-recovery-phone-send-code-error-heading = Si è verificato un problema durante l’invio del codice
reset-password-recovery-phone-code-verification-error-heading = Si è verificato un problema durante la verifica del codice
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Riprova più tardi.
reset-password-recovery-phone-invalid-code-error-description = Il codice non è valido o è scaduto.
reset-password-recovery-phone-invalid-code-error-link = Vuoi utilizzare i codici di autenticazione di backup?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Reimposta password con telefono di recupero
reset-password-with-recovery-key-verified-page-title = Password reimpostata correttamente
reset-password-complete-new-password-saved = Nuova password salvata.
reset-password-complete-recovery-key-created = È stata creata una nuova chiave di recupero dell’account. Scaricala e salvala subito.
reset-password-complete-recovery-key-download-info = Questa chiave è essenziale per il recupero dei dati se si dimentica la password. <b>Scaricala subito e salvala in modo sicuro, in quanto non potrai più accedere a questa pagina in seguito.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Aggiungi suggerimento per chiave di recupero

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Errore 500
server-error-description = Si è verificato un comportamento anomalo dell’applicazione. Ci è stata inviata la segnalazione del problema e cercheremo di risolverlo quanto prima.
server-error-home-button = Pagina iniziale
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Errore del server

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Errore:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Convalida accesso…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Errore nella conferma
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Il link di conferma è scaduto
signin-link-expired-message-2 = Il link su cui hai fatto clic è scaduto o è già stato utilizzato.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Errore nella conferma accesso
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Conferma accesso

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Inserisci password
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Accedi
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Scegli un metodo di accesso
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Inserisci la password <span>per il tuo { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Avvia la sincronizzazione
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Continua su { $serviceName }
signin-subheader-without-logo-default = Continua con le impostazioni dell’account
signin-button = Accedi
signin-header = Accedi
signin-use-a-different-account-link = Utilizza un altro account
signin-forgot-password-link = Password dimenticata?
signin-password-button-label = Password
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.
signin-code-expired-error = Codice scaduto. Effettua nuovamente l’accesso.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Si è verificato un errore. Effettua nuovamente l’accesso.
signin-account-locked-banner-heading = Reimpostazione della password
signin-account-locked-banner-description = Abbiamo bloccato il tuo account per proteggerlo da attività sospette.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Reimposta la password per accedere

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Nel link su cui hai fatto clic mancano alcuni caratteri, probabilmente è un problema causato dal client di posta elettronica. Riprova assicurandoti di selezionare e copiare con cura il link.
report-signin-header = Vuoi segnalare questo accesso non autorizzato?
report-signin-body = Hai ricevuto un’email relativa a un tentativo di accesso al tuo account. Vuoi segnalare questa attività come sospetta?
report-signin-submit-button = Segnala attività
report-signin-support-link = Perché succede questo?
report-signin-error = Siamo spiacenti, si è verificato un problema durante l’invio della segnalazione.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Segnala accessi non autorizzati
signin-bounced-header = Spiacenti, l’account è stato bloccato.
# $email (string) - The user's email.
signin-bounced-message = L’email di conferma che abbiamo inviato all’indirizzo { $email } è tornata indietro. L’account è stato bloccato per proteggere i dati in { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Se questo è un indirizzo email valido, <linkExternal>contattaci</linkExternal> e ti aiuteremo a sbloccare il tuo account.
signin-bounced-create-new-account = Non controlli più questo indirizzo email? Crea un nuovo account
back = Indietro
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Account bloccato

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Completa l’accesso
signin-passkey-fallback-heading = Inserisci la password per sincronizzare
signin-passkey-fallback-body = Per mantenere i tuoi dati al sicuro, devi inserire la tua password quando utilizzi questa passkey.
signin-passkey-fallback-password-label = Password
signin-passkey-fallback-continue = Continua
signin-passkey-fallback-forgot-password-link = Password dimenticata?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = È richiesta la password per questo dispositivo
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Questo browser o dispositivo non può usare autonomamente la passkey per accedere alla sincronizzazione.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Impossibile sbloccare la sincronizzazione con la passkey
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Si è verificato un errore, quindi questa volta dovrai usare la password.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Ulteriori informazioni
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Inserisci password per sincronizzare

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Inserisci il codice di conferma
signin-passwordless-code-subheading = L’accesso richiede un solo passaggio quando utilizzi questo codice.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Inserisci il codice che è stato inviato a <email>{ $email }</email> entro { $expirationMinutes } minuto.
       *[other] Inserisci il codice che è stato inviato a <email>{ $email }</email> entro { $expirationMinutes } minuti.
    }
signin-passwordless-code-input-label-v2 = Inserisci il codice a 6 cifre
signin-passwordless-code-confirm-button = Conferma
signin-passwordless-code-required-error = Codice di conferma obbligatorio
signin-passwordless-code-expired = Codice scaduto?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Invia un nuovo codice via email tra { $seconds } secondo
       *[other] Invia un nuovo codice via email tra { $seconds } secondi
    }
signin-passwordless-code-resend-link = Invia email con nuovo codice.
signin-passwordless-code-resend-error = Si è verificato un problema. Impossibile inviare un nuovo codice.
signin-passwordless-code-other-account-link = Utilizza un altro account

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = La registrazione richiede un solo passaggio quando utilizzi questo codice.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = L’autenticazione in due passaggi è attiva sul tuo account. Accedi con la tua password.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Accedi con codice email
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registrati con codice email

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Accedi
signin-recovery-method-subheader = Scegli un metodo di recupero
signin-recovery-method-details = Verifichiamo che sia davvero tu a utilizzare i metodi di recupero.
signin-recovery-method-phone = Telefono per il recupero dell’account
signin-recovery-method-code-v2 = Codici di autenticazione di backup
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } codice rimanente
       *[other] { $numBackupCodes } codici rimanenti
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Si è verificato un problema durante l’invio del codice al telefono per il recupero dell’account
signin-recovery-method-send-code-error-description = Riprova più tardi o utilizza i codici di autenticazione di backup.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Accedi con metodo di recupero

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Accedi
signin-recovery-code-sub-heading = Digita il codice di autenticazione di backup
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Inserisci uno dei codici monouso salvati durante la configurazione dell’autenticazione in due passaggi.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Inserisci il codice di 10 caratteri
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Conferma
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Utilizza il telefono per il recupero dell’account
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Sei rimasto bloccato fuori dal tuo account?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Codice di autenticazione di backup obbligatorio
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Si è verificato un problema durante l’invio del codice al telefono per il recupero dell’account
signin-recovery-code-use-phone-failure-description = Riprova più tardi.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Accedi con codice di backup

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Accedi
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Inserisci il codice di recupero
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = È stato inviato un codice a 6 cifre al numero di telefono che termina con <span>{ $lastFourPhoneDigits }</span> tramite SMS. Questo codice scade dopo 5 minuti. Non condividere questo codice con nessuno.
signin-recovery-phone-input-label = Inserisci il codice a 6 cifre
signin-recovery-phone-code-submit-button = Conferma
signin-recovery-phone-resend-code-button = Invia di nuovo il codice
signin-recovery-phone-resend-success = Codice inviato
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Sei rimasto bloccato fuori dal tuo account?
signin-recovery-phone-send-code-error-heading = Si è verificato un problema durante l’invio del codice
signin-recovery-phone-code-verification-error-heading = Si è verificato un problema durante la verifica del codice
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Riprova più tardi.
signin-recovery-phone-invalid-code-error-description = Il codice non è valido o è scaduto.
signin-recovery-phone-invalid-code-error-link = Vuoi utilizzare i codici di autenticazione di backup?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Accesso effettuato correttamente. Se utilizzi nuovamente il tuo telefono per il recupero dell’account, potrebbero essere applicati dei limiti.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Accedi con telefono di recupero

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Grazie per la tua attenzione
signin-reported-message = Il nostro team ha ricevuto la segnalazione. La tua collaborazione ci aiuta a tenere alla larga gli intrusi.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Accesso segnalato

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Inserisci il codice di conferma<span> per il tuo { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Inserisci entro 5 minuti il codice che è stato inviato a <email>{ $email }</email>.
signin-token-code-input-label-v2 = Inserisci il codice a 6 cifre
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Conferma
signin-token-code-code-expired = Codice scaduto?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Invia email con nuovo codice.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Invia un nuovo codice via email tra { $seconds } secondo
       *[other] Invia un nuovo codice via email tra { $seconds } secondi
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Codice di conferma obbligatorio
signin-token-code-resend-error = Si è verificato un problema. Impossibile inviare un nuovo codice.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Conferma laccesso con codice email

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Accedi
signin-totp-code-subheader-v2 = Inserisci il codice di autenticazione in due passaggi
signin-totp-code-instruction-v4 = Controlla l’<strong>app di autenticazione</strong> per confermare l’accesso.
signin-totp-code-input-label-v4 = Inserisci il codice a 6 cifre
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Perché ti viene chiesto di autenticarti?
signin-totp-code-aal-banner-content = Hai configurato l’autenticazione in due passaggi per il tuo account, ma non hai ancora effettuato l’accesso con un codice su questo dispositivo.
signin-totp-code-aal-sign-out = Disconnetti da questo dispositivo
signin-totp-code-aal-sign-out-error = Si è verificato un problema durante la disconnessione
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Conferma
signin-totp-code-other-account-link = Utilizza un altro account
signin-totp-code-recovery-code-link = Problemi a inserire il codice?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Codice di autenticazione obbligatorio
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Accedi con autenticazione in due passaggi

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorizza questo accesso
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Controlla la tua casella di posta: il codice di autorizzazione è stato inviato a { $email }.
signin-unblock-code-input = Digita il codice di autorizzazione
signin-unblock-submit-button = Continua
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Codice di autorizzazione obbligatorio
signin-unblock-code-incorrect-length = Il codice di autorizzazione deve contenere 8 caratteri
signin-unblock-code-incorrect-format-2 = Il codice di autorizzazione può contenere solo lettere e/o numeri
signin-unblock-resend-code-button = Il messaggio non si trova nella posta in arrivo e neppure nello spam? Invia di nuovo il codice
signin-unblock-support-link = Perché succede questo?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Autorizza questo accesso

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Conferma indirizzo email
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Inserisci il codice di conferma <span>per il tuo { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Inserisci entro 5 minuti il codice che è stato inviato a <email>{ $email }</email>.
confirm-signup-code-input-label = Inserisci il codice a 6 cifre
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Conferma
confirm-signup-code-sync-button = Avvia la sincronizzazione
confirm-signup-code-code-expired = Codice scaduto?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Invia email con nuovo codice.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Invia un nuovo codice via email tra { $seconds } secondo
       *[other] Invia un nuovo codice via email tra { $seconds } secondi
    }
confirm-signup-code-success-alert = L’account è stato confermato correttamente
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Codice di conferma obbligatorio
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Dopo aver effettuato l’accesso, { -brand-firefox } tenterà di rimandarti alla pagina per utilizzare l’alias di posta elettronica.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Crea una password
signup-relay-info = È necessaria una password per gestire in modo sicuro i tuoi alias di posta elettronica e accedere agli strumenti di sicurezza di { -brand-mozilla }.
signup-sync-info = Sincronizza password, segnalibri e altro ancora ovunque utilizzi { -brand-firefox }.
signup-sync-info-with-payment = Sincronizza password, metodi di pagamento, segnalibri e altro ancora ovunque utilizzi { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Cambia email
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Crea account

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = La sincronizzazione è attiva
signup-confirmed-sync-success-banner = { -product-mozilla-account } confermato
signup-confirmed-sync-button = Inizia a navigare
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Password, metodi di pagamento, indirizzi, segnalibri, cronologia e altro ancora possono essere sincronizzati ovunque utilizzi { -brand-firefox }.
signup-confirmed-sync-description-v2 = Password, indirizzi, segnalibri, cronologia e altro ancora possono essere sincronizzati ovunque utilizzi { -brand-firefox }.
signup-confirmed-sync-add-device-link = Aggiungi un altro dispositivo
signup-confirmed-sync-manage-sync-button = Gestisci sincronizzazione
signup-confirmed-sync-set-password-success-banner = Password di sincronizzazione creata
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Sincronizzazione attiva

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Aggiornamento di { -brand-firefox } necessario
update-firefox-description = L’{ -product-mozilla-account } utilizza funzionalità che non sono supportate dalla versione di { -brand-firefox } in uso. Per continuare scarica e installa la versione di { -brand-firefox } più recente.
update-firefox-download-button = Scarica l’ultima versione
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Aggiornamento di { -brand-firefox } necessario
