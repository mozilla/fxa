# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Un nove codice ha essite inviate a tu email.
resend-link-success-banner-heading = Un nove ligamine ha essite inviate a tu email.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Adde { $accountsEmail } a tu contactos pro assecurar le livration.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Retro
button-back-title = Retro

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Discargar e continuar
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Desolate, il habeva un problema discargante tu clave de recuperation del conto.

## ButtonPasskeySignin

button-passkey-signin = Accede con clave-contrasigno
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Accedente con securitate…

## Dark mode toggle

dark-mode-toggle-light = Clar
dark-mode-toggle-dark = Obscur
dark-mode-toggle-system = Systema
dark-mode-toggle-label = Activar/Disactivar le thema

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Discargate
datablock-copy =
    .message = Copiate
datablock-print =
    .message = Imprimite

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Codice copiate
       *[other] Codices copiate
    }
datablock-download-success =
    { $count ->
        [one] Codice discargate
       *[other] Codices discargate
    }
datablock-print-success =
    { $count ->
        [one] Codice imprimite
       *[other] Codices imprimite
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Copiate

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
device-info-block-location-country = { $country } (estimate)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Loco incognite
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } sur { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } sur { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Adresse IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Obtene { -brand-firefox } ubicunque tu es
firefox-promo-banner-mobile-description = Synchronisa tu schedas, marcapaginas, e contrasignos a transverso tu apparatos. In addition, omne cosa remane cryptate con securitate.
firefox-promo-banner-mobile-cta = Connecter un apparato
firefox-promo-banner-switch-heading = Veloce a cambiar. Facile a configurar.
firefox-promo-banner-switch-description = Quando tu passa a { -brand-firefox }, tu pote apportar tu marcapaginas, contrasignos, chronologia de exploration e plus assi que tu pote comenciar a navigar sin perder un pulsation.
firefox-promo-banner-switch-cta = Passar a { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Pede de pagina
# Link to the Mozilla accounts help site
footer-help-link = Guida
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Lingua e thema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Lingua
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Thema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Thema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Contrasigno
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Repeter contrasigno
form-password-with-inline-criteria-signup-submit-button = Crear un conto
form-password-with-inline-criteria-reset-new-password =
    .label = Nove contrasigno
form-password-with-inline-criteria-confirm-password =
    .label = Confirmar contrasigno
form-password-with-inline-criteria-reset-submit-button = Crear nove contrasigno
form-password-with-inline-criteria-old-password-label =
    .label = Contrasigno vetere
form-password-with-inline-criteria-change-password-submit-button = Cambiar contrasigno
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Contrasigno
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Repete le contrasigno
form-password-with-inline-criteria-set-password-submit-button = Comencia a synchronisar
form-password-with-inline-criteria-match-error = Le contrasignos non concorda
form-password-with-inline-criteria-sr-too-short-message = Le contrasigno debe continer al minus 8 characteres.
form-password-with-inline-criteria-sr-not-email-message = Le contrasigno non debe continer tu adresse email.
form-password-with-inline-criteria-sr-not-common-message = Le contrasigno debe esser communmente usate.
form-password-with-inline-criteria-sr-requirements-met = Le contrasigno inserite respecta tote le requisitos.
form-password-with-inline-criteria-sr-passwords-match = Le contrasignos inserite concorda.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Campo requirite.

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Insere un codice de { $codeLength } cifras pro continuar
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Insere un codice de { $codeLength } characteres pro continuar
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Clave de recuperation del conto { -brand-firefox }
get-data-trio-title-backup-verification-codes = Codices de authentication de reserva
get-data-trio-download-2 =
    .aria-label = Discargar
    .title = Discargar
get-data-trio-copy-2 =
    .aria-label = Copiar
    .title = Copiar
get-data-trio-print-2 =
    .aria-label = Imprimer
    .title = Imprimer

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Alerta
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Attention
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Advertentia
authenticator-app-aria-label =
    .aria-label = Application authenticator
backup-codes-icon-aria-label-v2 =
    .aria-label = Codice de authentication de reserva activate
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Codice de authentication de reserva disactivate
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS de recuperation activate
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS de recuperation disactivate
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Bandiera canadian
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Marcar
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Successo
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Activate
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Croc a dextra
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Clauder message
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Codice
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Rediger
error-icon-aria-label =
    .aria-label = Error
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Information
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Bandiera de SUA
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Cargante
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Clave-contrasigno
hearts-broken-image-aria-label =
    .aria-label = Un computator e un telephono mobile e un imagine de un corde rupte sur cata uno
hearts-verified-image-aria-label =
    .aria-label = Un computator e un telephono mobile e un tabletta con un corde palpitante sur cata uno
signin-recovery-code-image-description =
    .aria-label = Documento que contine texto occulte.
signin-totp-code-image-label =
    .aria-label = Un apparato con un codice occulte de 6 cifras.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Illustration pro representar un clave de recuperation de conto.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustration pro representar un clave de recuperation de conto.
password-image-aria-label =
    .aria-label = Un illustration pro representar le insertion de un contrasigno.
lightbulb-aria-label =
    .aria-label = Illustration pro representar le creation de un indicio de immagazinage.
email-code-image-aria-label =
    .aria-label = Illustration pro representar un email que contine un codice.
recovery-phone-image-description =
    .aria-label = Apparato mobile que recipe un codice per SMS.
recovery-phone-code-image-description =
    .aria-label = Codice recipite sur un apparato mobile.
backup-recovery-phone-image-aria-label =
    .aria-label = Apparato mobile con capacitates de messages de texto SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Schermo de apparato con codices
sync-clouds-image-aria-label =
    .aria-label = Nubes con un icone de synchronisation
confetti-falling-image-aria-label =
    .aria-label = Confectos cadente animate
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Le fenestra de { -brand-firefox } con un insignia circular monstra un quadrato de controlo verde e “VPN,” monstrante que le VPN es active.
sync-devices-image-aria-label =
    .aria-label = Un fenestra de navigator pro scriptorio e un smartphono, ambe synchronisante se con le mascotte de { -brand-firefox } preter illos
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Logo de { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustration pro representar un modification de contrasigno con successo.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Tu ha accedite a { -brand-firefox }.
inline-recovery-key-setup-create-header = Protege tu conto
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Ha tu un minuta pro proteger tu datos?
inline-recovery-key-setup-info = Crea un clave de recuperation del conto proque tu pote restaurar le datos de navigation synchronisate si tu oblida tu contrasigno.
inline-recovery-key-setup-start-button = Crear clave de recuperation del conto
inline-recovery-key-setup-later-button = Plus tarde

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Celar contrasigno
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Monstrar contrasigno
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Tu contrasigno es actualmente visibile sur le schermo.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Tu contrasigno es actualmente celate.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Tu contrasigno es ora visibile sur le schermo.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Tu contrasigno es ora celate.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Elige le pais
input-phone-number-enter-number = Inserer numero de telephono
input-phone-number-country-united-states = Statos Unite
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Ligamine pro reinitialisar contrasigno damnificate
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Ligamine de confirmation damnificate
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Ligamine damnificate
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Reportar ligamine damnificate
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Il manca characteres in le ligamine sur le qual tu ha cliccate. Pote esser que tu programma de e-mail lo ha corrumpite. Copia minutiosemente le adresse, e tenta de novo.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Recipe un nove ligamine

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Rememorar tu contrasigno?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Ha tu un clave-contrasigno o te memora tu de tu contrasigno?
# link navigates to the sign in page
remember-password-signin-link = Aperir session

## Locale Toggle Component

locale-toggle-select-label = Eliger le lingua
locale-toggle-browser-default = Navigator predefinite
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Mal requesta
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Mal requesta

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Fini le accopulamento in le application
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Clauder iste pagina
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tocca le <b>menu del applicationes</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Accede</b>, pois scande le codice
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Pro saper plus

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Elige un contrasigno complexe que tu non ha usate sur altere sitos.
password-strength-short-instruction = Elige un contrasigno complexe:
password-strength-inline-min-length = Al minus 8 characteres
password-strength-inline-not-email = Non tu adresse email
password-strength-inline-not-common = Non un contrasigno commun
password-strength-inline-confirmed-must-match = Le confirmation concorda con le nove contrasigno
password-strength-inline-passwords-match = Le contrasignos concorda

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Tu telephono. Tu regulas.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Reprende de ubi tu exiva, ubicunque tu va
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Tu schedas e plus, preste sur tu telephono
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Le navigator a que tu te fide, sur tu telephono
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Le { -brand-firefox } mesme.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Tu confidentialitate non deberea stoppar ci
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Mantene plus de tu navigation pro te mesme
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Tu telephono poterea profitar un poco minus ruito
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Prende con te un maniera de navigar plus calme
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Scande pro discargar le app pro apparatos mobile
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Codice QR pro discargar le application { -brand-firefox } mobile. Implacia le camera de tu telephono sur le angulo inferior-dextre de tu schermo pro scander lo.

## Notification Promo Banner component

account-recovery-notification-cta = Crear
account-recovery-notification-header-value = Non perde tu datos si tu oblida tu contrasigno
account-recovery-notification-header-description = Crea un clave de recuperation del conto proque tu pote restaurar le datos de navigation synchronisate si tu oblida tu contrasigno.
recovery-phone-promo-cta = Adder telephono de recuperation
recovery-phone-promo-heading = Adde extra protection a tu conto con un telephono de recuperation
recovery-phone-promo-description = Ora tu pote acceder con un contrasigno monouso via SMS si tu non pote usar tu app de authentication a duo passos.
recovery-phone-promo-info-link = Pro saper plus re le risco de recuperation e mutar SIM
promo-banner-dismiss-button =
    .aria-label = Dimitter le bandiera

## Ready component

ready-complete-set-up-instruction = Completa le configuration inserente tu nove contrasigno in tu altere apparatos { -brand-firefox }.
manage-your-account-button = Gere tu conto
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Tu es preste a usar { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Tu es ora preste a usar le parametros de conto
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Tu conto es preste!
ready-continue = Continuar
sign-in-complete-header = Apertura de session confirmate
sign-up-complete-header = Conto confirmate
primary-email-verified-header = Email primari confirmate
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Accesso confirmate
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Conto confirmate
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Email primari confirmate

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Ubi conservar tu claves:
flow-recovery-key-download-storage-ideas-folder-v2 = Dossier sur apparato secur
flow-recovery-key-download-storage-ideas-cloud = Stockage fidibile in nube
flow-recovery-key-download-storage-ideas-print-v2 = Copia physic imprimite
flow-recovery-key-download-storage-ideas-pwd-manager = Gestor de contrasigno

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Adde un indicio pro adjutar a trovar tu clave
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Iste indicio te adjuta a memorar ubi tu guardava le clave pro recuperar tu conto. Nos pote monstrar te lo durante le reset del contrasigno pro recuperar tu datos.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Insere un indicio (optional)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Finir
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Le indicio debe continer minus que 255 characteres.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Le indicio non pote continer characteres unicode non secur.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Aviso
password-reset-chevron-expanded = Aviso de collapso
password-reset-chevron-collapsed = Aviso de expansion
password-reset-warning-review-sign-in-options = Revider optiones de authentication pro mantener datos de navigator
password-reset-warning-have-key = Ha tu un clave recuperation del conto?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Usa lo pro reinitialisar tu contrasigno e mantener le datos de tu navigator
password-reset-warning-signed-in-device = Ancora connexe sur un altere apparato?
password-reset-warning-signed-in-device-description = Le datos de tu navigator pote esser disponibile. Reinitialisa tu contrasigno, pois accede sur ille apparato pro restaurar e synchronisar tu datos.
password-reset-warning-restore-data-link = Apprende a restaurar datos de navigator ab un apparato connexe
password-reset-warning-new-device = Usa tu un nove apparato, ma non pote tu acceder a los vetere tue?
password-reset-warning-new-device-description = Post que tu reinitialisa tu contrasigno, le datos de navigator cryptate sur servitores { -brand-firefox } non sera disponibile sur iste apparato.

## Alert Bar

alert-bar-close-message = Clauder message

## User's avatar

avatar-your-avatar =
    .alt = Tu avatar
avatar-default-avatar =
    .alt = Avatar predefinite

##

bento-menu-title-3 = Productos { -brand-mozilla }
bento-menu-tagline = Plus de productos { -brand-mozilla } que protege tu confidentialitate
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } Browser pro scriptorio
bento-menu-firefox-mobile = { -brand-firefox } navigator pro mobile
bento-menu-made-by-mozilla = Producite per{ -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Installa { -brand-firefox } sur mobile o tabletta
connect-another-find-fx-mobile-2 = Trovar { -brand-firefox } in { -google-play } e { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Discargar { -brand-firefox } ex { -google-play }
connect-another-app-store-image-3 =
    .alt = Discargar { -brand-firefox } ex { -app-store }

## Connected services section

cs-heading = Servicios connectite
cs-description = Tote le servicios que tu usa e in le quales tu ha aperite session.
cs-cannot-refresh = Desolate, occurreva un problema durante le actualisation del lista de servicios connectite.
cs-cannot-disconnect = Cliente non trovate, impossibile disconnecter
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Session { $service } claudite.
cs-refresh-button =
    .title = Actualisar le servicios connectite
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Connecter un apparato
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Elementos mancante o duplicate?
cs-disconnect-sync-heading = Disconnecter se de Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Tu datos de navigation stara sur <span>{ $device }</span>,
    ma non se synchronisara plus con tu conto.
cs-disconnect-sync-reason-3 = Qual es le ration principal pro disconnecter <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Le apparato es:
cs-disconnect-sync-opt-suspicious = Suspecte
cs-disconnect-sync-opt-lost = Perdite o robate
cs-disconnect-sync-opt-old = Vetule o replaciate
cs-disconnect-sync-opt-duplicate = Duplicate
cs-disconnect-sync-opt-not-say = Prefere non dicer

##

cs-disconnect-advice-confirm = Ok, io comprende
cs-disconnect-lost-advice-heading = Apparato perdite o robate disconnectite
cs-disconnect-lost-advice-content-3 =
    Pois que tu dispositivo ha essite perdite o robate, pro
    mantener tu informationes secur, tu debe cambiar contrasigno de tu { -product-mozilla-account }
    in le parametros de tu conto. Tu debe alsi cercar informationes ex le
    fabricante de tu dispositivo re cancellar tu datos a distantia.
cs-disconnect-suspicious-advice-heading = Apparato suspecte disconnectite
cs-disconnect-suspicious-advice-content-2 = Si le apparato disconnectite es in effecto suspecte, pro mantener tu informationes secur, tu debe cambiar tu contrasigno de { -product-mozilla-account } in tu parametros de conto. Tu deberea etiam cambiar omne altere contrasignos que tu ha salvate in { -brand-firefox } scribente about:logins in le barra de adresse.
cs-sign-out-button = Clauder session

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = VPN integrate de { -brand-firefox }

## Data collection section

dc-heading = Recolta e uso de datos
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Navigator { -brand-firefox }
dc-subheader-content-2 = Permitte a{ -product-mozilla-accounts } de inviar datos technic e de interaction a { -brand-mozilla }.
dc-subheader-ff-content = Pro revider o actualisar le parametros technic e de interaction de datos de tu navigator { -brand-firefox }, aperi parametros de { -brand-firefox } e naviga a Confidentialitate e Securitate.
dc-opt-out-success-2 = Refusate con successo. { -product-mozilla-accounts } non inviara datos technic e de interaction a { -brand-mozilla }.
dc-opt-in-success-2 = Gratias! Compartir iste datos adjuta nos meliorar { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Desolate, problema a cambiar tu preferentias de recolta de datos
dc-learn-more = Pro saper plus

## Synced data row

dc-subheader-synced-data = Datos synchronisate
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Deler datos synchronisate immagazinate sur servitores de { -brand-mozilla }. Isto non delera automaticamente datos sur tu apparatos, ni disactivara le synchronisation. Pro gerer que synchronisationes sur iste apparato, <accountSettingsLink>ir a Conto e synchronisation</accountSettingsLink> in { -brand-firefox } Configuration.
dc-synced-data-delete-button = Deler datos synchronisate
drop-down-menu-title-2 = Menu de { -product-mozilla-account }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = In session como
drop-down-menu-sign-out = Clauder session
drop-down-menu-sign-out-error-2 = Desolate, problema durante tu disconnexion

## Flow Container

flow-container-back = Retro

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Passo 1de 2
delete-sync-data-confirm-pwd-heading = Re-insere tu contrasigno pro securitate
delete-sync-data-confirm-pwd-input-label = Insere tu contrasigno
delete-sync-data-confirm-pwd-submit-button = Continuar

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Passo 2 de 2
delete-sync-data-heading = Deler datos synchronisate?
delete-sync-data-content = Isto dele tu datos synchronisate del servitores de { -brand-mozilla }, non de tu apparatos. Si le synchronisation es active, tu datos se synchronisara retro al servitores de { -brand-mozilla }. Le synchronisation continuara ubicunque tu ha accedite.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (this device)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Apparato incognite
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Clauder connexion pro stoppar le synchronisation de datos
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Clauder session
delete-sync-data-cancel = Cancellar
delete-sync-data-delete = Deler
delete-sync-data-delete-and-sign-out = Deler e clauder connexion

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Re-insere tu contrasigno pro securitate
flow-recovery-key-confirm-pwd-input-label = Insere tu contrasigno
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Crear clave de recuperation del conto
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Crear nove clave de recuperation del conto

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Clave de recuperation del conto create, discarga lo e reserva lo ora
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Iste clave permitte que tu recupera tu datos si tu oblida tu contrasigno. Discarga lo ja e guarda lo in alcun loco que tu va memorar. — tu non potera retornar a iste pagina postea.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Continuar sin discargar

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Clave de recuperation del conto create

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Crea un clave recuperation del conto in caso tu oblida tu contrasigno
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Cambiar le clave de recuperation de tu conto
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Nos crypta datos de navigation, contrasignos, marcapaginas, e plus. Isto es bon pro le confidentialitate, ma tu pote perder tu datos, si tu oblida tu contrasigno.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Ecce perque le creation del un clave recuperation del conto es assi importante, tu pote usar lo pro restaurar tu datos.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Comenciar
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Cancellar

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Connecte te a tu app de authentication
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Passo 1:</strong> Scande iste codice QR con alcun app de authentication, como Duo o Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Codice QR pro le configuration de authentication a duo passos. Scande lo, o selige “Non pote tu scander le codice QR?” pro reciper in vice le installation de un clave secrete.
flow-setup-2fa-cant-scan-qr-button = Non pote tu scander le codice QR?
flow-setup-2fa-manual-key-heading = Inserer codice manualmente
flow-setup-2fa-manual-key-instruction = <strong>Passo 1:</strong> Insere iste codice in tu app de authentication preferite.
flow-setup-2fa-scan-qr-instead-button = Scander in vice codice QR?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Discoperi le apps de authentication
flow-setup-2fa-button = Continuar
flow-setup-2fa-step-2-instruction = <strong>Passo 2:</strong> Insere le codice de tu app de authentication.
flow-setup-2fa-input-label = Insere le codice de 6 digitos
flow-setup-2fa-code-error = Codice invalide o expirate. Controla tu  application authenticator e retenta.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Selige un methodo de recuperation
flow-setup-2fa-backup-choice-description = Isto te permitte de acceder si tu non pote acceder a tu apparato mobile o app de authentication.
flow-setup-2fa-backup-choice-phone-title = Telephono de recuperation
flow-setup-2fa-backup-choice-phone-badge = Plus facile
flow-setup-2fa-backup-choice-phone-info = Recipe un codice de recuperation via message de texto.
flow-setup-2fa-backup-choice-code-title = Codices de authentication de reserva
flow-setup-2fa-backup-choice-code-badge = Plu secur
flow-setup-2fa-backup-choice-code-info = Crea e salva codices de authentication monouso.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Saper plus re risco de excambio de recuperation e de SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Insere codice de authentication de reserva
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Confirma que tu salvava tu codices inserente un. Sin iste codices, tu poterea non poter acceder si tu non ha tu app de authentication.
flow-setup-2fa-backup-code-confirm-code-input = Insere le codice de 10 characteres
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Finir

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Salvar codices de authentication de reserva
flow-setup-2fa-backup-code-dl-save-these-codes = Mantene lo in un posto que tu memorara. Si tu non ha accesso a tu app de authentication tu debera inserer un pro aperir session.
flow-setup-2fa-backup-code-dl-button-continue = Continuar

##

flow-setup-2fa-inline-complete-success-banner = Authentication a duo passos activate
flow-setup-2fa-inline-complete-success-banner-description = Pro proteger tote tu apparatos connexe, tu deberea disconnecter te ubique tu usa iste conto, e pois reconnecter te per tu nove authentication a duo passos.
flow-setup-2fa-inline-complete-backup-code = Codices de authentication de reserva
flow-setup-2fa-inline-complete-backup-phone = Numero de telephono de recuperation
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } codice restante
       *[other] { $count } codices restante
    }
flow-setup-2fa-inline-complete-backup-code-description = Isto es le methodo de recuperation plus secur si tu non pote acceder con tu apparato mobile o le application de authentication.
flow-setup-2fa-inline-complete-backup-phone-description = Isto es le methodo de recuperation plus facile si tu non pote acceder con tu application de authentication.
flow-setup-2fa-inline-complete-learn-more-link = Como isto protege tu conto
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Continuar a { $serviceName }
flow-setup-2fa-prompt-heading = Configurar authentication a duo passos
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } te require le authentication a duo passos pro tener secur tu conto.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Firmate con sucesso con clave-contrasigno
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } alsi require le authentication a duo passos pro tu { -product-mozilla-account }. Post le installation, tu non plus lo debera accedente con un clave-contrasigno.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Tu pote usar qualcunque de <authenticationAppsLink>iste applicationes de authentication</authenticationAppsLink> pro proceder.
flow-setup-2fa-prompt-continue-button = Continuar

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Insere le codice de verification
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Un codice de sex cifras era inviate a <span>{ $phoneNumber }</span> per message de texto. Iste codice expira post 5 minutas.
flow-setup-phone-confirm-code-input-label = Insere le codice de 6 digitos
flow-setup-phone-confirm-code-button = Confirmar
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Codice expirate?
flow-setup-phone-confirm-code-resend-code-button = Reinviar le codice
flow-setup-phone-confirm-code-resend-code-success = Codice inviate
flow-setup-phone-confirm-code-success-message-v2 = Telephono de recuperation addite
flow-change-phone-confirm-code-success-message = Cambiate numero de telephono de recuperation
flow-setup-phone-submit-number-heading = Verifica tu numero de telephono
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Tu recipera un SMS ab { -brand-mozilla } con un codice pro verificar tu numero. Non comparti iste codice con quicunque.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Le numero de telephono de reserva es solo disponibile in le Statos Unite e Canada. Numeros e mascas de telephono VoIP non es recommendate.
flow-setup-phone-submit-number-legal = Forniente tu numero, tu concorda con nos de immagazinar lo assi nos pote inviar te SMS pro solo pro verification del conto. Tarifas de messages e datos pote applicar se.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Inviar codice

## HeaderLockup component, the header in account settings

header-menu-open = Clauder menu
header-menu-closed = Menu de navigation del sito
header-back-to-top-link =
    .title = Retornar al initio
header-back-to-settings-link =
    .title = Retro al parametros de { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Adjuta

## Linked Accounts section

la-heading = Contos ligate
la-description = Tu ha autorisate accesso al sequente contos.
la-unlink-button = Disligar
la-unlink-account-button = Disligar
la-set-password-button = Definir contrasigno
la-unlink-heading = Disligar ab conto de tertie parte
la-unlink-content-3 = Desira tu vermente disligar tu conto? Disligante tu conto non te disconnecte automaticamente de tu servicios connexe. Pro facer lo tu debera manualmente clauder le connexiones ab le section Servicios connexe.
la-unlink-content-4 = Ante disligar tu conto, tu debe predefinir un contrasigno. Sin contrasigno, il non ha maniera pro authenticar te post disligar tu conto.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Clauder
modal-cancel-button = Cancellar
modal-default-confirm-button = Confirmar

## ModalMfaProtected

modal-mfa-protected-title = Insere le codice de confirmation
modal-mfa-protected-subtitle = Adjuta nos a esser secur que es tu a cambiar informationes de tu conto
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Insere in { $expirationTime } minuta le codice inviate a <email>{ $email }</email>.
       *[other] Insere in { $expirationTime } minutas le codice inviate a <email>{ $email }</email>.
    }
modal-mfa-protected-input-label = Insere le codice de 6 digitos
modal-mfa-protected-cancel-button = Cancellar
modal-mfa-protected-confirm-button = Confirmar
modal-mfa-protected-code-expired = Codice expirate?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Inviar per email nove codice.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Corrige data e hora de tu apparato, pois retenta.

## Modal Verify Session

mvs-verify-your-email-2 = Confirma tu email
mvs-enter-verification-code-2 = Insere tu codice de confirmation
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Insere le codice de confirmation que es inviate a <email>{ $email }</email> in 5 minutas.
msv-cancel-button = Cancellar
msv-submit-button-2 = Confirmar

## Settings Nav

nav-settings = Parametros
nav-profile = Profilo
nav-security = Securitate
nav-connected-services = Servicios connectite
nav-data-collection = Recolta e uso de datos
nav-paid-subs = Subscriptiones pagate
nav-email-prefs = Preferentias de e-mails

## Page2faChange

page-2fa-change-title = Cambiar authentication a duo passos
page-2fa-change-success = Le authentication a duo passos ha essite actualisate
page-2fa-change-success-additional-message = Pro proteger tote tu apparatos connexe, tu deberea disconnecter te ubique tu usa iste conto, e pois reconnecter te per tu nove authentication a duo passos.
page-2fa-change-totpinfo-error = Il habeva un error replaciante le authentication a duo passos. Retenta.
page-2fa-change-qr-instruction = <strong>Passo 1:</strong> Scande iste codice QR usante alcun application de authentication, como Duo o Google Authenticator. Isto crea un nove connexion, alcun vetere connexiones non functionara plus.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Codices de authentication de reserva
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Il habeva un problema a reimplaciar tu codices de authentication de reserva
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Il habeva un problema a crear tu codices de authentication de reserva
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Codice de authentication de reserva actualisate
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Codice de authentication de reserva create
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Mantene los in un posto que tu memorara. Tu vetere codices sera reimplaciate post que tu finira le passo successive.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Confirma que tu salvava tu codices inserente un. Sin iste codices, tu poterea non poter accede si tu non ha tu application de authentication.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Codice de authentication de reserva non correcte

## Page2faSetup

page-2fa-setup-title = Authentication a duo passos
page-2fa-setup-totpinfo-error = Il habeva un error configurante le authentication a duo passos. Retenta.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Iste codice non es correcte. Retenta.
page-2fa-setup-success = Authentication a duo passos activate
page-2fa-setup-success-additional-message = Pro proteger tote tu apparatos connexe, tu deberea disconnecter te ubique tu usa iste conto, e pois reconnecter te per authentication a duo passos.

## Avatar change page

avatar-page-title =
    .title = Photo del profilo
avatar-page-add-photo = Adder Photo
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Prende un photo
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Remover photo
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Volver a prender un photo
avatar-page-cancel-button = Cancellar
avatar-page-save-button = Salvar
avatar-page-saving-button = Salvamento…
avatar-page-zoom-out-button =
    .title = Distantiar
avatar-page-zoom-in-button =
    .title = Approximar
avatar-page-rotate-button =
    .title = Rotar
avatar-page-camera-error = Impossibile initialisar le camera
avatar-page-new-avatar =
    .alt = nove imagine del profilo
avatar-page-file-upload-error-3 = Problema durante le incargamento de tu imagine de profilo
avatar-page-delete-error-3 = Problema durante le deletion de tu photo de profilo
avatar-page-image-too-large-error-2 = Le file de imagine es troppo grande pro esser incargate

## Password change page

pw-change-header =
    .title = Cambiar le contrasigno
pw-8-chars = Al minus 8 characteres
pw-not-email = Non tu adresse email
pw-change-must-match = Le nove contrasigno concorda con confirmation
pw-commonly-used = Non un contrasigno commun
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Remane secur, non reusa tu contrasignos. Vide plus de consilios a in <linkExternal>crear contrasignos forte</linkExternal>.
pw-change-cancel-button = Cancellar
pw-change-save-button = Salvar
pw-change-forgot-password-link = Contrasigno oblidate?
pw-change-current-password =
    .label = Insere contrasigno actual
pw-change-new-password =
    .label = Insere le nove contrasigno
pw-change-confirm-password =
    .label = Confirmar nove contrasigno
pw-change-success-alert-2 = Contrasigno actualisate

## Password create page

pw-create-header =
    .title = Crear contrasigno
pw-create-success-alert-2 = Definition del contrasigno
pw-create-error-2 = Desolate, problema durante le definition de tu contrasigno

## Delete account page

delete-account-header =
    .title = Deler le conto
delete-account-step-1-2 = Passo 1de 2
delete-account-step-2-2 = Passo 2 de 2
delete-account-confirm-title-4 = Tu pote haber connectite tu { -product-mozilla-account } a uno o plus del productos o servicios { -brand-mozilla } que te mantene secur e productive sur le web:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synchronisation datos de { -brand-firefox }
delete-account-product-firefox-addons = Additivos de { -brand-firefox }
delete-account-acknowledge = Per favor recognosce que per deler tu conto:
delete-account-chk-box-1-v4 =
    .label = Omne abonamento pagate que tu ha sera cancellate
delete-account-chk-box-2 =
    .label = Tu pote perder informationes salvate e functionalitates in le productos { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Reactivar con iste adresse de e-mail pote non restaurar tu informationes salvate
delete-account-chk-box-4 =
    .label = Tote le extensiones e themas que tu ha publicate in addons.mozilla.org essera delite
delete-account-continue-button = Continuar
delete-account-delete-button-passwordless = Deler le conto
delete-account-password-input =
    .label = Insere le contrasigno
delete-account-cancel-button = Cancellar
delete-account-delete-button-2 = Deler

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Deler datos synchronisate
delete-sync-data-back-button-title = Retornar al configuration
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Tu datos synchronisate ha essite delite de servitores de { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Tu datos synchronisate ha essite delite ab le servitores de { -brand-mozilla }. Le datos se synchronisara retro ubicunque tu es ancora connexe.
delete-sync-data-error = Impossibile deler tu datos synchronisate ab le servitores de { -brand-mozilla }. Retenta plus tarde.
delete-sync-data-sign-out-error = Tu datos synchronisate ha essite delite ab le servitores de { -brand-mozilla }. Impossibile clauder le connexion de alcun apparatos.

## Display name page

display-name-page-title =
    .title = Nomine a monstrar
display-name-input =
    .label = Scribe le nomine a monstrar
submit-display-name = Salvar
cancel-display-name = Cancellar
display-name-update-error-2 = Problema durante le actualisation de tu nomine a monstrar
display-name-success-alert-2 = Nomine a monstrar actualisate

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Creante clave-contrasigno…
page-passkey-add-follow-prompts = Sequer le suggestiones sur tu apparato.
page-passkey-add-cancel = Cancellar

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Clave-contrasigno create
page-passkey-add-error-system-v2 = Il habeva un problema a crear tu clave-contrasigno. Retenta plus tarde.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Activitate de conto recente
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Monstrar plus
recent-activity-account-create-v2 = Conto create.
recent-activity-account-disable-v2 = Conto disactivate.
recent-activity-account-enable-v2 = Conto activate.
recent-activity-account-login-v2 = Connexion al conto initiate
recent-activity-account-reset-v2 = Remontage de contrasigno initiate
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Emails refusate clarate
recent-activity-account-login-failure = Tentativa de accesso al conto fallite
recent-activity-account-two-factor-added = Authentication a duo passos activate
recent-activity-account-two-factor-requested = Authentication a duo passos requirite
recent-activity-account-two-factor-failure = Authentication a duo passos fallite
recent-activity-account-two-factor-success = Authentication a duo passos succedite
recent-activity-account-two-factor-removed = Authentication a duo grados removite
recent-activity-account-password-reset-requested = Le conto requireva le remontage del contrasigno
recent-activity-account-password-reset-success = Contrasigno del conto remontate con successo
recent-activity-account-recovery-key-added = Clave de recuperation del conto activate
recent-activity-account-recovery-key-verification-failure = Clave de recuperation del conto fallite
recent-activity-account-recovery-key-verification-success = Verification del clave de recuperation del conto succedite
recent-activity-account-recovery-key-removed = Clave de recuperation del conto removite
recent-activity-account-password-added = Nove contrasigno addite
recent-activity-account-password-changed = Contrasigno cambiate
recent-activity-account-secondary-email-added = Adresse email secundari addite
recent-activity-account-secondary-email-removed = Adresse email secundari removite
recent-activity-account-emails-swapped = Emails primari e secundari excambiate
recent-activity-session-destroy = Exite del session
recent-activity-account-recovery-phone-send-code = Telephono de recuperation inviate
recent-activity-account-recovery-phone-setup-complete = Configuration de telephono de recuperation completate
recent-activity-account-recovery-phone-signin-complete = Accesso con telephono de recuperation completate
recent-activity-account-recovery-phone-signin-failed = Accesso con  telephono de recuperation fallite
recent-activity-account-recovery-phone-removed = Numero de telephono de recuperation removite
recent-activity-account-recovery-codes-replaced = Codice de recuperation supplantate
recent-activity-account-recovery-codes-created = Codices de recuperation create
recent-activity-account-recovery-codes-signin-complete = Accesso completate con codices de recuperation
recent-activity-password-reset-otp-sent = Remontar le codice de confirmation de contrasigno inviate
recent-activity-password-reset-otp-verified = Remontar le codice de confirmation de contrasigno verificate
recent-activity-must-reset-password = Remontage obligatori del contrasigno
recent-activity-account-recovery-phone-replace-complete = Numero de telephono de recuperation substituite
recent-activity-account-recovery-phone-replace-failure = Substitution del numero de telephono de recuperation fallite
recent-activity-account-two-factor-replace-success = Authentication a duo passos substituite
recent-activity-account-two-factor-replace-failure = Substituitution del authentication a duo passos fallite
recent-activity-account-recovery-phone-setup-failed = Configuration del numero de telephono de recuperation fallite
recent-activity-account-recovery-phone-reset-password-complete = Remontage del contrasigno con numero de telefono de recuperation completate
recent-activity-account-recovery-phone-reset-password-failed = Remontage del contrasigno con numero de telephono de recuperation fallite
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Autorisation de cambio conto demandate.
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Cambio conto autorisate.
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorisation de cambio conto fallite
recent-activity-account-passkey-registration-success = Clave-contrasigno addite
recent-activity-account-passkey-registration-failure = Registration de clave-contrasigno fallite
recent-activity-account-passkey-removed = Clave-contrasigno removite
recent-activity-account-passkey-authentication-success = Accesso con clave-contrasigno completate
recent-activity-account-passkey-authentication-failure = Accesso con clave-contrasigno fallite
recent-activity-account-passwordless-login-otp-sent = Codice de accesso sin contrasigno inviate
recent-activity-account-passwordless-login-otp-failed = Codice de accesso sin contrasigno fallite
recent-activity-account-passwordless-login-otp-verified = Codice de accesso sin contrasigno verificate
recent-activity-account-passwordless-registration-complete = Registration de conto sin contrasigno completate
recent-activity-account-recovery-codes-set = Codices de recuperation configurate
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Clave-contrasigno activate pro synchronisar
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Configuration del accesso con clave-contrasigno fallite
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Clave-contrasigno de accesso al synchronisation removite
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Remotion del clave-contrasigno de accesso al synchronisation fallite
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Clave-contrasigno de accesso al synchronisation removite post le redefinition del contrasigno
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Altere activitate de conto

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Clave de recuperation del conto
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Retornar al configuration

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Remover numero de telephono de recuperation?
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Isto removera <strong>{ $formattedFullPhoneNumber }</strong> como numero de telephono pro le recuperation del conto.
settings-recovery-phone-remove-recommend = Nos te consilia de mantener iste methodo perque illo es plus facile a usar que salvar codices de authentication de reserva.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Si tu lo dele, verifica que tu ancora ha tu codices de authentication de reserva salvate. <linkExternal>Comparar le methodos de recuperation</linkExternal>
settings-recovery-phone-remove-button = Remover numero de telephono
settings-recovery-phone-remove-cancel = Cancellar
settings-recovery-phone-remove-success = Numero de telephono de recuperation removite

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Adder telephono de recuperation
page-change-recovery-phone = Cambiar numero de telephono de recuperation
page-setup-recovery-phone-back-button-title = Retornar al configuration
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Cambiar numero de telephono

## Add secondary email page

add-secondary-email-step-1 = Passo 1de 2
add-secondary-email-error-2 = Problema al creation de iste email
add-secondary-email-page-title =
    .title = Adresse de e-mail secundari
add-secondary-email-enter-address =
    .label = Insere tu adresse de e-mail
add-secondary-email-cancel-button = Cancellar
add-secondary-email-save-button = Salvar
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Mascas email non pote esser usate como email secundari

## Verify secondary email page

add-secondary-email-step-2 = Passo 2 de 2
verify-secondary-email-page-title =
    .title = Adresse de e-mail secundari
verify-secondary-email-verification-code-2 =
    .label = Insere tu codice de confirmation
verify-secondary-email-cancel-button = Cancellar
verify-secondary-email-verify-button-2 = Confirmar
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Insere le codice de confirmation inviate a  <strong>{ $email }</strong> in 5 minutas.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } addite con successo
verify-secondary-email-resend-code-button = Reinviar le codice de confirmation

##

# Link to delete account on main Settings page
delete-account-link = Deler le conto
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Accedite con successo. Tu { -product-mozilla-account } e tu datos stara active.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Discoperi ubi tu info private es exponite, e recupera controlo
# Links out to the Monitor site
product-promo-monitor-cta = Obtene un scansion gratuite
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Discoperi un nivello ulterior de navigation anonyme e protection.
# Links out to the VPN site
product-promo-vpn-cta = Obtene { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profilo
profile-picture =
    .header = Imagine
profile-display-name =
    .header = Nomine a monstrar
profile-primary-email =
    .header = Adresse de e-mail primari

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Passo { $currentStep } de { $numberOfSteps }.

## Security section of Setting

security-heading = Securitate
security-password =
    .header = Contrasigno
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Create le { $date }
security-not-set = Non definite
security-action-create = Crear
security-set-password = Defini un contrasigno pro synchronisar e usar certe functionalitates de securitate del conto.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Vider activitate de conto recente
signout-sync-header = Session expirate
signout-sync-session-expired = Un error ha occurrite. Claude iste session e retenta.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Session expirate

## SubRow component

tfa-row-backup-codes-title = Codices de authentication de reserva
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Nulle codice disponibile
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } codice restante
       *[other] { $numCodesAvailable } codices restante
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Crear nove codices
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Adder
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Isto es le methodo de recuperation plus secur si tu non pote usar a tu apparato mobile o le app de authentication.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telephono de recuperation
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Nulle numero de telephono addite
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Cambiar
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Adder
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Remover
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Remover telephono de recuperation
tfa-row-backup-phone-delete-restriction-v2 = Si tu desira remover tu telephono de recuperation, adde le codices de authentication o primo disactiva le authentication a duo passos pro evitar de perder le accesso de tu conto.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Isto es le methodo de recuperation plus facile si tu non pote usar tu app de authentication.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Saper plus re risco de excambio de SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Create le: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Usate le ultime vice le: { $lastUsedDate }
passkey-sub-row-delete-title = Deler clave-contrasigno
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Deler { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Remover
passkey-delete-modal-heading = Deler tu clave-contrasigno?
passkey-delete-modal-content-v3 = Iste clave-contrasigno sera removite de tu conto. Tu debera acceder usante un contrasigno, un altere clave-contrasigno, o un conto ligate.
passkey-delete-modal-cancel-button = Cancellar
passkey-delete-modal-confirm-button = Deler clave-contrasigno
passkey-delete-success = Clave-contrasigno delite
passkey-delete-error = Il habeva un problema a deler tu clave-contrasigno. Retenta in alcun minutas.
passkey-sub-row-rename-title = Renominar clave-contrasigno
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Renominar { $nickname }
passkey-rename-modal-heading = Renominar clave-contrasigno
passkey-rename-modal-description = Insere un nove nomine pro iste clave-contrasigno.
passkey-rename-input-label = Nomine del clave-contrasigno
passkey-rename-save-button = Salvar
passkey-rename-cancel-button = Cancellar
passkey-rename-error-empty = Insere un nomine pro iste clave-contrasigno.
passkey-rename-error-too-long = Le nomine debe continer minus que 255 characteres.
passkey-rename-error-invalid = Solo litteras, numeros, signos de punctuation e symbolos es permittite.
passkey-rename-error-duplicate = Un clave-contrasigno con iste nomine jam existe.
passkey-rename-success = Clave-contrasigno renominate
passkey-rename-error = Il habeva un problema a renominar tu clave-contrasigno. Retenta in alcun minutas.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Disactivar
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Activae
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Invio…
switch-is-on = activate
switch-is-off = inactive

## Sub-section row Defaults

row-defaults-action-add = Adder
row-defaults-action-change = Cambiar
row-defaults-action-disable = Disactivar
row-defaults-status = Nulle

## UnitRowPasskey

passkey-row-header = Claves-contrasigno
passkey-row-enabled = Activate
passkey-row-not-set = Non definite
passkey-row-action-create = Crear
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Crear clave-contrasigno
passkey-row-description = Rende tu accesso plus facile e plus secur usante tu telephono o altere apparato supportate pro acceder in tu conto.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Pro saper plus
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Tu ha usate tote le { $count } clave-contrasigno. Dele un clave-contrasigno pro crear un nove
       *[other] Tu ha usate tote le { $count } claves-contrasigno. Dele un clave-contrasigno pro crear un nove
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Tu ha attingite le numero maxime de claves-contrasigno.

## Account recovery key sub-section on main Settings page

rk-header-1 = Clave de recuperation del conto
rk-enabled = Activate
rk-not-set = Non definite
rk-action-create = Crear
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Cambiar
rk-action-remove = Remover
rk-key-removed-2 = Clave de recuperation del conto removite
rk-cannot-remove-key = Tu clave de recuperation del conto non pote esser removite.
rk-refresh-key-1 = Actualisar le clave de recuperation del conto
rk-content-explain = Restaura tu informationes quando tu oblida tu contrasigno.
rk-cannot-verify-session-4 = Desolate, problema a confirmar tu session
rk-remove-modal-heading-1 = Remover clave de recuperation del conto?
rk-remove-modal-content-1 =
    In caso que tu reinitialisa tu contrasigno, tu non potera 
    usar tu clave de recuperation del conto pro acceder a tu datos. Tu non potera disfacer iste action.
rk-remove-error-2 = Tu clave de recuperation del conto non pote esser removite
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Deler clave de recuperation del conto

## Secondary email sub-section on main Settings page

se-heading = Adresse de e-mail secundari
    .header = E-mail secundari
se-cannot-refresh-email = Desolate, problema al actualisation de iste email.
se-cannot-resend-code-3 = Desolate, problema durante le reinvio del codice de confirmation
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } es ora tu email primari
se-set-primary-error-2 = Desolate, problema a cambiar tu email primari
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } delite con successo
se-delete-email-error-2 = Desolate, problema al deletion de iste email
se-verify-session-3 = Tu debera confirmar tu actual session pro exequer iste action
se-verify-session-error-3 = Desolate, problema a confirmar tu session
# Button to remove the secondary email
se-remove-email =
    .title = Remover email
# Button to refresh secondary email status
se-refresh-email =
    .title = Actualisar le email
se-unverified-2 = Non confirmate
se-resend-code-2 =
    Confirmation necessari. <button>Reinviar le codice de confirmation</button> 
    si illo non es in tu cassa de entrata o dossier de spam.
# Button to make secondary email the primary
se-make-primary = Rende lo primari
se-default-content = Accede tu conto si tu non pote acceder a tu e-mail primari.
se-content-note-1 =
    Nota: un email secundari non restaurara tu informationes, tu 
    besoniara de un <a>clave de recuperation del conto</a> pro isto.
# Default value for the secondary email
se-secondary-email-none = Nihil

## Two Step Auth sub-section on Settings main page

tfa-row-header = Authentication a duo passos
tfa-row-enabled = Activate
tfa-row-disabled-status = Disactivate
tfa-row-action-add = Adder
tfa-row-action-disable = Disactivar
tfa-row-action-change = Cambiar
tfa-row-button-refresh =
    .title = Actualisar authentication a duo passos
tfa-row-cannot-refresh =
    Desolate, problema al actualisation del authentication
    a duo passos.
tfa-row-enabled-description = Tu conto es protegite per authentication a duo passos. Tu debera inserer un codice de accesso una tantum ab tu app de authentication quando tu accede in tu { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Como isto protege tu conto
tfa-row-disabled-description-v2 = Adjuta assecurar tu conto per un app de authentication de tertie-parte como secunde passo pro aperir session.
tfa-row-cannot-verify-session-4 = Desolate, problema a confirmar tu session
tfa-row-disable-modal-heading = Disactivar authentication a duo passos?
tfa-row-disable-modal-confirm = Disactivar
tfa-row-disable-modal-explain-1 =
    Tu non potera disfacer iste action. Tu alsi
    ha le option de <linkExternal> reimplaciar tu codices de authentication de
    reserva</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Authentication a duo passos disactivate
tfa-row-cannot-disable-2 = Impossibile disactivar authentication a duo passos
tfa-row-verify-session-info = Tu debera confirmar tu actual session pro implementar le authentication a duo passos

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Procedente, tu concorda con le sequente:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>conditiones de uso del servicio</termsLink> e <privacyLink>aviso de confidentialitate</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>conditiones de uso del servicio</mozillaAccountsTos> e <mozillaAccountsPrivacy>aviso de confidentialitate</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Si tu procede, tu accepta le <mozillaAccountsTos>Terminos de servicio</mozillaAccountsTos>e le <mozillaAccountsPrivacy>Aviso de confidentialitate</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = O
continue-with-google-button = Continuar con { -brand-google }
continue-with-apple-button = Continuar con { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Conto incognite
auth-error-103 = Contrasigno incorrecte
auth-error-105-2 = Codice de confirmation invalide
auth-error-110 = Token invalide
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Tu ha tentate troppo de vices. Retenta plus tarde.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Tu ha tentate troppo de vices. Retenta { $retryAfter }.
auth-error-125 = Le requesta ha essite blocate pro rationes de securitate
auth-error-129-2 = Tu insereva un numero de telephono non valide. Verifica lo e retenta.
auth-error-138-2 = Session non confirmate
auth-error-139 = Le adresse de e-mail secundari debe esser differente del adresse de e-mail de tu conto
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Iste adresse e-mail es reservate per un altere conto. Retenta plus tarde o usa un altere adresse e-mail.
auth-error-155 = Token TOTP non trovate
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Codice de authentication de reserva non trovate
auth-error-159 = Clave de recuperation del conto non valide
auth-error-183-2 = Codice de confirmation invalide o expirate
auth-error-202 = Functionalitate non activate
auth-error-203 = Systema indisponibile, retenta plus tarde
auth-error-206 = Impossibile crear contrasigno, contrasigno jam predefinite
auth-error-214 = Numero de telephono de recuperation jam existente
auth-error-215 = Numero de telephono de recuperation non existente
auth-error-216 = Attingite limite de message de texto
auth-error-218 = Impossibile remover telephono de recuperation, codices de authentication de reserva.
auth-error-219 = Iste numero de telephono ha essite registrate con troppe contos. Tenta un numero differente.
auth-error-224 = Clave-contrasigno non trovate
auth-error-225 = Clave-contrasigno jam registrate
auth-error-226 = Limite de claves-contrasigno attingite
auth-error-227 = Authentication de clave-contrasigno fallite
auth-error-228 = Registration de clave-contrasigno fallite
auth-error-233 = Pro crear un clave-contrasigno, configura un blocada de schermo, PIN, dactylogramma, o recognition de facie sur tu apparato o clave de securitate. Pois retenta.
auth-error-238 = Verification de clave-contrasigno fallite
auth-error-239 = Desolate, nos non poteva deler tu conto. Retenta, o contacta le assistentia si le problema persiste.
auth-error-240 = Iste conto ha essite disactivate
auth-error-999 = Error inexpectate
auth-error-1001 = Tentativa de apertura de session cancellate
auth-error-1002 = Session expirate. Reaperi session pro continuar.
auth-error-1003 = Immagazinage e cookies local es ancora disactivate
auth-error-1008 = Tu nove contrasigno debe esser differente
auth-error-1010 = Un contrasigno valide es necessari
auth-error-1011 = Il es necessari un adresse email valide
auth-error-1018 = Tu message de confirmation ha justo ora essite retornate. Es le adresse de e-mail incorrecte?
auth-error-1020 = Email mal typate? firefox.com non es un servicio de email valide
auth-error-1031 = Tu debe inserer tu etate pro inscriber te
auth-error-1032 = Tu debe inserer un etate valide pro inscriber te
auth-error-1054 = Codice de authentication a duo passos non valide
auth-error-1056 = Codice de authentication de reserva non valide
auth-error-1062 = Redirection non valide
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Email mal typate? { $domain } non es un servicio de email valide
auth-error-1066 = Le mascas de emails non pote esser usate pro crear un conto.
auth-error-1067 = Email incorrecte?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Numero finiente in { $lastFourPhoneNumber }
oauth-error-1000 = Un error ha occurrite. Per favor claude iste scheda e retenta.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Installation de clave-contrasigno fallite o il es indisponibile. Retenta o elige un altere methodo.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Le configuration del clave-contrasigno non es disponibile in iste apparato. Le apparato ha jam essite registrate o le processo de configuration cancellate.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Le installation de clave-contrasigno era cancellate. Retenta.
passkey-registration-canceled-v2 = Configuration de contrasigno expirate o era cancellate.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Pro saper plus
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Tu navigator o apparato non supporta clave-contrasigno
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Pro saper plus
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Impossibile completar configuration de clave-contrasigno. Tenta un methodo o apparato differente.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Pro saper plus
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Le claves-contrasigno non pote esser configurate sur iste pagina. Usa le sito secur e retenta.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Iste clave-contrasigno es jam registrate. Usa lo pro acceder o adde un clave-contrasigno differente.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Nos non poteva acceder al authenticator. Retenta o elige un altere methodo.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Le configuration del claves-contrasigno non es disponibile con iste apparato. Tenta un altere methodo o apparato.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Le configuration del clave-contrasigno falleva. Retenta o elige un altere methodo.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Impossibile acceder con un clave-contrasigno
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Retenta o usa un altere option de authentication.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Como usar claves-contrasigno
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Le authentication con clave-contrasigno falleva o es indisponibile. Retenta o elige un altere methodo.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Le configuration del clave-contrasigno non es disponibile in iste apparato. Retenta o elige un altere methodo.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Le petition de clave-contrasigno exiva del tempore limite. Retenta.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Authentication de clave-contrasigno foras tempore limite. Retenta.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Tu navigator o apparato non supporta clave-contrasigno
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Le claves-contrasigno non pote esser usate sur iste pagina. Verifica que tu es sur le sito secur correcte e retenta.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Alco errate eveniva con tu clave-contrasigno. Retenta o usa un altere methodo de authentication.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Nos non poteva acceder al authenticator. Retenta o usa un altere methodo de authentication.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Alco errate eveniva. Retenta o elige un altere methodo de authentication.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Clave-contrasigno non recognoscite. Usa un altere metodo de accesso

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Es tu connexe a { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Email confirmate
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Apertura de session confirmate
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Accede in iste { -brand-firefox } pro completar le configuration
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Aperir session
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Adder ancora apparatos? Accede a { -brand-firefox } sur un altere apparato pro completar le configuration
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Accede a { -brand-firefox } sur un altere apparato pro completar le configuration
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Vole tu haber tu schedas, marcapaginas e contrasignos sur un altere apparato?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Connecter un altere apparato
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Non ora
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Accede a { -brand-firefox } pro Android pro completar le configuration
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Accede a { -brand-firefox } pro iOS pro completar le configuration
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Connecter un altere apparato

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Il es necesse activar immagazinage local e cookies
cookies-disabled-enable-prompt-2 = Activa cookies e immagazinage local in tu navigator pro acceder a tu { -product-mozilla-account }. Si faciente tu activara functionalitates tal como rememorar te inter sessiones.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Retenta
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Pro saper plus
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookies e immagazinage local necessari

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Acceder o crear un conto
index-header = Insere tu email
index-sync-header = Passa a tu { -product-mozilla-account }
index-sync-subheader = Synchronisa tu contrasignos, schedas, e marcapaginas ubique tu usa { -brand-firefox }.
index-relay-header = Crear un masca de e-mail
index-relay-subheader = Forni le adresse email ubi tu volerea inultrar emails ab tu email mascate.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Continuar a { $serviceName }
index-subheader-default = Passa a parametros de conto
index-cta = Inscriber se o acceder
index-account-info = Un { -product-mozilla-account } alsi disbloca le accesso a altere productos de protection del confidentialitate de { -brand-mozilla }.<
index-email-input =
    .label = Insere tu email
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Conto delite con successo
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Tu datos synchronisate ha essite delite ab le servitores de { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Tu datos synchronisate ha essite delite ab le servitores de { -brand-mozilla }. Le datos se synchronisara retro ubicunque tu es ancora connexe.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Tu message de confirmation ha justo ora essite retornate. Es le adresse de e-mail incorrecte?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Saltar le contrasigno le proxime vice?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Tu ha accedite, e le synchronisation es activate
inline-passwordless-sync-setup-heading = Saltar le contrasigno le proxime vice??
inline-passwordless-sync-setup-description = Usa iste clave-contrasigno pro acceder plus velocemente.
inline-passwordless-sync-setup-enable-button = Activar clave-contrasigno
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Activation…
inline-passwordless-sync-setup-not-now-button = Non ora
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Iste clave-contrasigno es activate pro acceder e synchronisar
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Confirmation de clave-contrasigno non completate
inline-passwordless-sync-setup-error-cancelled-description = Confirma con tu clave-contrasigno pro saltar le contrasigno le proxime vice.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Impossibile activar iste clave-contrasigno pro acceder e synchronisar. Tu besoniara tu contrasigno le proxime vice.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Oops! Impossibile crear le clave de recuperation del conto. Retenta plus tarde.
inline-recovery-key-setup-recovery-created = Clave de recuperation del conto create
inline-recovery-key-setup-download-header = Protege tu conto
inline-recovery-key-setup-download-subheader = Discarga e immagazina lo ora
inline-recovery-key-setup-download-info = Immagazina iste clave in qualque loco que tu memorara, tu non potera revolver a iste pagina plus tarde.
inline-recovery-key-setup-hint-header = Recommendation de securitate
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Crear un clave de recuperation del conto
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Discargar tu clave de recuperation del conto
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Adder un suggestion de clave de recuperation
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Eliger un methodo de recuperation
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Reserva tu codices de salveguarda
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Confirmar un codice de salveguarda
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Adde un numero de telephono de recuperation
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Confirma tu numero de telephono de recuperation
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Authentication a duo passos active

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Cancellar configuration
inline-totp-setup-continue-button = Continuar
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Adde un strato de securitate a tu conto requirente le codices de authentication ab uno de <authenticationAppsLink>iste apps de authentication</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Activa le authentication a duo passos <span> pro continuar le configuration del conto</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Activa le authentication a duo passos <span>pro continuar a { $serviceName }</span>
inline-totp-setup-ready-button = Preste
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scande le codices de authentication <span>pro continuar a { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Insere codice manualmente <span>pro continuar { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scande le codices de authentication <span>pro continuar a configurar le conto</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Insere codice manualmente <span>pro continuar a configurar le conto</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Insere iste clave secrete in tu app de authentication. <toggleToQRButton>Prefere tu scander le codice QR?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scande le codice QR in tu app de authentication e pois insere le codice de authentication que illo forni. <toggleToManualModeButton>Non pote tu scander le codice?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Un vice complete, illo comenciara a generar codices de authentication que tu pote inserer.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Codices de authentication
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Codice de authentication requirite
tfa-qr-code-alt = Usa le codice { $code } pro configurar le authentication a duo passos in applicationes que lo supporta.
inline-totp-setup-page-title = Authentication a duo passos
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Configurar authentication a duo passos
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Connecte tu application de authentication

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Pagina non trovate
page-not-found-description = Le pagina que tu requireva non es trovate.
page-not-found-home-button = Initio
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Pagina non trovate

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Ha tu justo ora aperite session a { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Si, approbar apparato
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Si non era tu, <a>cambia la contrasigno</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Approbar accesso a { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Apparato connexe
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Tu ora te synchronisa con: { $deviceFamily } sur { $deviceOS }
pair-auth-complete-sync-benefits-text = Ora tu pote acceder a tu schedas aperte, contrasignos, e marcapaginas sur tote tu apparatos.
pair-auth-complete-see-tabs-button = Vider schedas del apparatos synchronisate
pair-auth-complete-manage-devices-link = Gerer apparatos

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Tu es preste a inviar alcun schedas
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } pro { $deviceOS } es connexe.
pair-auth-complete-send-tab-benefits = Tu es libere de instantaneemente inviar schedas aperte, contrasignos, marcapaginas inter apparatos.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Apparato connexe
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Preste a inviar schedas

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Insere le codices de authentication <span>pro continuar a configurar le conto</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Insere le codice authentication <span>pro continuar a { $serviceName }</span>
auth-totp-instruction = Aperi tu application de authentication e insere le codice de authentication que illo forni.
auth-totp-input-label = Insere le codice de 6 digitos
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Confirmar
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Codice de authentication requirite
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Accopular con authentication a duo passos

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Approbation necessari ora <span>ab tu altere apparato</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Approbar sur tu altere apparato

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Accopulamento de apparato fallite
pair-failure-message-v2 = Le configuration non pote esser completate. Per favor, accede per tu email.
pair-failure-try-again-link = Retentar
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Accopulamento de apparato fallite

## Pair index page

pair-sync-header = Synchronisa { -brand-firefox } sur tu telephono o tabletta
pair-cad-header-v2 = Connecter un altere apparato
pair-already-have-firefox-paragraph = Ha tu jam { -brand-firefox } sur un telephono o tabletta?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synchronisa tu apparato
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = O discarga
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scande pro discargar { -brand-firefox } pro mobile, o invia te un <linkExternal>ligamine de discargamento</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Non ora
pair-take-your-data-message = Porta tu schedas, marcapaginas e contrasignos ubique tu usa { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Comenciar
# This is the aria label on the QR code image
pair-qr-code-aria-label = Codice QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchronisa tu experientia de { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Vide tu contrasignos, schedas, chronologia de navigation salvate e altero, inter tote tu apparatos.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Discarga o aperi { -brand-firefox } sur le apparato the ubi tu vole inviar schedas
# Legend for the radio button fieldset
pair-choice-legend = Selige un option pro continuar:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Io jam ha { -brand-firefox } pro mobile
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Initia tu synchronisation ora si tu jam ha { -brand-firefox } sur tu apparato mobile.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Io non ha { -brand-firefox } pro apparato mobile
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Discarga { -brand-firefox } sur tu apparato mobile, pois initia tu synchronisation.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Continuar
# Success banner shown after signing in
pair-signed-in-successfully = Authenticate con successo!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Conto create. Ora tu sta a synchronisar.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Contrasigno create. Ora tu sta a synchronisar.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Discargar { -brand-firefox } pro mobile
# Description for the download screen
pair-download-description = Pro synchronisar { -brand-firefox } sur tu telephono o tabletta, tu primo debe discargar { -brand-firefox } pro apparato mobile. Ecce como:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Passo { $stepNumber } </b>: discarga { -brand-firefox } scandente iste codice QR con le camera de tu apparato mobile:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Passo { $stepNumber } </b>: selige "Continuar a synchronisar" pro synchronisar tu experientia con { -brand-firefox } sur tu apparato mobile.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Continuar a synchronisar
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Connecter un altere apparato
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Inviar schedas a un altere apparato
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Discargar { -brand-firefox } pro mobile

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Apparato connexe
pair-success-message-2 = Accopulamento con successo.
pair-success-tab-close-message = Iste scheda sera claudite automaticamente per { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Apparato connexe

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Confirmar accopulamento <span>de { $email }</span>
pair-supp-allow-confirm-button = Confirmar le accopulamento
pair-supp-allow-cancel-link = Cancellar
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Confirmar le accopulamento

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Approbation necessari ora <span>ab tu altere apparato</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Approbar sur tu altere apparato

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Accopulamento per un application
pair-unsupported-message = Ha tu usate le camera del systema? Tu debe accopular ab intra un application de { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Oops! Il pare que tu non usa { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Passa a { -brand-firefox } e aperi iste pagina pro connecter un altere apparato.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Oops! Il pare que tu non usa { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Connectente tu apparato mobile con tu { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Aperi { -brand-firefox } sur tu computator, visita <b>firefox.com/pair</b>, e seque le instructiones sur-le-schermo pro connecter tu apparato mobile.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Pro saper plus
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Oppla! Alco errate eveniva.
pair-unsupported-desktop-firefox-fallback-message-v2 = Claude iste scheda e reproba.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } necessari
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Accopulamento per un application
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Connecte tu apparato mobile
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Alco errate eveniva

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Approbar authentication?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Si, approbar authentication
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Non tu? <changePassword>Cambia tu contrasigno</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Approbar accesso

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Continua sur tu apparato mobile
pair2-authority-continue-on-mobile-description = Seque le passos sur tu telephono o tabletta.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Cancellar
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Continua sur tu apparato mobile

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Aperi { -brand-firefox } pro synchronisar
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Pro configurar synchronisation a transverso apparatos, aperi { -brand-firefox } sur iste apparato e visita <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Discarga { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Aperi { -brand-firefox } pro synchronisar

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Scande pro connecter tu apparato mobile
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scande le codice QR con tu telephono o tabletta pro synchronisar marcapaginas, schedas, e plus de tu { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Codice QR pro connecter tu apparato mobile
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Altere manieras pro acceder
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Saltar pro iste momento
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Scande pro connecter tu apparato mobile

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Tu apparato es connexe
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Le synchronisation es in curso. Il pote passar un poco pro apparer tu datos synchronisate. Senti te libere de continuar a navigar.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Gerer configurationes del synchronisation
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Apparato connexe

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Ancora vole tu connecter un apparato?
pair2-authority-timeout-and-cancel-timeout-description = Il pare que nos exiva foras tempore limite. Retenta si tu ancora vole connecter tu apparato mobile e synchronisar tu datos de { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Cancellate
pair2-authority-timeout-and-cancel-canceled-description = Si tu cambia opinion o vole connecter un apparato differente, retenta.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Retentar
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Configurationes del synchronisation
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Connexion expirate
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Accopulamento cancellate

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Un ultime passo pro synchronisar
pair2-supplicant-approve-sign-in-instruction = Approba le accesso sur tu computator.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Cancellar
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Un ultime passo pro synchronisar

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Connecter iste apparato a tu conto?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Connecter
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Cancellar
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Connecter iste apparato

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Aperir { -brand-firefox } sur iste apparato
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Discarga { -brand-firefox } pro synchronisar marcapaginas, chronologia, e altero inter apparatos.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Continuar in { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Aperiente { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Discargar { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Io jam ha { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Pro saper plus
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Aperir { -brand-firefox } sur iste apparato

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Completa le accopulamento in le application

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Connecter un apparato
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Sur tu computator, aperi { -brand-firefox } e va a <b>firefox.com/par</b>, e seque le instructiones sur le schermo pro connecter iste apparato mobile.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Pro saper plus
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Preste a scander

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Tu apparato es connexe
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Le synchronisation es in curso. Il pote passar un poco pro apparer tu datos synchronisate. Senti te libere de continuar a navigar.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Apparato connexe

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Il pare que nos exiva foras tempore limite.
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Pro connecter tu apparato mobile e synchronisar tu datos de { -brand-firefox }, visita <b>firefox.com/par</b> sur tu computator.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Cancellate
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Pro connecter un apparato quandocunque, visita <b>firefox.com/par</b> sur tu computator.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Iste apparato es jam connexe
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Pro connecter te a tu conto de scriptorio, claude  connexion de { -brand-firefox } sur iste apparato, pois visita <b>firefox.com/par</b> sur tu computator a completa le accesso.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Connexion expirate
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Accopulamento cancellate
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Apparato jam connexe

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } vole acceder a:
permissions-label-email = Adresse de e-mail
permissions-label-display-name = Nomine a monstrar
permissions-label-avatar = Imagine del conto
permissions-continue-button = Continuar
permissions-cancel-button = Cancellar
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Revider permissos

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Cambia tu contrasigno
force-password-change-info = Nos detegeva comportamento suspecte sur tu { -product-mozilla-account }. Pro proteger tu conto, crea un nove contrasigno. Tu usara iste contrasigno pro re-acceder a tote tu servicios de { -product-mozilla-account }.
force-password-change-data-info = Chronologia, marcapaginas, accessos e altere datos personal synchronisate non sera perdite.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Cambia tu contrasigno

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } confirmate
service-welcome-signin-success-banner = Authenticate con successo!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Successivemente: activa le VPN
service-welcome-vpn-description = Un altere passo pro augmentar le confidentialitate de tu navigator. Va al pannello aperte e activa lo.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Activar le VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Crear password pro synchronisar
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Isto crypta tu datos. Illo debe esser differente contrasigno de conto { -brand-google } o { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Iste contrasigno crypta tu datos synchronisate e los mantene secur.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Crear un contrasigno pro synchronisar

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Attende, tu va esser re-dirigite al application autorisate.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Insere tu clave recuperation del conto
account-recovery-confirm-key-instruction = Iste clave recupera tu datos de navigation cryptate, tal como contrasignos e marcapaginas, del servitores de { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Insere tu clave recuperation del conto a 32 characteres
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Tu indicio de immagazinage es:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Continuar
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Non pote tu trovar le clave de recuperation de tu conto?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Reinitialisar le contrasigno con le clave de recuperation

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Crear un nove contrasigno
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Configuration del contrasigno
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Desolate, problema durante le definition de tu contrasigno
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Usar clave de recuperation del conto
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Tu contrasigno ha essite reinitialisate.
reset-password-complete-banner-message = Non oblida de generar un nove clave de recuperation de conto desde tu parametros de { -product-mozilla-account } pro evitar problemas de accesso in futuro.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Crear un nove contrasigno
confirm-backup-code-reset-password-input-label = Insere le codice de 10 characteres
confirm-backup-code-reset-password-confirm-button = Confirmar
confirm-backup-code-reset-password-subheader = Insere codice de authentication de reserva
confirm-backup-code-reset-password-instruction = Insere un del codices monouso que tu salvava quando tu configurava le authentication a duo passos.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Es tu blocate?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Reinitialisar contrasigno con un codice de salveguarda

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Controla tu email
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Nos invia un codice de confirmation a <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Insere un codice de confirmation de 8 cifras in 10 minutas
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Continuar
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Reinviar le codice
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Usa un conto differente
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Verifica tu e-mail pro reinitialisar tu contrasigno

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Reinitialisa tu contrasigno
confirm-totp-reset-password-subheader-v2 = Insere le codice de authentication a duo passos
confirm-totp-reset-password-instruction-v2 = Verifica tu <strong>app de authentication</strong> pro reinitialisar tu contrasigno.
confirm-totp-reset-password-trouble-code = Problemas a inserer le codice?
confirm-totp-reset-password-confirm-button = Confirmar
confirm-totp-reset-password-input-label-v2 = Insere le codice de 6 digitos
confirm-totp-reset-password-use-different-account = Usa un conto differente
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Reinitialisar contrasigno con authentication a duo passos

## ResetPassword start page

password-reset-flow-heading = Reinitialisa tu contrasigno
password-reset-forgot-heading = Contrasigno oblidate?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Tenta acceder con { -brand-google }, { -brand-apple }, o un clave-contrasigno in vice.</signInLink> O insere tu e-mail e nos te inviara un codice pro reinitialisar tu contrasigno.
password-reset-email-input =
    .label = Insere tu email
password-reset-submit-button-2 = Continuar
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Remontar tu contrasigno pote interessar si tu pote recuperar datos de navigator synchronisate. <learnMoreLink>Pro saper plus</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Reinitialisa tu contrasigno

## ResetPasswordConfirmed

reset-password-complete-header = Tu contrasigno ha essite remontate
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Continuar a { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Reinitialisation de contrasigno completate

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Reinitialisa tu contrasigno
password-reset-recovery-method-subheader = Elige un methodo de recuperation
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Que nos verifica que il es tu que usa tu methodos de recuperation.
password-reset-recovery-method-phone = Telephono de recuperation
password-reset-recovery-method-code = Codices de authentication de reserva
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } codice restante
       *[other] { $numBackupCodes } codices restante
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Il habeva un problema inviante un codices a tu telephono de recuperation
password-reset-recovery-method-send-code-error-description = Retenta plus tarde o usa tu codices de authentication de reserva.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Reinitialisar contrasigno con un methodo de recuperation

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Reinitialisa tu contrasigno
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Insere le codice de recuperation
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Un codice de 6 cifras era inviate  al numero di telephono finiente con <span>{ $lastFourPhoneDigits }</span> per message SMS. Iste codice expira post 5 minutas. Non comparti iste codice con alcuno.
reset-password-recovery-phone-input-label = Insere le codice de 6 digitos
reset-password-recovery-phone-code-submit-button = Confirmar
reset-password-recovery-phone-resend-code-button = Reinviar le codice
reset-password-recovery-phone-resend-success = Codice inviate
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Es tu blocate?
reset-password-recovery-phone-send-code-error-heading = Il ha habite un problema inviante un codice.
reset-password-recovery-phone-code-verification-error-heading = Il ha habite un problema verificante tu codice.
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Retenta plus tarde.
reset-password-recovery-phone-invalid-code-error-description = Le codice non es valide o ha expirate.
reset-password-recovery-phone-invalid-code-error-link = Usar in vice codice de authentication de salvamento?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Reinitialisar contrasigno con numero de telephono de recuperation
reset-password-with-recovery-key-verified-page-title = Contrasigno remontate con successo
reset-password-complete-new-password-saved = Nove contrasigno salvate!
reset-password-complete-recovery-key-created = Un nove clave de recuperation del conto ha essite create. Discarga lo e conserva lo ora.
reset-password-complete-recovery-key-download-info = Iste clave es essential pro le recuperation de tu datos si tu oblida tu contrasigno. <b>Discarga lo e conserva lo de modo secur ora mesmo, perque tu non potera acceder a iste pagina de novo plus tarde.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Adder un suggestion de clave de recuperation

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Error 500
server-error-description = Guai, qualcosa ha fallite hic. Nos ha recipite notification e va reparar le problema.
server-error-home-button = Initio
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Error de servitor

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Error:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Validation del accesso…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Error de confirmation
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Ligamine de confirmation expirate
signin-link-expired-message-2 = Le ligamine que tu cliccava ha expirate o ha jam essite usate.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Error de confirmation del accesso
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Confirmation de accesso

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Insere tu contrasigno
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Aperir session
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Eliger un methodo de accesso
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Insere tu contrasigno <span>pro tu { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Initia a synchronisar
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Continuar a { $serviceName }
signin-subheader-without-logo-default = Passa a parametros de conto
signin-button = Aperir session
signin-header = Aperir session
signin-use-a-different-account-link = Usa un conto differente
signin-forgot-password-link = Contrasigno oblidate?
signin-password-button-label = Contrasigno
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.
signin-code-expired-error = Codice expirate. Reconnecte te.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Alco errate eveniva. Per favor accede de novo.
signin-account-locked-banner-heading = Reinitialisa tu contrasigno
signin-account-locked-banner-description = Nos blocava tu conto pro tener lo secur ab activitate suspecte..
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Reinitialisa tu contrasigno pro acceder.

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Il manca characteres in le ligamine sur le qual tu ha cliccate. Pote esser que tu programma de e-mail lo ha corrumpite. Copia minutiosemente le adresse, e tenta de novo.
report-signin-header = Reportar un apertura de session non autorisate?
report-signin-body = Tu ha recipite un message sur un tentativa de accesso a tu conto. Vole tu reportar iste activitate como suspecte?
report-signin-submit-button = Reporto de activitate
report-signin-support-link = Proque occurre isto?
report-signin-error = Desolate. Il ha habite un problema durante le invio de tu reporto.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Reportar accesso non autorisate
signin-bounced-header = Regrettabilemente, tu conto ha essite blocate.
# $email (string) - The user's email.
signin-bounced-message = Le message de confirmation que nos ha inviate a { $email } ha essite retornate e nos ha blocate tu conto a fin de proteger tu datos { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Si isto es un adresse email valide, <linkExternal>face lo nos saper</linkExternal> e nos pote adjutar te a disblocar tu conto.
signin-bounced-create-new-account = Non possede tu plus iste adresse de e-mail? Crea un nove conto
back = Retro
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Conto blocate

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Completar accesso
signin-passkey-fallback-heading = Insere tu contrasigno pro synchronisar
signin-passkey-fallback-body = Pro mantener tu datos secur, tu debe inserer tu contrasigno quando tu usa iste clave-contrasigno.
signin-passkey-fallback-password-label = Contrasigno
signin-passkey-fallback-continue = Continuar
signin-passkey-fallback-forgot-password-link = Contrasigno oblidate?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Contrasigno necessari sur iste apparato
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Iste navigator o apparato non pote usar tu clave-contrasigno pro acceder pro synchronisar si sol.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Tu clave-contrasigno non poteva disblocar le synchronisation
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Alco errate eveniva, assi tu besoniara tu contrasigno iste vice
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Pro saper plus
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Insere tu contrasigno pro synchronisar

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Insere le codice de confirmation
signin-passwordless-code-subheading = Le authentication emplea solo un sol passo quando tu usa iste codice.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Insere le codice inviate a <email>{ $email }</email> in { $expirationMinutes } minuta.
       *[other] Insere le codice inviate a <email>{ $email }</email> in { $expirationMinutes } minutas.
    }
signin-passwordless-code-input-label-v2 = Insere le codice de 6 digitos
signin-passwordless-code-confirm-button = Confirmar
signin-passwordless-code-required-error = Codice de confirmation necessari
signin-passwordless-code-expired = Codice expirate?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Inviar nove codice in { $seconds } secunda
       *[other] Inviar nove codice in { $seconds } secundas
    }
signin-passwordless-code-resend-link = Inviar per email nove codice.
signin-passwordless-code-resend-error = Alco errate eveniva. Un nove codice non pote esser inviate.
signin-passwordless-code-other-account-link = Usa un conto differente

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Le inscription emplea un sol passo quando tu usa iste codice.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Le authentication a duo passos es activate sur tu conto. Accede con tu contrasigno.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Accesso con invio codice per e-mail
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Inscription con invio codice per e-mail

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Aperir session
signin-recovery-method-subheader = Selige un methodo de recuperation
signin-recovery-method-details = Que nos verifica que il es tu que usa tu methodos de recuperation.
signin-recovery-method-phone = Telephono de recuperation
signin-recovery-method-code-v2 = Codices de authentication de reserva
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } codice restante
       *[other] { $numBackupCodes } codices restante
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Il habeva un problema inviante un codices a tu telephono de recuperation
signin-recovery-method-send-code-error-description = Retenta plus tarde o usa tu codices de authentication de reserva.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Accesso con un methodo de recuperation

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Aperir session
signin-recovery-code-sub-heading = Insere codice de authentication de reserva
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Insere un del codices monouso que tu salvava quando tu configurava le authentication a duo passos.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Insere le codice de 10 characteres
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Confirmar
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Usa le telephono de recuperation
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Es tu blocate?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Codice de authentication de reserva necessari
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Il habeva un problema inviante un codices a tu telephono de recuperation
signin-recovery-code-use-phone-failure-description = Retenta plus tarde.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Accesso con un codice de salveguarda

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Aperir session
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Insere le codice de recuperation
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Un codice de sex cifras era inviate  al numero di telephono finiente con <span>{ $lastFourPhoneDigits }</span> per message SMS. Iste codice expira post 5 minutas. Non comparti iste codice con alcuno.
signin-recovery-phone-input-label = Insere le codice de 6 digitos
signin-recovery-phone-code-submit-button = Confirmar
signin-recovery-phone-resend-code-button = Reinviar le codice
signin-recovery-phone-resend-success = Codice inviate
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Es tu blocate?
signin-recovery-phone-send-code-error-heading = Il ha habite un problema inviante un codice.
signin-recovery-phone-code-verification-error-heading = Il ha habite un problema verificante tu codice.
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Retenta plus tarde.
signin-recovery-phone-invalid-code-error-description = Le codice non es valide o ha expirate.
signin-recovery-phone-invalid-code-error-link = Usar in vice codice de authentication de salvamento?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Apertura session correcte. Limites pote esser applicate si tu usa tu numero de recuperation ancora.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Accesso con telephono de recuperation

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Gratias pro tu vigilantia
signin-reported-message = Nostre equipa recipeva tu nota. Iste reportos nos adjuta a luctar contra le intrusos.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Accesso reportate

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Insere codice de confirmation<span> pro tu { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Insere in 5 minutas le codice inviate a <email>{ $email }</email>.
signin-token-code-input-label-v2 = Insere le codice de 6 cifras
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Confirmar
signin-token-code-code-expired = Codice expirate?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Inviar per email nove codice.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Inviar nove codice in { $seconds } secunda
       *[other] Inviar nove codice in { $seconds } secundas
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Il es necesse codice de confirmation
signin-token-code-resend-error = Alco errate eveniva. Un nove codice non pote esser inviate.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Confirmar accesso con invio codice per e-mail

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Aperir session
signin-totp-code-subheader-v2 = Insere le codice de authentication a duo passos
signin-totp-code-instruction-v4 = Verifica tu <strong>app de authentication</strong> pro confirmar tu authentication.
signin-totp-code-input-label-v4 = Insere le codice de 6 digitos
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Perque te es demandate de authenticar te?
signin-totp-code-aal-banner-content = Tu ha configurate authentication a duo passos sur tu conto, ma ancora tu non ha habeva accedite con un codice sur iste apparato.
signin-totp-code-aal-sign-out = Disconnecter iste apparato
signin-totp-code-aal-sign-out-error = Desolate, problema durante tu disconnexion
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Confirmar
signin-totp-code-other-account-link = Usa un conto differente
signin-totp-code-recovery-code-link = Problemas a inserer le codice?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Codice de authentication requirite
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Accesso con authentication a duo passos

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Autorisar iste apertura de session
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Controla tu e-mail pro le codice de autorisation inviate a { $email }.
signin-unblock-code-input = Insere le codice de autorisation
signin-unblock-submit-button = Continuar
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Es necessari un codice de autorisation
signin-unblock-code-incorrect-length = Le codice de autorisation debe continer 8 characteres
signin-unblock-code-incorrect-format-2 = Le codice de autorisation solo pote continer litteras o numeros
signin-unblock-resend-code-button = Non in le cassa de entrata, ni in le dossier de spam? Reinviar
signin-unblock-support-link = Perque isto eveni?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Autorisar iste accesso

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Confirma tu email
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Insere codice de confirmation<span> pro tu { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Insere in 5 minutas le codice inviate a <email>{ $email }</email>.
confirm-signup-code-input-label = Insere le codice de 6 cifras
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Confirmar
confirm-signup-code-sync-button = Comencia a synchronisar
confirm-signup-code-code-expired = Codice expirate?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Inviar nove codice per email.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Inviar nove codice in { $seconds } secunda
       *[other] Inviar nove codice in { $seconds } secundas
    }
confirm-signup-code-success-alert = Conto confirmate con successo
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Codice de confirmation requirite
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } tentara inviar te retro pro usar un alias email post que tu accede.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Crear un contrasigno
signup-relay-info = Un contrasigno es necesse pro gerer in modo secur tu alias de posta electronic e acceder al instrumentos de securitate de { -brand-mozilla }.
signup-sync-info = Synchronisa tu contrasignos, marcapaginas e altero ubique tu usa { -brand-firefox }.
signup-sync-info-with-payment = Synchronisa tu contrasignos, methodos de pagamento, marcapaginas e altero ubique tu usa { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Cambiar email
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Crea tu conto

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synchronisation active
signup-confirmed-sync-success-banner = { -product-mozilla-account } confirmate
signup-confirmed-sync-button = Comenciar a navigar
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Tu contrasignos, methodos de pagamento, adresses, marcapaginas, chronologia, e plus pote synchronisar se ubique tu usa { -brand-firefox }.
signup-confirmed-sync-description-v2 = Tu contrasignos, adresses, marcapaginas, chronologia, e plus pote synchronisar se ubique tu usa { -brand-firefox }.
signup-confirmed-sync-add-device-link = Adder un altere apparato
signup-confirmed-sync-manage-sync-button = Gerer synchronisation
signup-confirmed-sync-set-password-success-banner = Contrasigno de synchronisation create
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synchronisation active

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Actualisation de { -brand-firefox } necessari
update-firefox-description = Tu { -product-mozilla-account } usa le functionalitates que non es supportate in tu version de { -brand-firefox }. Discarga e installa le ultime version de { -brand-firefox } pro continuar.
update-firefox-download-button = Discargar ultime version
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Actualisation de { -brand-firefox } necessari
