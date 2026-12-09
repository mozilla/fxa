# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Ein neuer Code wurde an Ihre E-Mail-Adresse gesendet.
resend-link-success-banner-heading = Ein neuer Link wurde an Ihre E-Mail-Adresse gesendet.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Fügen Sie { $accountsEmail } zu Ihren Kontakten hinzu, damit die E-Mail problemlos zugestellt wird.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Zurück
button-back-title = Zurück

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Herunterladen und fortfahren
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Beim Herunterladen Ihres Kontowiederherstellungsschlüssels ist ein Fehler aufgetreten.

## ButtonPasskeySignin

button-passkey-signin = Mit Zugangsschlüssel anmelden
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Sichere Anmeldung…

## Dark mode toggle

dark-mode-toggle-light = Hell
dark-mode-toggle-dark = Dunkel
dark-mode-toggle-system = System
dark-mode-toggle-label = Theme umschalten

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Heruntergeladen
datablock-copy =
    .message = Kopiert
datablock-print =
    .message = Gedruckt

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Code kopiert
       *[other] Codes kopiert
    }
datablock-download-success =
    { $count ->
        [one] Code heruntergeladen
       *[other] Codes heruntergeladen
    }
datablock-print-success =
    { $count ->
        [one] Code gedruckt
       *[other] Codes gedruckt
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopiert

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (geschätzt)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (geschätzt)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (geschätzt)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (geschätzt)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Standort unbekannt
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } auf { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } auf { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-Adresse: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Holen Sie sich { -brand-firefox }, egal wo Sie sind
firefox-promo-banner-mobile-description = Synchronisieren Sie Ihre Tabs, Lesezeichen und Passwörter auf allen Ihren Geräten. Außerdem bleibt alles sicher verschlüsselt.
firefox-promo-banner-mobile-cta = Ein Gerät verbinden
firefox-promo-banner-switch-heading = Schnell zu wechseln. Einfache Eingewöhnung.
firefox-promo-banner-switch-description = Wenn Sie zu { -brand-firefox } wechseln, können Sie Ihre Lesezeichen, Passwörter, Chronik und mehr mitnehmen, damit Sie nahtlos weiter surfen können.
firefox-promo-banner-switch-cta = Zu { -brand-firefox } wechseln

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Fußbereich
# Link to the Mozilla accounts help site
footer-help-link = Hilfe
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Sprache und Theme
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Sprache
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Theme
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Theme

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Passwort
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Passwort wiederholen
form-password-with-inline-criteria-signup-submit-button = Konto erstellen
form-password-with-inline-criteria-reset-new-password =
    .label = Neues Passwort
form-password-with-inline-criteria-confirm-password =
    .label = Passwort bestätigen
form-password-with-inline-criteria-reset-submit-button = Neues Passwort erstellen
form-password-with-inline-criteria-old-password-label =
    .label = Altes Passwort
form-password-with-inline-criteria-change-password-submit-button = Passwort ändern
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Passwort
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Passwort wiederholen
form-password-with-inline-criteria-set-password-submit-button = Mit Synchronisierung beginnen
form-password-with-inline-criteria-match-error = Passwörter stimmen nicht überein
form-password-with-inline-criteria-sr-too-short-message = Das Passwort muss mindestens 8 Zeichen enthalten.
form-password-with-inline-criteria-sr-not-email-message = Das Passwort darf nicht Ihre E-Mail-Adresse enthalten.
form-password-with-inline-criteria-sr-not-common-message = Das Passwort darf kein häufig verwendetes Passwort sein.
form-password-with-inline-criteria-sr-requirements-met = Das eingegebene Passwort berücksichtigt alle Passwortanforderungen.
form-password-with-inline-criteria-sr-passwords-match = Eingegebene Passwörter stimmen überein.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Dieses Feld ist erforderlich

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Geben Sie den { $codeLength }-stelligen Code ein, um fortzufahren
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Geben Sie den { $codeLength }-stelligen Code ein, um fortzufahren
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-Kontowiederherstellungsschlüssel
get-data-trio-title-backup-verification-codes = Sicherungs-Authentifizierungscodes
get-data-trio-download-2 =
    .aria-label = Herunterladen
    .title = Herunterladen
get-data-trio-copy-2 =
    .aria-label = Kopieren
    .title = Kopieren
get-data-trio-print-2 =
    .aria-label = Drucken
    .title = Drucken

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Warnung
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Achtung
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Warnung
authenticator-app-aria-label =
    .aria-label = Authentifikations-Anwendung
backup-codes-icon-aria-label-v2 =
    .aria-label = Sicherungs-Authentifizierungscodes aktiviert
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Sicherungs-Authentifizierungscodes deaktiviert
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Wiederherstellungs-SMS aktiviert
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Wiederherstellungs-SMS deaktiviert
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanadische Flagge
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Häkchen
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Erfolgreich
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Aktiviert
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Chevron rechts
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Nachricht schließen
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Code
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Bearbeiten
error-icon-aria-label =
    .aria-label = Fehler
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Information
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Flagge der USA
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Wird geladen
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Zugangsschlüssel
hearts-broken-image-aria-label =
    .aria-label = Ein Computer und ein Mobiltelefon mit jeweils einem Bild eines gebrochenen Herzens
hearts-verified-image-aria-label =
    .aria-label = Ein Computer und ein Mobiltelefon und ein Tablet mit jeweils einem pulsierenden Herzen
signin-recovery-code-image-description =
    .aria-label = Dokument, das verborgenen Text enthält.
signin-totp-code-image-label =
    .aria-label = Ein Gerät mit einem versteckten 6-stelligen Code.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Illustration für einen Kontowiederherstellungsschlüssel.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustration für einen Kontowiederherstellungsschlüssel.
password-image-aria-label =
    .aria-label = Eine Illustration der Eingabe eines Passworts.
lightbulb-aria-label =
    .aria-label = Illustration für das Erstellen eines Speicherhinweises.
email-code-image-aria-label =
    .aria-label = Illustration für eine E-Mail mit einem Code.
recovery-phone-image-description =
    .aria-label = Mobilgerät, das einen Code per Textnachricht erhält.
recovery-phone-code-image-description =
    .aria-label = Code auf einem Mobilgerät empfangen.
backup-recovery-phone-image-aria-label =
    .aria-label = SMS-fähiges Mobilgerät
backup-authentication-codes-image-aria-label =
    .aria-label = Gerätebildschirm mit Codes
sync-clouds-image-aria-label =
    .aria-label = Wolken mit einem Sync-Symbol
confetti-falling-image-aria-label =
    .aria-label = Animiertes fallendes Konfetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-Fenster mit einem runden Abzeichen mit einem grünen Häkchen und „VPN“, das anzeigt, dass das VPN aktiv ist.
sync-devices-image-aria-label =
    .aria-label = Ein Desktop-Browser-Fenster und ein Mobiltelefon, beide synchronisieren sich, und das Maskottchen { -brand-firefox } daneben
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-Logo
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustration für eine erfolgreiche Passwortänderung.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Sie sind bei { -brand-firefox } angemeldet.
inline-recovery-key-setup-create-header = Sichern Sie Ihr Konto
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Haben Sie eine Minute Zeit, um Ihre Daten zu schützen?
inline-recovery-key-setup-info = Erstellen Sie einen Kontowiederherstellungsschlüssel, damit Sie Ihre synchronisierten Surf-Daten wiederherstellen können, wenn Sie jemals Ihr Passwort vergessen haben.
inline-recovery-key-setup-start-button = Kontowiederherstellungsschlüssel erstellen
inline-recovery-key-setup-later-button = Später

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Passwort verbergen
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Passwort anzeigen
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Ihr Passwort ist derzeit auf dem Bildschirm sichtbar.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Ihr Passwort ist derzeit versteckt.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Ihr Passwort ist jetzt auf dem Bildschirm sichtbar.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Ihr Passwort ist jetzt versteckt.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Land auswählen
input-phone-number-enter-number = Telefonnummer eingeben
input-phone-number-country-united-states = Vereinigte Staaten
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Link zum Zurücksetzen des Passworts beschädigt
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Bestätigungslink beschädigt
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Link beschädigt
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Meldelink beschädigt
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Der Link, den Sie angeklickt haben, war unvollständig und könnte durch Ihr E-Mail-Programm beschädigt worden sein. Achten Sie darauf, dass die Adresse korrekt kopiert wird und versuchen Sie es erneut.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Neuen Link erhalten

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Kennen Sie Ihr Passwort noch?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Haben Sie einen Zugangsschlüssel oder kennen Sie Ihr Passwort?
# link navigates to the sign in page
remember-password-signin-link = Anmelden

## Locale Toggle Component

locale-toggle-select-label = Sprache auswählen
locale-toggle-browser-default = Browser-Standard
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Fehlerhafte Anfrage
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Ungültige Anfrage

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Kopplung in der App abschließen
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Diese Seite schließen
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tippen Sie auf das <b>App-Menü</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Melden Sie sich an</b> und scannen Sie anschließend den Code
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Weitere Informationen

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Wählen Sie ein starkes Passwort, das Sie auf anderen Websites nicht verwendet haben. Stellen Sie sicher, dass es die Sicherheitsanforderungen erfüllt:
password-strength-short-instruction = Wählen Sie ein starkes Passwort:
password-strength-inline-min-length = Mindestens 8 Zeichen
password-strength-inline-not-email = Nicht Ihre E-Mail-Adresse
password-strength-inline-not-common = Kein häufig verwendetes Passwort
password-strength-inline-confirmed-must-match = Bestätigung stimmt mit neuem Passwort überein
password-strength-inline-passwords-match = Passwörter stimmen überein

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Ihr Smartphone. Ihre Regeln.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Machen Sie da weiter, wo Sie aufgehört haben, egal wo Sie sind
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Ihre Tabs und mehr auf Ihrem Smartphone
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Der Browser, dem Sie vertrauen, auch auf dem Smartphone
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Gleicher { -brand-firefox }. Anderer Bildschirm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Ihre Privatsphäre sollte hier nicht aufhören
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Mehr Privatsphäre beim Surfen
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Weniger Ablenkung würde Ihrem Smartphone guttun
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Entspannter surfen – auch unterwegs
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Zum Herunterladen der App für Mobilgeräte scannen
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-Code zum Herunterladen der mobilen { -brand-firefox }-App. Positionieren Sie die Kamera Ihres Telefons in der unteren rechten Ecke des Bildschirms, um ihn zu scannen.

## Notification Promo Banner component

account-recovery-notification-cta = Erstellen
account-recovery-notification-header-value = Verlieren Sie nicht Ihre Daten, wenn Sie Ihr Passwort vergessen
account-recovery-notification-header-description = Erstellen Sie einen Kontowiederherstellungsschlüssel, um Ihre synchronisierten Surf-Daten wiederherzustellen, wenn Sie jemals Ihr Passwort vergessen sollten.
recovery-phone-promo-cta = Telefonnummer zur Wiederherstellung hinzufügen
recovery-phone-promo-heading = Schützen Sie Ihr Konto mit einer Telefonnummer zur Wiederherstellung
recovery-phone-promo-description = Jetzt können Sie sich mit einem Einmal-Passwort per SMS anmelden, wenn Sie Ihre Zwei-Schritt-Authentifizierungs-App nicht verwenden können.
recovery-phone-promo-info-link = Weitere Informationen zur Wiederherstellung und zum Risiko des SIM-Swaps
promo-banner-dismiss-button =
    .aria-label = Banner schließen

## Ready component

ready-complete-set-up-instruction = Vervollständigen Sie die Einrichtung, indem Sie Ihr neues Passwort auf Ihren anderen { -brand-firefox }-Geräten eingeben.
manage-your-account-button = Benutzerkonto verwalten
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Sie können jetzt { $serviceName } verwenden
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Sie können jetzt die Kontoeinstellungen verwenden
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Ihr Konto ist bereit!
ready-continue = Weiter
sign-in-complete-header = Anmeldung bestätigt
sign-up-complete-header = Konto bestätigt
primary-email-verified-header = Primär-E-Mail-Adresse bestätigt
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Anmeldung bestätigt
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Konto bestätigt
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primär-E-Mail-Adresse bestätigt

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Orte zum Speichern Ihres Schlüssels:
flow-recovery-key-download-storage-ideas-folder-v2 = Ordner auf sicherem Gerät
flow-recovery-key-download-storage-ideas-cloud = Vertrauenswürdiger Cloud-Speicher
flow-recovery-key-download-storage-ideas-print-v2 = Gedruckte Kopie
flow-recovery-key-download-storage-ideas-pwd-manager = Passwortverwaltung

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Fügen Sie einen Hinweis hinzu, der Ihnen beim Finden Ihres Schlüssels hilft
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Dieser Hinweis sollte Ihnen dabei helfen, sich zu merken, wo Sie Ihren Kontowiederherstellungsschlüssel gespeichert haben. Wir können den Hinweis anzeigen, wenn Sie das Passwort zurücksetzen, um Ihre Daten wiederherzustellen.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Geben Sie einen Hinweis ein (optional)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Abschließen
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Der Hinweis muss weniger als 255 Zeichen enthalten.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Der Hinweis darf keine unsicheren Unicode-Zeichen enthalten. Nur Buchstaben, Zahlen, Satzzeichen und Symbole sind erlaubt.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Warnung
password-reset-chevron-expanded = Warnung einklappen
password-reset-chevron-collapsed = Warnung ausklappen
password-reset-warning-review-sign-in-options = Überprüfen Sie die Anmeldeoptionen, um die Browser-Daten zu behalten
password-reset-warning-have-key = Haben Sie einen Kontowiederherstellungsschlüssel?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Verwenden Sie ihn, um Ihr Passwort zurückzusetzen und Ihre Browser-Daten zu behalten
password-reset-warning-signed-in-device = Sind Sie noch auf einem anderen Gerät angemeldet?
password-reset-warning-signed-in-device-description = Möglicherweise sind Ihre Browser-Daten noch verfügbar. Setzen Sie Ihr Passwort zurück und melden Sie sich auf dem Gerät an, um Ihre Daten wiederherzustellen und zu synchronisieren.
password-reset-warning-restore-data-link = Erfahren Sie, wie Sie Browser-Daten von einem angemeldeten Gerät wiederherstellen
password-reset-warning-new-device = Verwenden Sie ein neues Gerät, können aber nicht auf Ihre alten zugreifen?
password-reset-warning-new-device-description = Nachdem Sie Ihr Passwort zurückgesetzt haben, sind verschlüsselte Browser-Daten auf den Servern von { -brand-firefox } auf diesem Gerät nicht mehr verfügbar.

## Alert Bar

alert-bar-close-message = Nachricht schließen

## User's avatar

avatar-your-avatar =
    .alt = Ihr Avatar
avatar-default-avatar =
    .alt = Standard-Avatar

##

bento-menu-title-3 = { -brand-mozilla }-Produkte
bento-menu-tagline = Weitere { -brand-mozilla }-Produkte, die Ihre Privatsphäre schützen
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } Browser für Desktop
bento-menu-firefox-mobile = { -brand-firefox } Browser für Mobilgeräte
bento-menu-made-by-mozilla = Entwickelt von { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Holen Sie sich { -brand-firefox } auf Ihr Mobilgerät oder Tablet
connect-another-find-fx-mobile-2 = Finden Sie { -brand-firefox } im { -google-play } und { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Laden Sie { -brand-firefox } auf { -google-play } herunter
connect-another-app-store-image-3 =
    .alt = Laden Sie { -brand-firefox } im { -app-store } herunter

## Connected services section

cs-heading = Verbundene Dienste
cs-description = Alles, was Sie verwenden und wo Sie angemeldet sind.
cs-cannot-refresh =
    Beim Aktualisieren der Liste verbundener Dienste ist ein Problem
    aufgetreten.
cs-cannot-disconnect = Client nicht gefunden, Verbindung kann nicht getrennt werden
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Von { $service } abgemeldet
cs-refresh-button =
    .title = Verbundene Dienste aktualisieren
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Ein Gerät verbinden
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Fehlende oder doppelte Elemente?
cs-disconnect-sync-heading = Von Sync trennen

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = Ihre Surf-Daten verbleiben auf <span>{ $device }</span>, werden aber nicht mehr mit Ihrem Konto synchronisiert.
cs-disconnect-sync-reason-3 = Was ist der Hauptgrund für das Trennen von <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Das Gerät ist:
cs-disconnect-sync-opt-suspicious = Verdächtig
cs-disconnect-sync-opt-lost = Verloren oder gestohlen
cs-disconnect-sync-opt-old = Alt oder ersetzt
cs-disconnect-sync-opt-duplicate = Doppelt
cs-disconnect-sync-opt-not-say = Keine Angabe

##

cs-disconnect-advice-confirm = Ok, verstanden
cs-disconnect-lost-advice-heading = Verlorenes oder gestohlenes Gerät getrennt
cs-disconnect-lost-advice-content-3 = Da Ihr Gerät verloren ging oder gestohlen wurde, sollten Sie zum Schutz Ihrer Daten Ihr { -product-mozilla-account }-Passwort in Ihren Kontoeinstellungen ändern. Sie sollten sich auch bei Ihrem Gerätehersteller darüber informieren, wie Sie Ihre Daten per Fernzugriff löschen können.
cs-disconnect-suspicious-advice-heading = Verdächtiges Gerät getrennt
cs-disconnect-suspicious-advice-content-2 = Wenn das getrennte Gerät wirklich verdächtig ist, sollten Sie zum Schutz Ihrer Daten Ihr { -product-mozilla-account }-Passwort in Ihren Kontoeinstellungen ändern. Sie sollten auch alle anderen Passwörter, die Sie in { -brand-firefox } gespeichert haben, ändern, indem Sie about:logins in die Adressleiste eingeben.
cs-sign-out-button = Abmelden

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Integriertes VPN von { -brand-firefox }

## Data collection section

dc-heading = Datenerfassung und -nutzung
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-Browser
dc-subheader-content-2 = { -product-mozilla-accounts } erlauben, technische und Interaktionsdaten an { -brand-mozilla } zu senden.
dc-subheader-ff-content = Um die Einstellungen zu technischen und Interaktionsdaten Ihres { -brand-firefox }-Browsers zu überprüfen oder zu aktualisieren, öffnen Sie die { -brand-firefox }-Einstellungen und gehen Sie zu Datenschutz und Sicherheit.
dc-opt-out-success-2 = Widerspruch erfolgreich. { -product-mozilla-accounts } sendet keine technischen oder Interaktionsdaten an { -brand-mozilla }.
dc-opt-in-success-2 = Vielen Dank! Die Weitergabe dieser Daten hilft uns, { -product-mozilla-accounts } zu verbessern.
dc-opt-in-out-error-2 = Entschuldigung, beim Ändern Ihrer Präferenzen zur Datensammlung ist ein Fehler aufgetreten.
dc-learn-more = Weitere Informationen

## Synced data row

dc-subheader-synced-data = Synchronisierte Daten
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Löschen Sie synchronisierte Daten, die auf { -brand-mozilla }s Servern gespeichert sind. Dadurch werden weder automatisch Daten auf Ihren Geräten gelöscht noch wird die Synchronisation deaktiviert. Um zu verwalten, was auf diesem Gerät synchronisiert wird, <accountSettingsLink>gehen Sie in den { -brand-firefox }-Einstellungen zu Konto und Synchronisierung</accountSettingsLink>.
dc-synced-data-delete-button = Synchronisierte Daten löschen
drop-down-menu-title-2 = { -product-mozilla-account }-Menü
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Angemeldet als
drop-down-menu-sign-out = Abmelden
drop-down-menu-sign-out-error-2 = Beim Abmelden ist ein Fehler aufgetreten.

## Flow Container

flow-container-back = Zurück

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Schritt 1 von 2
delete-sync-data-confirm-pwd-heading = Geben Sie Ihr Passwort aus Sicherheitsgründen erneut ein
delete-sync-data-confirm-pwd-input-label = Geben Sie Ihr Passwort ein
delete-sync-data-confirm-pwd-submit-button = Weiter

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Schritt 2 von 2
delete-sync-data-heading = Synchronisierte Daten löschen?
delete-sync-data-content = Dadurch werden Ihre synchronisierten Daten von den Servern von { -brand-mozilla } gelöscht, nicht jedoch von Ihren Geräten. Ist die Synchronisierung aktiviert, werden Ihre Daten erneut mit den Servern von { -brand-mozilla } synchronisiert. Auf allen Geräten, auf denen Sie angemeldet sind, wird die Synchronisierung fortgesetzt.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (dieses Gerät)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Unbekanntes Gerät
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Abmelden, um die Synchronisierung zu beenden
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Abmelden
delete-sync-data-cancel = Abbrechen
delete-sync-data-delete = Löschen
delete-sync-data-delete-and-sign-out = Löschen und abmelden

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Geben Sie Ihr Passwort aus Sicherheitsgründen erneut ein
flow-recovery-key-confirm-pwd-input-label = Geben Sie Ihr Passwort ein
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Kontowiederherstellungsschlüssel erstellen
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Neuen Kontowiederherstellungsschlüssel erzeugen

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Kontowiederherstellungsschlüssel erstellt – Jetzt herunterladen und speichern
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Mit diesem Schlüssel können Sie Ihre Daten wiederherstellen, wenn Sie Ihr Passwort vergessen. Laden Sie ihn jetzt herunter und speichern Sie ihn an einem Ort, an den Sie sich erinnern können – Sie können später nicht zu dieser Seite zurückkehren.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Weiter ohne Download

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Kontowiederherstellungsschlüssel erstellt

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Erstellen Sie einen Kontowiederherstellungsschlüssel für den Fall, dass Sie Ihr Passwort vergessen
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Ändern Sie Ihren Kontowiederherstellungsschlüssel
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Wir verschlüsseln Surf-Daten – Passwörter, Lesezeichen und mehr. Das ist hervorragend für die Privatsphäre, aber Sie können Ihre Daten verlieren, wenn Sie Ihr Passwort vergessen.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Deshalb ist das Erstellen eines Kontowiederherstellungsschlüssels so wichtig – Sie können ihn zum Wiederherstellen Ihrer Daten verwenden.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Los geht’s
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Abbrechen

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Verbinden Sie sich mit Ihrer Authentifizierungs-App
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Schritt 1:</strong> Scannen Sie diesen QR-Code mit einer Authentifizierungs-App wie Duo oder Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-Code zum Einrichten der Zwei-Schritt-Authentifizierung. Scannen Sie ihn oder wählen Sie „Lässt sich der QR-Code nicht scannen?“, um stattdessen einen Einrichtungs-Geheimschlüssel zu erhalten.
flow-setup-2fa-cant-scan-qr-button = Lässt sich der QR-Code nicht scannen?
flow-setup-2fa-manual-key-heading = Code manuell eingeben
flow-setup-2fa-manual-key-instruction = <strong>Schritt 1:</strong> Geben Sie diesen Code in Ihrer bevorzugten Authentifizierungs-App ein.
flow-setup-2fa-scan-qr-instead-button = Stattdessen QR-Code scannen?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Weitere Informationen über Authentifizierungs-Apps
flow-setup-2fa-button = Weiter
flow-setup-2fa-step-2-instruction = <strong>Schritt 2:</strong> Geben Sie den Code aus Ihrer Authentifizierungs-App ein.
flow-setup-2fa-input-label = 6-stelligen Code eingeben
flow-setup-2fa-code-error = Ungültiger oder abgelaufener Code. Überprüfen Sie Ihre Authentifizierungs-App und versuchen Sie es erneut.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Wählen Sie eine Kontowiederherstellungsmethode
flow-setup-2fa-backup-choice-description = Hiermit können Sie sich anmelden, wenn Sie nicht auf Ihr Mobilgerät oder die Authentifizierungs-App zugreifen können.
flow-setup-2fa-backup-choice-phone-title = Telefonnummer zur Kontowiederherstellung
flow-setup-2fa-backup-choice-phone-badge = Am einfachsten
flow-setup-2fa-backup-choice-phone-info = Erhalten Sie einen Wiederherstellungscode per SMS. Derzeit in den USA und Kanada verfügbar.
flow-setup-2fa-backup-choice-code-title = Sicherungs-Authentifizierungscodes
flow-setup-2fa-backup-choice-code-badge = Sicherste
flow-setup-2fa-backup-choice-code-info = Erstellen und speichern Sie Authentifizierungscodes zur einmaligen Verwendung.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Weitere Informationen über die Wiederherstellung und das Risiko des SIM-Swaps

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Sicherungs-Authentifizierungscode eingeben
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Bestätigen Sie, dass Sie Ihre Codes gespeichert haben, indem Sie einen eingeben. Ohne diese Codes können Sie sich möglicherweise nicht anmelden, wenn Sie nicht Ihre Authentifizierungs-App haben.
flow-setup-2fa-backup-code-confirm-code-input = 10-stelligen Code eingeben
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Abschließen

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Sicherungs-Authentifizierungscodes speichern
flow-setup-2fa-backup-code-dl-save-these-codes = Bewahren Sie diese an einem Ort auf, an den Sie sich erinnern werden. Wenn Sie keinen Zugriff auf Ihre Authentifizierungs-App haben, müssen Sie einen eingeben, um sich anzumelden.
flow-setup-2fa-backup-code-dl-button-continue = Weiter

##

flow-setup-2fa-inline-complete-success-banner = Zwei-Schritt-Authentifizierung aktiviert
flow-setup-2fa-inline-complete-success-banner-description = Um alle Ihre verbundenen Geräte zu schützen, sollten Sie sich überall abmelden, wo Sie dieses Konto verwenden, und sich mit Ihrer neuen Zwei-Schritt-Authentifizierung wieder anmelden.
flow-setup-2fa-inline-complete-backup-code = Sicherungs-Authentifizierungscodes
flow-setup-2fa-inline-complete-backup-phone = Telefonnummer zur Kontowiederherstellung
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } Code verbleibend
       *[other] { $count } Codes verbleibend
    }
flow-setup-2fa-inline-complete-backup-code-description = Dies ist die sicherste Wiederherstellungsmethode, wenn Sie sich mit Ihrem Mobilgerät oder der Authentifizierungs-App nicht anmelden können.
flow-setup-2fa-inline-complete-backup-phone-description = Dies ist die einfachste Wiederherstellungsmethode, wenn Sie sich mit Ihrer Authentifizierungs-App nicht anmelden können.
flow-setup-2fa-inline-complete-learn-more-link = Wie dies Ihr Konto schützt
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Weiter zu { $serviceName }
flow-setup-2fa-prompt-heading = Zwei-Schritt-Authentifizierung einrichten
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } erfordert, dass Sie die Zwei-Schritt-Authentifizierung einrichten, um Ihr Konto zu schützen.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Erfolgreich mit Zugangsschlüssel angemeldet
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } benötigt auch eine Zwei-Schritt-Authentifizierung für Ihren { -product-mozilla-account }. Nach der Einrichtung benötigen Sie diese nicht mehr, wenn Sie sich mit einem Zugangsschlüssel anmelden.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Sie können eine von <authenticationAppsLink>diesen Authentifizierungs-Apps</authenticationAppsLink> verwenden, um fortzufahren.
flow-setup-2fa-prompt-continue-button = Weiter

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Bestätigungscode eingeben
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Ein sechsstelliger Code wurde per SMS an <span>{ $phoneNumber }</span> gesendet. Dieser Code läuft nach 5 Minuten ab.
flow-setup-phone-confirm-code-input-label = 6-stelligen Code eingeben
flow-setup-phone-confirm-code-button = Bestätigen
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Code abgelaufen?
flow-setup-phone-confirm-code-resend-code-button = Code erneut senden
flow-setup-phone-confirm-code-resend-code-success = Code gesendet
flow-setup-phone-confirm-code-success-message-v2 = Telefonnummer zur Kontowiederherstellung hinzugefügt
flow-change-phone-confirm-code-success-message = Telefonnummer zur Kontowiederherstellung geändert
flow-setup-phone-submit-number-heading = Bestätigen Sie Ihre Telefonnummer
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Sie erhalten eine Textnachricht von { -brand-mozilla } mit einem Code, um Ihre Nummer zu verifizieren. Geben Sie diesen Code an niemanden weiter.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Die Telefonnummer zur Kontowiederherstellung ist nur in den USA und Kanada verfügbar. VoIP-Nummern und Telefonnummer-Masken werden nicht empfohlen.
flow-setup-phone-submit-number-legal = Indem Sie Ihre Nummer angeben, stimmen Sie zu, dass wir diese speichern; die Nummer wird nur zur Verifizierung Ihres Kontos verwendet. Es können Gebühren für Nachrichten und Datenübertragungen anfallen.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Code senden

## HeaderLockup component, the header in account settings

header-menu-open = Menü schließen
header-menu-closed = Menü Seitennavigation
header-back-to-top-link =
    .title = Zum Seitenanfang
header-back-to-settings-link =
    .title = Zurück zu den { -product-mozilla-account }-Einstellungen
header-title-2 = { -product-mozilla-account }
header-help = Hilfe

## Linked Accounts section

la-heading = Verknüpfte Konten
la-description = Sie haben den Zugriff auf folgende Konten genehmigt.
la-unlink-button = Verknüpfung aufheben
la-unlink-account-button = Verknüpfung aufheben
la-set-password-button = Passwort setzen
la-unlink-heading = Verknüpfung zu Drittanbieterkonto entfernen
la-unlink-content-3 = Möchten Sie die Verknüpfung Ihres Kontos wirklich aufheben? Durch das Aufheben der Verknüpfung Ihres Kontos werden Sie nicht automatisch von Ihren Verbundenen Diensten abgemeldet. Dazu müssen Sie sich manuell im Abschnitt „Verbundene Dienste“ abmelden.
la-unlink-content-4 = Bevor Sie die Verknüpfung Ihres Kontos aufheben, müssen Sie ein Passwort festlegen. Ohne Passwort gibt es keine Möglichkeit, sich anzumelden, nachdem Sie die Verknüpfung Ihres Kontos aufgehoben haben.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Schließen
modal-cancel-button = Abbrechen
modal-default-confirm-button = Bestätigen

## ModalMfaProtected

modal-mfa-protected-title = Bestätigungscode eingeben
modal-mfa-protected-subtitle = Helfen Sie uns, sicherzustellen, dass tatsächlich Sie selbst Ihre Kontodaten ändern
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Geben Sie innerhalb von { $expirationTime } Minute den Code ein, der an <email>{ $email }</email> gesendet wurde.
       *[other] Geben Sie innerhalb von { $expirationTime } Minuten den Code ein, der an <email>{ $email }</email> gesendet wurde.
    }
modal-mfa-protected-input-label = 6-stelligen Code eingeben
modal-mfa-protected-cancel-button = Abbrechen
modal-mfa-protected-confirm-button = Bestätigen
modal-mfa-protected-code-expired = Code abgelaufen?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Neuen Code per E-Mail senden.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Die Uhrzeit Ihres Geräts stimmt nicht. Korrigieren Sie Datum und Uhrzeit auf Ihrem Gerät und versuchen Sie es erneut.

## Modal Verify Session

mvs-verify-your-email-2 = Ihre E-Mail-Adresse bestätigen
mvs-enter-verification-code-2 = Geben Sie Ihren Bestätigungscode ein
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Bitte geben Sie innerhalb von fünf Minuten den Bestätigungscode ein, der an <email>{ $email }</email> gesendet wurde.
msv-cancel-button = Abbrechen
msv-submit-button-2 = Bestätigen

## Settings Nav

nav-settings = Einstellungen
nav-profile = Profil
nav-security = Sicherheit
nav-connected-services = Verbundene Dienste
nav-data-collection = Datenerfassung und -nutzung
nav-paid-subs = Bezahlte Abonnements
nav-email-prefs = E-Mail-Einstellungen

## Page2faChange

page-2fa-change-title = Zwei-Schritt-Authentifizierung ändern
page-2fa-change-success = Die Zwei-Schritt-Authentifizierung wurde aktualisiert.
page-2fa-change-success-additional-message = Um alle Ihre verbundenen Geräte zu schützen, sollten Sie sich überall abmelden, wo Sie dieses Konto verwenden, und sich mit Ihrer neuen Zwei-Schritt-Authentifizierung wieder anmelden.
page-2fa-change-totpinfo-error = Beim Ersetzen Ihrer App für Zwei-Schritt-Authentifizierung ist ein Fehler aufgetreten. Versuchen Sie es später erneut.
page-2fa-change-qr-instruction = <strong>Schritt 1:</strong> Scannen Sie diesen QR-Code mit einer Authentifizierungs-App wie Duo oder Google Authenticator. Dies erstellt eine neue Verbindung, alle alten Verbindungen werden nicht mehr funktionieren.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Sicherungs-Authentifizierungscodes
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Beim Ersetzen Ihrer Sicherungs-Authentifizierungscodes ist ein Fehler aufgetreten.
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Beim Erstellen Ihrer Sicherungs-Authentifizierungscodes ist ein Problem aufgetreten
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Sicherungs-Authentifizierungscodes aktualisiert
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Sicherungs-Authentifizierungscodes erstellt
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Bewahren Sie diese an einem Ort auf, an den Sie sich erinnern werden. Ihre alten Codes werden ersetzt, nachdem Sie den nächsten Schritt abgeschlossen haben.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Bestätigen Sie, dass Sie Ihre Codes gespeichert haben, indem Sie einen eingeben. Ihre alten Sicherungs-Authentifizierungscodes werden deaktiviert, sobald dieser Schritt abgeschlossen ist.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Falscher Sicherungs-Authentifizierungscode

## Page2faSetup

page-2fa-setup-title = Zwei-Schritt-Authentifizierung
page-2fa-setup-totpinfo-error = Beim Einrichten der Zwei-Schritt-Authentifizierung ist ein Fehler aufgetreten. Versuchen Sie es später erneut.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Dieser Code ist nicht korrekt. Versuchen Sie es erneut.
page-2fa-setup-success = Zwei-Schritt-Authentifizierung wurde aktiviert
page-2fa-setup-success-additional-message = Um alle Ihre verbundenen Geräte zu schützen, sollten Sie sich überall abmelden, wo Sie dieses Konto verwenden, und sich mit Zwei-Schritt-Authentifizierung wieder anmelden.

## Avatar change page

avatar-page-title =
    .title = Profilbild
avatar-page-add-photo = Foto hinzufügen
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Foto aufnehmen
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Foto entfernen
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Foto erneut aufnehmen
avatar-page-cancel-button = Abbrechen
avatar-page-save-button = Speichern
avatar-page-saving-button = Wird gespeichert…
avatar-page-zoom-out-button =
    .title = Verkleinern
avatar-page-zoom-in-button =
    .title = Vergrößern
avatar-page-rotate-button =
    .title = Drehen
avatar-page-camera-error = Kamera konnte nicht initialisiert werden
avatar-page-new-avatar =
    .alt = Neues Profilbild
avatar-page-file-upload-error-3 = Beim Hochladen Ihres Profilbilds ist ein Fehler aufgetreten
avatar-page-delete-error-3 = Beim Löschen Ihres Profilbilds ist ein Fehler aufgetreten
avatar-page-image-too-large-error-2 = Die Grafikdatei ist zu groß, um hochgeladen zu werden.

## Password change page

pw-change-header =
    .title = Passwort ändern
pw-8-chars = Mindestens 8 Zeichen
pw-not-email = Nicht Ihre E-Mail-Adresse
pw-change-must-match = Neues Passwort stimmt mit Bestätigung überein
pw-commonly-used = Kein häufig verwendetes Passwort
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Schützen Sie sich – verwenden Sie je ein Passwort pro Website. Hier finden Sie weitere Tipps zum <linkExternal>Erstellen sicherer Passwörter</linkExternal>.
pw-change-cancel-button = Abbrechen
pw-change-save-button = Speichern
pw-change-forgot-password-link = Passwort vergessen?
pw-change-current-password =
    .label = Aktuelles Passwort eingeben
pw-change-new-password =
    .label = Neues Passwort eingeben
pw-change-confirm-password =
    .label = Neues Passwort bestätigen
pw-change-success-alert-2 = Passwort aktualisiert

## Password create page

pw-create-header =
    .title = Passwort erstellen
pw-create-success-alert-2 = Passwort gesetzt
pw-create-error-2 = Beim Setzen Ihres Passworts ist ein Fehler aufgetreten.

## Delete account page

delete-account-header =
    .title = Konto löschen
delete-account-step-1-2 = Schritt 1 von 2
delete-account-step-2-2 = Schritt 2 von 2
delete-account-confirm-title-4 = Sie haben möglicherweise Ihr { -product-mozilla-account } mit einem oder mehreren der folgenden { -brand-mozilla }-Produkte oder Dienste verbunden, mit denen Sie im Web sicher und produktiv sind:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox }-Daten werden synchronisiert
delete-account-product-firefox-addons = { -brand-firefox }-Add-ons
delete-account-acknowledge = Bitte bestätigen Sie, dass durch Löschung Ihres Kontos:
delete-account-chk-box-1-v4 =
    .label = Alle bezahlten Abonnements, die Sie haben, werden gekündigt
delete-account-chk-box-2 =
    .label = Sie gespeicherte Daten und Funktionen in { -brand-mozilla }-Produkten verlieren könnten
delete-account-chk-box-3 =
    .label = Ihre Daten möglicherweise nicht wiederhergestellt werden, wenn Sie das Konto mit dieser E-Mail-Adresse erneut aktivieren
delete-account-chk-box-4 =
    .label = Alle Erweiterungen und Themes, die Sie auf addons.mozilla.org veröffentlicht haben, werden gelöscht
delete-account-continue-button = Fortsetzen
delete-account-delete-button-passwordless = Konto löschen
delete-account-password-input =
    .label = Passwort eingeben
delete-account-cancel-button = Abbrechen
delete-account-delete-button-2 = Löschen

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Synchronisierte Daten löschen
delete-sync-data-back-button-title = Zurück zu den Einstellungen
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Ihre synchronisierten Daten wurden von den Servern von { -brand-mozilla } gelöscht.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Ihre synchronisierten Daten wurden von den Servern von { -brand-mozilla } gelöscht. Auf Geräten, auf denen Sie noch angemeldet sind, werden die Daten erneut synchronisiert.
delete-sync-data-error = Ihre synchronisierten Daten konnten nicht von den Servern von { -brand-mozilla } gelöscht werden. Versuchen Sie es später noch einmal.
delete-sync-data-sign-out-error = Ihre synchronisierten Daten wurden von den Servern von { -brand-mozilla } gelöscht. Auf einigen Geräten war die Abmeldung nicht möglich. Versuchen Sie es später noch einmal.

## Display name page

display-name-page-title =
    .title = Anzeigename
display-name-input =
    .label = Geben Sie den Anzeigenamen ein
submit-display-name = Speichern
cancel-display-name = Abbrechen
display-name-update-error-2 = Beim Aktualisieren Ihres Anzeigennamens ist ein Fehler aufgetreten.
display-name-success-alert-2 = Anzeigename aktualisiert

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Zugangsschlüssel wird erstellt…
page-passkey-add-follow-prompts = Befolgen Sie die Aufforderungen auf Ihrem Gerät.
page-passkey-add-cancel = Abbrechen

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Zugangsschlüssel erstellt
page-passkey-add-error-system-v2 = Beim Erstellen Ihres Zugangsschlüssels ist ein Problem aufgetreten. Versuchen Sie es später erneut.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Letzte Kontoaktivität
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Mehr anzeigen
recent-activity-account-create-v2 = Konto erstellt
recent-activity-account-disable-v2 = Konto deaktiviert
recent-activity-account-enable-v2 = Konto aktiviert
recent-activity-account-login-v2 = Anmeldung für das Konto initiiert
recent-activity-account-reset-v2 = Zurücksetzen des Passworts initiiert
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Mitteilungen über zurückgewiesene E-Mails gelöscht
recent-activity-account-login-failure = Anmeldeversuch mit dem Konto fehlgeschlagen
recent-activity-account-two-factor-added = Zwei-Schritt-Authentifizierung aktiviert
recent-activity-account-two-factor-requested = Zwei-Schritt-Authentifizierung angefordert
recent-activity-account-two-factor-failure = Zwei-Schritt-Authentifizierung fehlgeschlagen
recent-activity-account-two-factor-success = Zwei-Schritt-Authentifizierung erfolgreich
recent-activity-account-two-factor-removed = Zwei-Schritt-Authentifizierung entfernt
recent-activity-account-password-reset-requested = Konto hat Zurücksetzen des Passworts angefordert
recent-activity-account-password-reset-success = Zurücksetzen des Kontopassworts erfolgreich
recent-activity-account-recovery-key-added = Kontowiederherstellungsschlüssel aktiviert
recent-activity-account-recovery-key-verification-failure = Verifizierung des Kontowiederherstellungsschlüssels fehlgeschlagen
recent-activity-account-recovery-key-verification-success = Verifizierung des Kontowiederherstellungsschlüssels erfolgreich
recent-activity-account-recovery-key-removed = Kontowiederherstellungsschlüssel entfernt
recent-activity-account-password-added = Neues Passwort hinzugefügt
recent-activity-account-password-changed = Passwort geändert
recent-activity-account-secondary-email-added = Sekundäre E-Mail-Adresse hinzugefügt
recent-activity-account-secondary-email-removed = Sekundäre E-Mail-Adresse entfernt
recent-activity-account-emails-swapped = Primär- und Sekundär-E-Mail-Adresse vertauscht
recent-activity-session-destroy = Aus Sitzung abgemeldet
recent-activity-account-recovery-phone-send-code = Code an die Telefonnummer zur Kontowiederherstellung gesendet
recent-activity-account-recovery-phone-setup-complete = Einrichtung der Telefonnummer für Kontowiederherstellung abgeschlossen
recent-activity-account-recovery-phone-signin-complete = Anmeldung mit Telefonnummer zur Kontowiederherstellung abgeschlossen
recent-activity-account-recovery-phone-signin-failed = Anmeldung mit Telefonnummer zur Kontowiederherstellung fehlgeschlagen
recent-activity-account-recovery-phone-removed = Telefonnummer für Kontowiederherstellung entfernt
recent-activity-account-recovery-codes-replaced = Wiederherstellungscodes ersetzt
recent-activity-account-recovery-codes-created = Wiederherstellungscodes erstellt
recent-activity-account-recovery-codes-signin-complete = Anmeldung mit Wiederherstellungscodes abgeschlossen
recent-activity-password-reset-otp-sent = Bestätigungscode zum Zurücksetzen des Passworts gesendet
recent-activity-password-reset-otp-verified = Bestätigungscode zum Zurücksetzen des Passworts verifiziert
recent-activity-must-reset-password = Zurücksetzen des Passworts erforderlich
recent-activity-account-recovery-phone-replace-complete = Telefonnummer für die Kontowiederherstellung ersetzt
recent-activity-account-recovery-phone-replace-failure = Das Ersetzen der Telefonnummer ist fehlgeschlagen
recent-activity-account-two-factor-replace-success = Zwei-Schritt-Authentifizierung ersetzt
recent-activity-account-two-factor-replace-failure = Ersetzen der Zwei-Schritt-Authentifizierung fehlgeschlagen
recent-activity-account-recovery-phone-setup-failed = Einrichtung der Telefonnummer zur Kontowiederherstellung fehlgeschlagen
recent-activity-account-recovery-phone-reset-password-complete = Das Zurücksetzen des Passworts mit der für die Kontowiederherstellung angegebenen Telefonnummer wurde abgeschlossen
recent-activity-account-recovery-phone-reset-password-failed = Das Zurücksetzen des Passworts mit der für die Kontowiederherstellung angegebenen Telefonnummer ist fehlgeschlagen
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Autorisierung zur Kontoänderung angefordert
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Kontoänderung autorisiert
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorisierung zur Kontoänderung fehlgeschlagen
recent-activity-account-passkey-registration-success = Zugangsschlüssel hinzugefügt
recent-activity-account-passkey-registration-failure = Registrierung des Zugangsschlüssels fehlgeschlagen
recent-activity-account-passkey-removed = Zugangsschlüssel entfernt
recent-activity-account-passkey-authentication-success = Anmeldung mit Zugangsschlüssel abgeschlossen
recent-activity-account-passkey-authentication-failure = Anmeldung mit Zugangsschlüssel fehlgeschlagen
recent-activity-account-passwordless-login-otp-sent = Passwortloser Anmeldecode gesendet
recent-activity-account-passwordless-login-otp-failed = Passwortloser Anmeldecode fehlgeschlagen
recent-activity-account-passwordless-login-otp-verified = Passwortloser Anmeldecode verifiziert
recent-activity-account-passwordless-registration-complete = Registrierung des passwortlosen Kontos abgeschlossen
recent-activity-account-recovery-codes-set = Wiederherstellungscodes erstellt
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Zugangsschlüssel für Synchronisation aktiviert
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Einrichtung der Synchronisation mit Zugangsschlüssel fehlgeschlagen
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Synchronisierungszugriff für Zugangsschlüssel entfernt
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Synchronisierungszugriff für Zugangsschlüssel konnte nicht entfernt werden
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Zugangsschlüssel-Synchronisation nach Zurücksetzen des Passworts entfernt
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Andere Kontoaktivitäten

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Kontowiederherstellungsschlüssel
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Zurück zu den Einstellungen

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Telefonnummer zur Kontowiederherstellung entfernen
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Dies entfernt <strong>{ $formattedFullPhoneNumber }</strong> als Ihre Telefonnummer zur Kontowiederherstellung.
settings-recovery-phone-remove-recommend = Wir empfehlen Ihnen, diese Methode beizubehalten, da sie einfacher ist, als Sicherungs-Authentifizierungscodes zu speichern.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Wenn Sie sie löschen, stellen Sie sicher, dass Sie Ihre gespeicherten Sicherungs-Authentifizierungscodes noch haben. <linkExternal>Wiederherstellungsmethoden vergleichen</linkExternal>
settings-recovery-phone-remove-button = Telefonnummer entfernen
settings-recovery-phone-remove-cancel = Abbrechen
settings-recovery-phone-remove-success = Telefonnummer für Kontowiederherstellung entfernt

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Telefonnummer zur Wiederherstellung hinzufügen
page-change-recovery-phone = Telefonnummer zur Kontowiederherstellung ändern
page-setup-recovery-phone-back-button-title = Zurück zu den Einstellungen
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefonnummer ändern

## Add secondary email page

add-secondary-email-step-1 = Schritt 1 von 2
add-secondary-email-error-2 = Beim Erstellen dieser E-Mail-Adresse ist ein Fehler aufgetreten.
add-secondary-email-page-title =
    .title = Zweit-E-Mail-Adresse
add-secondary-email-enter-address =
    .label = E-Mail-Adresse eingeben
add-secondary-email-cancel-button = Abbrechen
add-secondary-email-save-button = Speichern
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-Mail-Masken können nicht als Zweit-E-Mail-Adresse verwendet werden

## Verify secondary email page

add-secondary-email-step-2 = Schritt 2 von 2
verify-secondary-email-page-title =
    .title = Zweit-E-Mail-Adresse
verify-secondary-email-verification-code-2 =
    .label = Geben Sie Ihren Bestätigungscode ein
verify-secondary-email-cancel-button = Abbrechen
verify-secondary-email-verify-button-2 = Bestätigen
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Bitte geben Sie innerhalb von fünf Minuten den Bestätigungscode ein, der an <strong>{ $email }</strong> gesendet wurde.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } erfolgreich hinzugefügt.
verify-secondary-email-resend-code-button = Bestätigungscode erneut senden

##

# Link to delete account on main Settings page
delete-account-link = Konto löschen
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Erfolgreich angemeldet. Ihr { -product-mozilla-account } und Ihre Daten bleiben aktiv.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Finden Sie heraus, wo Ihre persönlichen Daten offengelegt wurden und übernehmen Sie die Kontrolle
# Links out to the Monitor site
product-promo-monitor-cta = Kostenloser Scan
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Entdecken Sie eine zusätzliche Ebene des anonymen Surfens und Schutzes.
# Links out to the VPN site
product-promo-vpn-cta = Holen Sie sich { -product-mozilla-vpn-short }

## Profile section

profile-heading = Profil
profile-picture =
    .header = Bild
profile-display-name =
    .header = Anzeigename
profile-primary-email =
    .header = Primäre E-Mail-Adresse

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Schritt { $currentStep } von { $numberOfSteps }.

## Security section of Setting

security-heading = Sicherheit
security-password =
    .header = Passwort
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Erstellt: { $date }
security-not-set = Nicht festgelegt
security-action-create = Erstellen
security-set-password = Legen Sie ein Passwort fest, um synchronisieren und bestimmte Kontosicherheitsfunktionen verwenden zu können.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Letzte Kontoaktivität ansehen
signout-sync-header = Sitzung abgelaufen
signout-sync-session-expired = Entschuldigung, etwas ist schiefgegangen. Bitte melden Sie sich über das Browser-Menü ab und versuchen Sie es erneut.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sitzung abgelaufen

## SubRow component

tfa-row-backup-codes-title = Sicherungs-Authentifizierungscodes
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Keine Codes verfügbar
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Noch { $numCodesAvailable } Code übrig
       *[other] Noch { $numCodesAvailable } Codes übrig
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Neue Codes erstellen
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Hinzufügen
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dies ist die sicherste Wiederherstellungsmethode, wenn Sie Ihr Mobilgerät oder Ihre Authentifizierungs-App nicht verwenden können.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Telefonnummer zur Kontowiederherstellung
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Keine Telefonnummer hinzugefügt
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Ändern
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Hinzufügen
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Entfernen
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Telefonnummer zur Kontowiederherstellung entfernen
tfa-row-backup-phone-delete-restriction-v2 = Wenn Sie Ihre Telefonnummer zur Kontowiederherstellung entfernen möchten, fügen Sie Sicherungs-Authentifizierungscodes hinzu oder deaktivieren Sie zuerst die Zwei-Schritt-Authentifizierung, um nicht aus Ihrem Konto ausgesperrt zu werden.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dies ist die einfachste Wiederherstellungsmethode, wenn Sie Ihre Authentifizierungs-App nicht verwenden können.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Weitere Informationen über die Risiken von SIM-Swap
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Erstellt: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Zuletzt verwendet: { $lastUsedDate }
passkey-sub-row-delete-title = Zugangsschlüssel löschen
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } löschen
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Entfernen
passkey-delete-modal-heading = Ihren Zugangsschlüssel löschen?
passkey-delete-modal-content-v3 = Dieser Zugangsschlüssel wird von Ihrem Konto entfernt. Sie müssen sich mit einem Passwort, einem anderen Zugangsschlüssel oder einem verknüpften Konto anmelden.
passkey-delete-modal-cancel-button = Abbrechen
passkey-delete-modal-confirm-button = Zugangsschlüssel löschen
passkey-delete-success = Zugangsschlüssel gelöscht
passkey-delete-error = Beim Löschen Ihres Zugangsschlüssels ist ein Problem aufgetreten. Versuchen Sie es in ein paar Minuten erneut.
passkey-sub-row-rename-title = Zugangsschlüssel umbenennen
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } umbenennen
passkey-rename-modal-heading = Zugangsschlüssel umbenennen
passkey-rename-modal-description = Geben Sie einen neuen Namen für diesen Zugangsschlüssel ein.
passkey-rename-input-label = Name des Zugangsschlüssels
passkey-rename-save-button = Speichern
passkey-rename-cancel-button = Abbrechen
passkey-rename-error-empty = Geben Sie einen Namen für diesen Zugangsschlüssel ein
passkey-rename-error-too-long = Der Name muss weniger als 256 Zeichen enthalten.
passkey-rename-error-invalid = Nur Buchstaben, Zahlen, Satzzeichen und Symbole sind erlaubt.
passkey-rename-error-duplicate = Ein Zugangsschlüssel mit diesem Namen existiert bereits
passkey-rename-success = Zugangsschlüssel umbenannt
passkey-rename-error = Beim Umbenennen Ihres Zugangsschlüssels ist ein Fehler aufgetreten. Versuchen Sie es in ein paar Minuten erneut.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Deaktivieren
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Aktivieren
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Senden…
switch-is-on = An
switch-is-off = Aus

## Sub-section row Defaults

row-defaults-action-add = Hinzufügen
row-defaults-action-change = Ändern
row-defaults-action-disable = Deaktivieren
row-defaults-status = Keine

## UnitRowPasskey

passkey-row-header = Zugangsschlüssel
passkey-row-enabled = Aktiviert
passkey-row-not-set = Nicht festgelegt
passkey-row-action-create = Erstellen
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Zugangsschlüssel erstellen
passkey-row-description = Machen Sie die Anmeldung einfacher und sicherer, indem Sie Ihr Mobiltelefon oder ein anderes unterstütztes Gerät zur Anmeldung bei Ihrem Konto verwenden.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Weitere Informationen
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Sie haben alle { $count } Zugangsschlüssel verwendet. Löschen Sie einen Zugangsschlüssel, um einen neuen zu erstellen.
       *[other] Sie haben alle { $count } Zugangsschlüssel verwendet. Löschen Sie einen Zugangsschlüssel, um einen neuen zu erstellen.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Sie haben die maximale Anzahl an Zugangsschlüsseln erreicht.

## Account recovery key sub-section on main Settings page

rk-header-1 = Kontowiederherstellungsschlüssel
rk-enabled = Aktiviert
rk-not-set = Nicht festgelegt
rk-action-create = Erstellen
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Ändern
rk-action-remove = Entfernen
rk-key-removed-2 = Kontowiederherstellungsschlüssel entfernt
rk-cannot-remove-key = Ihr Kontowiederherstellungsschlüssel konnte nicht entfernt werden.
rk-refresh-key-1 = Kontowiederherstellungsschlüssel aktualisieren
rk-content-explain = Stellen Sie Ihre Daten wieder her, wenn Sie Ihr Passwort vergessen haben.
rk-cannot-verify-session-4 = Beim Bestätigen Ihrer Sitzung ist ein Fehler aufgetreten.
rk-remove-modal-heading-1 = Kontowiederherstellungsschlüssel entfernen?
rk-remove-modal-content-1 =
    Wenn Sie Ihr Passwort zurücksetzen, können Sie Ihren Kontowiederherstellungsschlüssel
    nicht nutzen, um auf Ihre Daten zuzugreifen. Dies kann nicht rückgängig gemacht werden.
rk-remove-error-2 = Ihr Kontowiederherstellungsschlüssel konnte nicht entfernt werden.
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Kontowiederherstellungsschlüssel löschen

## Secondary email sub-section on main Settings page

se-heading = Zweit-E-Mail-Adresse
    .header = Zweit-E-Mail-Adresse
se-cannot-refresh-email = Beim Aktualisieren dieser E-Mail-Adresse ist ein Fehler aufgetreten.
se-cannot-resend-code-3 = Beim erneuten Senden des Bestätigungscodes ist ein Fehler aufgetreten.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } ist jetzt Ihre primäre E-Mail-Adresse.
se-set-primary-error-2 = Beim Ändern Ihrer primären E-Mail-Adresse ist ein Fehler aufgetreten.
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } erfolgreich gelöscht.
se-delete-email-error-2 = Beim Löschen dieser E-Mail-Adresse ist ein Fehler aufgetreten.
se-verify-session-3 = Sie müssen Ihre aktuelle Sitzung bestätigen, um diese Aktion ausführen zu können.
se-verify-session-error-3 = Beim Bestätigen Ihrer Sitzung ist ein Fehler aufgetreten.
# Button to remove the secondary email
se-remove-email =
    .title = E-Mail-Adresse entfernen
# Button to refresh secondary email status
se-refresh-email =
    .title = E-Mail-Adresse aktualisieren
se-unverified-2 = unbestätigt
se-resend-code-2 =
    Bestätigung erforderlich. <button>Senden Sie den Bestätigungscode erneut</button>,
    wenn er sich nicht in Ihrem Posteingang oder Spam-Ordner befindet.
# Button to make secondary email the primary
se-make-primary = Zur Primär-E-Mail-Adresse machen
se-default-content = Greifen Sie auf Ihr Konto zu, wenn Sie sich nicht bei Ihrer primären E-Mail-Adresse anmelden können.
se-content-note-1 =
    Hinweis: Eine Zweit-E-Mail-Adresse stellt Ihre Daten nicht wieder her –
    dazu benötigen Sie einen <a>Kontowiederherstellungsschlüssel</a>.
# Default value for the secondary email
se-secondary-email-none = Keine

## Two Step Auth sub-section on Settings main page

tfa-row-header = Zwei-Schritt-Authentifizierung
tfa-row-enabled = Aktiviert
tfa-row-disabled-status = Deaktiviert
tfa-row-action-add = Hinzufügen
tfa-row-action-disable = Deaktivieren
tfa-row-action-change = Ändern
tfa-row-button-refresh =
    .title = Zwei-Schritt-Authentifizierung aktualisieren
tfa-row-cannot-refresh =
    Beim Aktualisieren der Zwei-Schritt-Authentifizierung
    ist ein Fehler aufgetreten.
tfa-row-enabled-description = Ihr Konto wird durch Zwei-Schritt-Authentifizierung geschützt. Sie müssen einen einmaligen Passcode aus Ihrer Authentifizierungs-App eingeben, wenn Sie sich bei Ihrem { -product-mozilla-account } anmelden.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Wie dies Ihr Konto schützt
tfa-row-disabled-description-v2 = Schützen Sie Ihr Konto, indem Sie sich in einem zweiten Schritt mit einer Authentifizierungs-App eines Drittanbieters anmelden.
tfa-row-cannot-verify-session-4 = Beim Bestätigen Ihrer Sitzung ist ein Fehler aufgetreten.
tfa-row-disable-modal-heading = Zwei-Schritt-Authentifizierung deaktivieren?
tfa-row-disable-modal-confirm = Deaktivieren
tfa-row-disable-modal-explain-1 =
    Dies kann nicht rückgängig gemacht werden. Sie können auch
    <linkExternal>Ihre Sicherungs-Authentifizierungscodes ersetzen</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Zwei-Schritt-Authentifizierung deaktiviert
tfa-row-cannot-disable-2 = Zwei-Schritt-Authentifizierung konnte nicht deaktiviert werden.
tfa-row-verify-session-info = Sie müssen Ihre aktuelle Sitzung bestätigen, um die Zwei-Schritt-Authentifizierung einzurichten

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Indem Sie fortfahren, stimmen Sie dem Folgenden zu:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Nutzungsbedingungen</termsLink> und <privacyLink>Datenschutzhinweis</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Nutzungsbedingungen</mozillaAccountsTos> und <mozillaAccountsPrivacy>Datenschutzhinweis</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Indem Sie fortfahren, stimmen Sie den <mozillaAccountsTos>Nutzungsbedingungen</mozillaAccountsTos> und dem <mozillaAccountsPrivacy>Datenschutzhinweis</mozillaAccountsPrivacy> zu.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = oder
continue-with-google-button = Weiter mit { -brand-google }
continue-with-apple-button = Weiter mit { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Unbekanntes Konto
auth-error-103 = Ungültiges Passwort
auth-error-105-2 = Ungültiger Bestätigungscode
auth-error-110 = Ungültiger Schlüssel
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Sie haben es zu oft versucht. Bitte versuchen Sie es später erneut.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Sie haben es zu häufig versucht. Versuchen Sie es { $retryAfter } erneut.
auth-error-125 = Die Anfrage wurde aus Sicherheitsgründen blockiert.
auth-error-129-2 = Sie haben eine ungültige Telefonnummer eingegeben. Bitte überprüfen Sie diese und versuchen Sie es erneut.
auth-error-138-2 = Unbestätigte Sitzung
auth-error-139 = Die Zweit-E-Mail-Adresse muss sich von der Adresse Ihres Kontos unterscheiden.
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Diese E-Mail-Adresse ist für einen anderen Account reserviert. Versuchen Sie es später erneut oder verwenden Sie eine andere E-Mail-Adresse.
auth-error-155 = TOTP-Token nicht gefunden
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Sicherungs-Authentifizierungscode nicht gefunden
auth-error-159 = Ungültiger Kontowiederherstellungsschlüssel
auth-error-183-2 = Ungültiger oder abgelaufener Bestätigungscode
auth-error-202 = Funktion nicht aktiviert
auth-error-203 = System nicht verfügbar, versuchen Sie es in Kürze erneut
auth-error-206 = Passwort kann nicht erstellt werden, Passwort ist bereits gesetzt
auth-error-214 = Die Telefonnummer zur Wiederherstellung existiert bereits
auth-error-215 = Die Telefonnummer zur Wiederherstellung existiert nicht
auth-error-216 = Obergrenze für Textnachrichten erreicht
auth-error-218 = Die Telefonnummer für die Wiederherstellung konnte nicht entfernt werden, da Sicherungs-Authentifizierungscodes fehlen.
auth-error-219 = Diese Telefonnummer wurde mit zu vielen Konten registriert. Bitte versuchen Sie es mit einer anderen Nummer.
auth-error-224 = Zugangsschlüssel nicht gefunden
auth-error-225 = Zugangsschlüssel bereits registriert
auth-error-226 = Obergrenze für Zugangsschlüssel erreicht
auth-error-227 = Authentifizierung mit Zugangsschlüssel fehlgeschlagen
auth-error-228 = Registrierung des Zugangsschlüssels fehlgeschlagen
auth-error-233 = Um einen Zugangsschlüssel zu erstellen, richten Sie eine Display-Sperre, eine PIN, einen Fingerabdruck oder eine Gesichtserkennung auf Ihrem Gerät oder Sicherheitsschlüssel ein. Versuchen Sie es dann erneut.
auth-error-238 = Verifizierung des Zugangsschlüssels fehlgeschlagen
auth-error-239 = Leider konnten wir Ihr Konto nicht löschen. Bitte versuchen Sie es erneut oder wenden Sie sich an den Support, wenn das Problem weiterhin besteht.
auth-error-240 = Dieses Konto wurde deaktiviert
auth-error-999 = Unerwarteter Fehler
auth-error-1001 = Anmeldeversuch abgebrochen
auth-error-1002 = Sitzung abgelaufen. Melden Sie sich an, um fortzufahren.
auth-error-1003 = Local Storage oder Cookies sind weiterhin deaktiviert
auth-error-1008 = Ihr neues Passwort muss ein anderes sein
auth-error-1010 = Gültiges Passwort erforderlich
auth-error-1011 = Gültige E-Mail-Adresse erforderlich
auth-error-1018 = Ihre Bestätigungs-E-Mail kam gerade zurück. Stimmt Ihre E-Mail-Adresse?
auth-error-1020 = E-Mail-Adresse falsch eingegeben? firefox.com ist kein gültiger E-Mail-Dienst
auth-error-1031 = Zur Registrierung müssen Sie Ihr Alter eingeben.
auth-error-1032 = Zur Registrierung müssen Sie ein zulässiges Alter eingeben
auth-error-1054 = Ungültiger Code für Zwei-Schritt-Authentifizierung
auth-error-1056 = Ungültiger Sicherungs-Authentifizierungscode
auth-error-1062 = Ungültige Weiterleitung
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = E-Mail-Adresse falsch eingegeben? { $domain } ist kein gültiger E-Mail-Dienst
auth-error-1066 = E-Mail-Masken können nicht zur Erstellung eines Kontos verwendet werden.
auth-error-1067 = E-Mail-Adresse falsch eingegeben?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Nummer endet auf { $lastFourPhoneNumber }
oauth-error-1000 = Etwas ist schiefgegangen. Bitte schließen Sie diesen Tab und versuchen Sie es erneut.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Einrichtung des Zugangsschlüssels fehlgeschlagen oder nicht verfügbar. Versuchen Sie es erneut oder wählen Sie eine andere Methode.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Die Einrichtung des Zugangsschlüssels ist für dieses Gerät nicht verfügbar. Entweder war das Gerät bereits registriert oder der Einrichtungsprozess wurde abgebrochen.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Einrichtung des Zugangsschlüssels wurde abgebrochen. Erneut versuchen
passkey-registration-canceled-v2 = Beim Erstellen des Zugangsschlüssels trat eine Zeitüberschreitung auf oder der Vorgang wurde abgebrochen.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Weitere Informationen
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Ihr Browser oder Gerät unterstützt keine Zugangsschlüssel.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Weitere Informationen
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Die Einrichtung des Zugangsschlüssels konnte nicht abgeschlossen werden. Probieren Sie eine andere Methode oder ein anderes Gerät aus.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Weitere Informationen
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Auf dieser Seite können keine Zugangsschlüssel eingerichtet werden. Verwenden Sie die sichere Website und versuchen Sie es erneut.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Dieser Zugangsschlüssel ist bereits registriert. Verwenden Sie ihn, um sich anzumelden oder fügen Sie einen anderen Zugangsschlüssel hinzu.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Wir konnten nicht auf die Authentifizierungsmethode zugreifen. Versuchen Sie es erneut oder wählen Sie eine andere Methode.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Das Einrichten von Zugangsschlüsseln ist für dieses Gerät nicht verfügbar. Versuchen Sie es mit einer anderen Methode oder einem anderen Gerät.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Einrichtung des Zugangsschlüssels fehlgeschlagen. Versuchen Sie es erneut oder wählen Sie eine andere Methode.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Anmeldung mit Zugangsschlüssel fehlgeschlagen
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Versuchen Sie es erneut, oder verwenden Sie eine andere Anmeldeoption.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Wie man Zugangsschlüssel verwendet
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Anmeldung mit Zugangsschlüssel fehlgeschlagen oder nicht verfügbar. Versuchen Sie es erneut oder wählen Sie eine andere Methode.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Die Einrichtung des Zugangsschlüssels ist bei diesem Gerät nicht verfügbar. Bitte versuchen Sie es erneut oder wählen Sie eine andere Methode.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Zeitüberschreitung bei Zugangsschlüssel-Anfrage. Bitte versuchen Sie es erneut.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Zeitüberschreitung bei der Anmeldung mit Zugangsschlüssel. Versuchen Sie es erneut.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Ihr Browser oder Gerät unterstützt keine Zugangsschlüssel.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Zugangsschlüssel können auf dieser Seite nicht verwendet werden. Überprüfen Sie, ob Sie sich auf der korrekten sicheren Website befinden und versuchen Sie es erneut.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Mit Ihrem Zugangsschlüssel ist etwas schiefgegangen. Versuchen Sie es erneut oder verwenden Sie eine andere Anmeldemethode.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Wir konnten nicht auf die Authentifizierungsmethode zugreifen. Versuchen Sie es erneut oder wählen Sie eine andere Anmeldemethode.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Es trat ein Problem auf. Versuchen Sie es erneut oder wählen Sie eine andere Anmeldemethode.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Zugangsschlüssel nicht erkannt. Eine andere Anmeldemethode verwenden.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Sie sind bei { -brand-firefox } angemeldet
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-Mail-Adresse bestätigt
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Anmeldung bestätigt
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Melden Sie sich mit diesem { -brand-firefox } an, um die Einrichtung abzuschließen
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Anmelden
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Möchten Sie noch weitere Geräte hinzufügen? Melden Sie sich mit { -brand-firefox } auf einem anderen Gerät an, um die Einrichtung abzuschließen
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Melden Sie sich mit { -brand-firefox } auf einem anderen Gerät an, um die Einrichtung abzuschließen
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Möchten Sie Ihre Tabs, Lesezeichen und Passwörter auf ein anderes Gerät mitnehmen?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Weiteres Gerät verbinden
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Nicht jetzt
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Melden Sie sich mit { -brand-firefox } für Android an, um die Einrichtung abzuschließen
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Melden Sie sich mit { -brand-firefox } für iOS an, um die Einrichtung abzuschließen
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Weiteres Gerät verbinden

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Local Storage und Cookies sind erforderlich
cookies-disabled-enable-prompt-2 = Bitte aktivieren Sie Cookies und Local Storage in Ihrem Browser, um auf Ihr { -product-mozilla-account } zuzugreifen. Dies aktiviert Funktionen wie die Wiedererkennung über Sitzungen hinweg.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Erneut versuchen
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Weitere Informationen
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookies und Local Storage erforderlich

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Anmelden oder Konto erstellen
index-header = E-Mail-Adresse eingeben
index-sync-header = Weiter zu Ihrem { -product-mozilla-account }
index-sync-subheader = Synchronisieren Sie Ihre Passwörter, Tabs und Lesezeichen überall dort, wo Sie { -brand-firefox } verwenden.
index-relay-header = Eine E-Mail-Maske erstellen
index-relay-subheader = Bitte geben Sie die E-Mail-Adresse an, an die Sie die E-Mails von Ihrer maskierten E-Mail-Adresse weiterleiten möchten.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Weiter zu { $serviceName }
index-subheader-default = Weiter zu den Kontoeinstellungen
index-cta = Anmelden oder registrieren
index-account-info = Ein { -product-mozilla-account } schaltet auch den Zugriff auf weitere Datenschutzprodukte von { -brand-mozilla } frei.
index-email-input =
    .label = E-Mail-Adresse eingeben
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Konto erfolgreich gelöscht
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Ihre synchronisierten Daten wurden von den Servern von { -brand-mozilla } gelöscht.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Ihre synchronisierten Daten wurden von den Servern von { -brand-mozilla } gelöscht. Auf Geräten, auf denen Sie noch angemeldet sind, werden die Daten erneut synchronisiert.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Ihre Bestätigungs-E-Mail kam gerade zurück. Stimmt Ihre E-Mail-Adresse?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Passwort beim nächsten Mal überspringen?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Sie sind angemeldet und die Synchronisierung ist aktiviert
inline-passwordless-sync-setup-heading = Passwort beim nächsten Mal überspringen?
inline-passwordless-sync-setup-description = Verwenden Sie diesen Zugangsschlüssel, um sich schneller anzumelden.
inline-passwordless-sync-setup-enable-button = Zugangsschlüssel aktivieren
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Wird aktiviert…
inline-passwordless-sync-setup-not-now-button = Nicht jetzt
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Dieser Zugangsschlüssel ist für die Sync-Anmeldung aktiviert
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Bestätigung des Zugangsschlüssels nicht abgeschlossen
inline-passwordless-sync-setup-error-cancelled-description = Bestätigen Sie Ihre Identität mit Ihrem Zugangsschlüssel, damit Sie beim nächsten Mal kein Passwort eingeben müssen.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Wir konnten diesen Zugangsschlüssel nicht für die Sync-Anmeldung aktivieren. Sie benötigen Ihr Passwort beim nächsten Mal.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Hoppla! Wir konnten Ihren Kontowiederherstellungsschlüssel nicht erstellen. Bitte versuchen Sie es später erneut.
inline-recovery-key-setup-recovery-created = Kontowiederherstellungsschlüssel erstellt
inline-recovery-key-setup-download-header = Sichern Sie Ihr Konto
inline-recovery-key-setup-download-subheader = Jetzt herunterladen und speichern
inline-recovery-key-setup-download-info = Speichern Sie diesen Schlüssel an einem Ort, an den Sie sich erinnern können – Sie können diese Seite später nicht wieder aufrufen.
inline-recovery-key-setup-hint-header = Sicherheitsempfehlung
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Kontowiederherstellungsschlüssel erstellen
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Ihren Kontowiederherstellungsschlüssel herunterladen
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Hinweis zum Wiederherstellungsschlüssel hinzufügen
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Eine Kontowiederherstellungsmethode wählen
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Wiederherstellungscodes speichern
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Einen Wiederherstellungscode bestätigen
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Telefonnummer zur Kontowiederherstellung hinzufügen
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Telefonnummer bestätigen
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Zwei-Schritt-Authentifizierung aktiviert

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Einrichtung abbrechen
inline-totp-setup-continue-button = Weiter
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Mit Authentifizierungscodes aus einer <authenticationAppsLink>dieser Authentifizierungs-Apps</authenticationAppsLink> können Sie Ihr Konto durch eine weitere Sicherheitsebene schützen.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Aktivieren Sie die zweistufige Authentifizierung, <span>um mit den Kontoeinstellungen fortzufahren</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Aktivieren Sie die zweistufige Authentifizierung, <span>um mit { $serviceName } fortzufahren</span>
inline-totp-setup-ready-button = Bereit
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scannen Sie einen Authentifizierungscode, <span>um mit { $serviceName } fortzufahren</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Geben Sie den Code manuell ein, <span>um mit { $serviceName } fortzufahren</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scannen Sie einen Authentifizierungscode, <span>um mit den Kontoeinstellungen fortzufahren</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Geben Sie den Code manuell ein, <span>um mit den Kontoeinstellungen fortzufahren</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Geben Sie diesen geheimen Schlüssel in Ihre Authentifizierungs-App ein. <toggleToQRButton>Stattdessen QR-Code scannen?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scannen Sie den QR-Code in Ihrer Authentifizierungs-App und geben Sie dann den bereitgestellten Authentifizierungscode ein. <toggleToManualModeButton>Können Sie den Code nicht scannen?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Sobald der Vorgang abgeschlossen ist, werden Authentifizierungscodes generiert, die Sie eingeben können.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Authentifizierungscode
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Authentifizierungscode erforderlich
tfa-qr-code-alt = Verwenden Sie den Code { $code } zum Einrichten der Zwei-Schritt-Authentifizierung in unterstützten Anwendungen.
inline-totp-setup-page-title = Zwei-Schritt-Authentifizierung
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Zwei-Schritt-Authentifizierung einrichten
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Authentifizierungs-App verbinden

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Seite nicht gefunden
page-not-found-description = Die angeforderte Seite wurde nicht gefunden. Wir wurden informiert und werden alle möglicherweise defekten Links reparieren.
page-not-found-home-button = Startseite
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Seite nicht gefunden

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Haben Sie sich gerade bei { -brand-firefox } angemeldet?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ja, Gerät freischalten
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Wenn Sie das nicht waren, <a>ändern Sie Ihr Passwort</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox }-Anmeldung bestätigen

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Gerät verbunden
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Sie synchronisieren jetzt mit: { $deviceFamily } auf { $deviceOS }
pair-auth-complete-sync-benefits-text = Jetzt können Sie auf allen Ihren Geräten auf Ihre geöffneten Tabs, Passwörter und Lesezeichen zugreifen.
pair-auth-complete-see-tabs-button = Tabs von synchronisierten Geräten anzeigen
pair-auth-complete-manage-devices-link = Geräte verwalten

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Sie sind bereit, einige Tabs zu senden
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } für { $deviceOS } ist verbunden.
pair-auth-complete-send-tab-benefits = Sie können sofort offene Tabs, Passwörter und Lesezeichen zwischen Geräten senden.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Gerät verbunden
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Tabs können gesendet werden

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Geben Sie den Authentifizierungscode ein, <span>um mit den Kontoeinstellungen fortzufahren</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Geben Sie einen Authentifizierungscode ein, <span>um mit { $serviceName } fortzufahren</span>
auth-totp-instruction = Öffnen Sie Ihre Authentifizierungs-App und geben Sie den bereitgestellten Authentifizierungscode ein.
auth-totp-input-label = 6-stelligen Code eingeben
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Bestätigen
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Authentifizierungscode erforderlich
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Mit Zwei-Schritt-Authentifizierung koppeln

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Freischaltung ist jetzt erforderlich <span>von Ihrem anderen Gerät</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Auf anderem Gerät bestätigen

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Kopplung des Geräts fehlgeschlagen
pair-failure-message-v2 = Die Einrichtung konnte nicht abgeschlossen werden. Bitte melden Sie sich mit Ihrer E-Mail-Adresse an.
pair-failure-try-again-link = Erneut versuchen
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Kopplung des Geräts fehlgeschlagen

## Pair index page

pair-sync-header = Synchronisieren Sie { -brand-firefox } auf Ihrem Handy oder Tablet
pair-cad-header-v2 = Weiteres Gerät verbinden
pair-already-have-firefox-paragraph = Haben Sie { -brand-firefox } bereits auf einem Handy oder Tablet?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Synchronisieren Sie Ihr Gerät
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = oder laden Sie Firefox herunter
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scannen Sie den Code, um { -brand-firefox } für Mobilgeräte herunterzuladen, oder senden Sie sich selbst einen <linkExternal>Download-Link</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Nicht jetzt
pair-take-your-data-message = Nehmen Sie Ihre Tabs, Lesezeichen und Passwörter überall hin mit, wo Sie { -brand-firefox } verwenden.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Erste Schritte
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-Code

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchronisieren Sie Ihr Erlebnis mit { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Sehen Sie Ihre gespeicherten Passwörter, Tabs, Chronik und mehr – auf allen Ihren Geräten.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Laden Sie { -brand-firefox } herunter oder öffnen Sie { -brand-firefox } auf dem Gerät, an das Sie Tabs senden möchten
# Legend for the radio button fieldset
pair-choice-legend = Wählen Sie eine Option, um fortzufahren:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Ich habe { -brand-firefox } für Mobilgeräte bereits
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Starten Sie die Synchronisation jetzt, wenn Sie bereits { -brand-firefox } auf Ihrem Mobilgerät haben.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Ich habe keinen { -brand-firefox } für Mobilgeräte
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Laden Sie { -brand-firefox } auf Ihr Mobilgerät herunter und starten Sie die Synchronisierung.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Weiter
# Success banner shown after signing in
pair-signed-in-successfully = Erfolgreich angemeldet!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Konto erstellt. Sie synchronisieren jetzt.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Passwort erstellt. Sie synchronisieren jetzt.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = { -brand-firefox } für Mobilgeräte herunterladen
# Description for the download screen
pair-download-description = Um { -brand-firefox } auf Ihrem Mobiltelefon oder Tablet zu synchronisieren, müssen Sie zuerst { -brand-firefox } für Mobilgeräte herunterladen. So geht's:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Schritt { $stepNumber }</b>: Laden Sie { -brand-firefox } herunter, indem Sie diesen QR-Code mit der Kamera Ihres Mobilgeräts scannen:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Schritt { $stepNumber }</b>: Wählen Sie „Weiter zur Synchronisierung“, um Ihr { -brand-firefox }-Erlebnis auf Ihrem Mobilgerät zu synchronisieren.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Weiter zur Synchronisierung
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Weiteres Gerät verbinden
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Tabs an anderes Gerät senden
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = { -brand-firefox } für Mobilgeräte herunterladen

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Gerät verbunden
pair-success-message-2 = Kopplung erfolgreich.
pair-success-tab-close-message = Dieser Tab wird von { -brand-firefox } automatisch geschlossen.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Gerät verbunden

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Bestätigen Sie die Kopplung <span>für { $email }</span>
pair-supp-allow-confirm-button = Kopplung bestätigen
pair-supp-allow-cancel-link = Abbrechen
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Kopplung bestätigen

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Freischaltung ist jetzt erforderlich <span>von Ihrem anderen Gerät</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Auf anderem Gerät bestätigen

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Über eine App koppeln
pair-unsupported-message = Haben Sie die Systemkamera verwendet? Dann müssen Sie aus einer { -brand-firefox }-App heraus koppeln.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Hoppla! Anscheinend verwenden Sie { -brand-firefox } nicht.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Wechseln Sie zu { -brand-firefox } und öffnen Sie diese Seite, um ein anderes Gerät zu verbinden.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Hoppla! Anscheinend verwenden Sie { -brand-firefox } nicht.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Verbinden Ihres Mobilgerätes mit Ihrem { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Öffnen Sie { -brand-firefox } auf Ihrem Computer, besuchen Sie <b>firefox.com/pair</b> und befolgen Sie die Anweisungen auf dem Bildschirm, um Ihr Mobilgerät zu verbinden.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Weitere Informationen
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Hoppla, etwas ist schiefgegangen!
pair-unsupported-desktop-firefox-fallback-message-v2 = Bitte schließen Sie diesen Tab und versuchen Sie es erneut.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } benötigt
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Über eine App koppeln
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Verbinden Sie Ihr mobiles Gerät
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Etwas ist schiefgegangen

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Anmeldung annehmen?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ja, Anmeldung annehmen
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Sind Sie das nicht? <changePassword>Ändern Sie Ihr Passwort</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Anmeldung bestätigen

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Auf Ihrem Mobilgerät weitermachen
pair2-authority-continue-on-mobile-description = Befolgen Sie die Schritte auf Ihrem Handy oder Tablet.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Abbrechen
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Auf Ihrem Mobilgerät weitermachen

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = { -brand-firefox } zum Synchronisieren öffnen
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Öffnen Sie { -brand-firefox } auf diesem Gerät und rufen Sie <b>firefox.com/pair</b> auf, um die geräteübergreifende Synchronisierung einzurichten.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox } herunterladen
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = { -brand-firefox } zum Synchronisieren öffnen

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Zum Verbinden mit Ihrem Mobilgerät scannen
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scannen Sie den QR-Code mit Ihrem Handy oder Tablet, um Ihre Lesezeichen, Tabs und mehr von { -brand-firefox } zu synchronisieren.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-Code zum Verbinden Ihres Mobilgeräts
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Andere Anmeldemöglichkeiten
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Vorerst überspringen
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Zum Verbinden mit Ihrem Mobilgerät scannen

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Ihr Gerät ist verbunden
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Die Synchronisierung wird durchgeführt. Es kann eine Weile dauern, bis Ihre synchronisierten Daten angezeigt werden. Surfen Sie weiter.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Synchronisations-Einstellungen verwalten
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Gerät verbunden

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Möchten Sie trotzdem ein Gerät verbinden?
pair2-authority-timeout-and-cancel-timeout-description = Anscheinend trat eine Zeitüberschreitung auf. Versuchen Sie es erneut, wenn Sie Ihr Mobilgerät weiterhin verbinden und Ihre Daten von { -brand-firefox } synchronisieren möchten.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Abgebrochen
pair2-authority-timeout-and-cancel-canceled-description = Wenn Sie Ihre Meinung ändern oder ein anderes Gerät verbinden möchten, versuchen Sie es erneut.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Erneut versuchen
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Synchronisationseinstellungen
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Verbindung unterbrochen, keine Antwort
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Kopplung abgebrochen

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Ein letzter Schritt zur Synchronisation
pair2-supplicant-approve-sign-in-instruction = Gestatten Sie die Anmeldung auf Ihrem Computer.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Abbrechen
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Ein letzter Schritt zur Synchronisation

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Dieses Gerät mit Ihrem Konto verbinden?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Verbinden
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Abbrechen
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Dieses Gerät verbinden

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = { -brand-firefox } auf diesem Gerät öffnen
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Laden Sie { -brand-firefox } herunter, um Lesezeichen, Chronik und mehr geräteübergreifend zu synchronisieren.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = In { -brand-firefox } fortfahren
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } wird geöffnet…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox } herunterladen
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = { -brand-firefox } ist bereits installiert
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Weitere Informationen
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = { -brand-firefox } auf diesem Gerät öffnen

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Kopplung in der App abschließen

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Um ein Gerät zu verbinden
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Öffnen Sie auf Ihrem Computer { -brand-firefox } und besuchen Sie <b>firefox.com/pair</b> und befolgen Sie die Anweisungen auf dem Bildschirm, um das Mobilgerät zu verbinden.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Weitere Informationen
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Bereit zum Scannen

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Ihr Gerät ist verbunden
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Die Synchronisierung wird durchgeführt. Es kann eine Weile dauern, bis Ihre synchronisierten Daten angezeigt werden. Surfen Sie weiter.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Gerät verbunden

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Zeitüberschreitung
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Um Ihr Mobilgerät zu verbinden und Ihre { -brand-firefox }-Daten zu synchronisieren, besuchen Sie <b>firefox.com/pair</b> auf Ihrem Computer.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Abgebrochen
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Um jederzeit ein Gerät zu verbinden, besuchen Sie <b>firefox.com/pair</b> auf Ihrem Computer.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Dieses Gerät ist bereits angemeldet
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Um eine Verbindung mit Ihrem Desktop-Konto herzustellen, melden Sie sich auf diesem Gerät bei { -brand-firefox } ab und besuchen Sie dann <b>firefox.com/pair</b> auf Ihrem Computer, um die Anmeldung abzuschließen.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Verbindung unterbrochen, keine Antwort
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Kopplung abgebrochen
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Gerät bereits angemeldet

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } möchte Zugriff auf:
permissions-label-email = E-Mail-Adresse
permissions-label-display-name = Anzeigename
permissions-label-avatar = Kontobild
permissions-continue-button = Weiter
permissions-cancel-button = Abbrechen
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Zugriffsrechte prüfen

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Bitte ändern Sie Ihr Passwort
force-password-change-info = Wir haben verdächtige Aktivitäten in Ihrem { -product-mozilla-account } festgestellt. Erstellen Sie zum Schutz Ihres Kontos bitte ein neues Passwort. Mit diesem Passwort können Sie sich wieder bei allen Diensten Ihres { -product-mozilla-account } anmelden.
force-password-change-data-info = Synchronisierte Chronik, Lesezeichen, Zugangsdaten und andere persönliche Daten gehen nicht verloren.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Ändern Sie Ihr Passwort

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } bestätigt
service-welcome-signin-success-banner = Erfolgreich angemeldet!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Nächster Schritt: VPN aktivieren
service-welcome-vpn-description = Noch ein Schritt, um die Privatsphäre Ihres Browsers zu schützen. Verwenden Sie das offene Panel und schalten Sie das VPN ein.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN aktivieren

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Passwort zum Synchronisieren erstellen
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Dadurch werden Ihre Daten verschlüsselt. Es muss sich vom Passwort Ihres { -brand-google }- oder { -brand-apple }-Kontos unterscheiden.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Dieses Passwort verschlüsselt Ihre synchronisierten Daten und speichert sie sicher.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Passwort für die Synchronisierung erstellen

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Bitte warten Sie, Sie werden zur autorisierten Anwendung weitergeleitet.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Geben Sie Ihren Kontowiederherstellungsschlüssel ein
account-recovery-confirm-key-instruction = Dieser Schlüssel stellt Ihre verschlüsselten Browser-Daten wie Passwörter und Lesezeichen von den { -brand-firefox }-Servern wieder her.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Geben Sie Ihren 32-stelligen Kontowiederherstellungsschlüssel ein
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Ihr Speicherhinweis ist:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Weiter
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Können Sie Ihren Kontowiederherstellungsschlüssel nicht finden?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Passwort mit Wiederherstellungsschlüssel zurücksetzen

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Neues Passwort erstellen
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Passwort gesetzt
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Beim Setzen Ihres Passworts ist ein Fehler aufgetreten.
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Kontowiederherstellungsschlüssel verwenden
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Ihr Passwort wurde zurückgesetzt.
reset-password-complete-banner-message = Vergessen Sie nicht, einen neuen Kontowiederherstellungsschlüssel aus Ihren { -product-mozilla-account }-Einstellungen zu erzeugen, um zukünftige Anmeldeprobleme zu vermeiden.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } wird versuchen, Ihnen nach der Anmeldung erneut eine Gelegenheit zu geben, eine E-Mail-Maske zu verwenden.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Neues Passwort erstellen
confirm-backup-code-reset-password-input-label = 10-stelligen Code eingeben
confirm-backup-code-reset-password-confirm-button = Bestätigen
confirm-backup-code-reset-password-subheader = Sicherungs-Authentifizierungscode eingeben
confirm-backup-code-reset-password-instruction = Geben Sie einen der Einmalcodes ein, die Sie beim Einrichten der Zwei-Schritt-Authentifizierung gespeichert haben.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Haben Sie sich ausgesperrt?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Passwort per Wiederherstellungscode zurücksetzen

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Rufen Sie jetzt Ihre E-Mails ab.
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Wir haben einen Bestätigungscode an <span>{ $email }</span> gesendet.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Geben Sie innerhalb von 10 Minuten den 8-stelligen Code ein
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Weiter
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Code erneut senden
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Ein anderes Konto verwenden
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Sehen Sie in Ihren E-Mails nach, um Ihr Passwort zurückzusetzen

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Setzen Sie Ihr Passwort zurück
confirm-totp-reset-password-subheader-v2 = Code für Zwei-Schritt-Authentifizierung eingeben
confirm-totp-reset-password-instruction-v2 = Sehen Sie in Ihrer Authentifikations-App nach, um Ihr Passwort zurückzusetzen.
confirm-totp-reset-password-trouble-code = Probleme bei der Codeeingabe?
confirm-totp-reset-password-confirm-button = Bestätigen
confirm-totp-reset-password-input-label-v2 = 6-stelligen Code eingeben
confirm-totp-reset-password-use-different-account = Ein anderes Konto verwenden
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Passwort per Zwei-Schritt-Authentifizierung zurücksetzen

## ResetPassword start page

password-reset-flow-heading = Setzen Sie Ihr Passwort zurück
password-reset-forgot-heading = Passwort vergessen?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Versuchen Sie, sich mit { -brand-google }, { -brand-apple } oder einem Zugangsschlüssel anzumelden.</signInLink> Oder geben Sie Ihre E-Mail-Adresse ein und wir schicken Ihnen einen Code, um Ihr Passwort zurückzusetzen.
password-reset-email-input =
    .label = E-Mail-Adresse eingeben
password-reset-submit-button-2 = Weiter
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Das Zurücksetzen Ihres Passworts kann sich darauf auswirken, ob Sie synchronisierte Browser-Daten wiederherstellen können. <learnMoreLink>Weitere Informationen</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Passwort zurücksetzen

## ResetPasswordConfirmed

reset-password-complete-header = Ihr Passwort wurde zurückgesetzt.
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Weiter zu { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Passwort erfolgreich zurückgesetzt

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Setzen Sie Ihr Passwort zurück
password-reset-recovery-method-subheader = Wählen Sie eine Kontowiederherstellungsmethode
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Wir prüfen, ob Sie selbst Ihre Kontowiederherstellungsmethode nutzen.
password-reset-recovery-method-phone = Telefonnummer zur Kontowiederherstellung
password-reset-recovery-method-code = Sicherungs-Authentifizierungscodes
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } Code übrig
       *[other] { $numBackupCodes } Codes übrig
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Beim Senden eines Codes an Ihre Telefonnummer zur Wiederherstellung ist ein Fehler aufgetreten
password-reset-recovery-method-send-code-error-description = Bitte versuchen Sie es später erneut oder verwenden Sie Ihre Sicherungs-Authentifizierungscodes.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Passwort per Wiederherstellungsmethode zurücksetzen

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Setzen Sie Ihr Passwort zurück
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Wiederherstellungscode eingeben
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Ein sechsstelliger Code wurde per SMS an die Telefonnummer gesendet, die auf <span>{ $lastFourPhoneDigits }</span> endet. Dieser Code läuft nach 5 Minuten ab. Geben Sie diesen Code an niemanden weiter.
reset-password-recovery-phone-input-label = 6-stelligen Code eingeben
reset-password-recovery-phone-code-submit-button = Bestätigen
reset-password-recovery-phone-resend-code-button = Code erneut senden
reset-password-recovery-phone-resend-success = Code gesendet
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Haben Sie sich ausgesperrt?
reset-password-recovery-phone-send-code-error-heading = Beim Senden eines Codes ist ein Fehler aufgetreten
reset-password-recovery-phone-code-verification-error-heading = Beim Bestätigen Ihres Codes ist ein Fehler aufgetreten
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Bitte versuchen Sie es später erneut.
reset-password-recovery-phone-invalid-code-error-description = Der Code ist ungültig oder abgelaufen.
reset-password-recovery-phone-invalid-code-error-link = Stattdessen Sicherungs-Authentifizierungscodes verwenden?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Passwort per Telefonnummer zurücksetzen
reset-password-with-recovery-key-verified-page-title = Passwort erfolgreich zurückgesetzt
reset-password-complete-new-password-saved = Neues Passwort gespeichert!
reset-password-complete-recovery-key-created = Neuer Kontowiederherstellungsschlüssel erstellt. Jetzt herunterladen und speichern.
reset-password-complete-recovery-key-download-info = Dieser Schlüssel wird für die Datenwiederherstellung benötigt, wenn Sie Ihr Passwort vergessen haben. <b>Laden Sie ihn jetzt herunter und speichern Sie ihn sicher, da Sie später nicht mehr auf diese Seite zugreifen können.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Hinweis zum Wiederherstellungsschlüssel hinzufügen

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Fehler 500
server-error-description = Oje, etwas ist schiefgegangen. Wir wurden darüber informiert und arbeiten an einer Lösung.
server-error-home-button = Startseite
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Server-Fehler

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Fehler:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Anmeldung wird bestätigt…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Fehler bei der Bestätigung
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Bestätigungslink abgelaufen
signin-link-expired-message-2 = Der Link, den Sie angeklickt haben, ist abgelaufen oder wurde bereits verwendet.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Anmeldung konnte nicht bestätigt werden
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Anmeldung wird bestätigt

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Geben Sie Ihr Passwort ein
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Anmelden
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Anmeldemethode auswählen
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Geben Sie Ihr Passwort <span>für Ihr { -product-mozilla-account } ein</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Mit Synchronisierung beginnen
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Weiter zu { $serviceName }
signin-subheader-without-logo-default = Weiter zu den Kontoeinstellungen
signin-button = Anmelden
signin-header = Anmelden
signin-use-a-different-account-link = Ein anderes Konto verwenden
signin-forgot-password-link = Passwort vergessen?
signin-password-button-label = Passwort
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } wird versuchen, Sie nach der Anmeldung zurückzuleiten, um eine E-Mail-Maske zu verwenden.
signin-code-expired-error = Code abgelaufen. Bitte melden Sie sich erneut an.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Es trat ein Problem auf. Bitte melden Sie sich erneut an.
signin-account-locked-banner-heading = Setzen Sie Ihr Passwort zurück
signin-account-locked-banner-description = Wir haben Ihr Konto gesperrt, um es vor verdächtigen Aktivitäten zu schützen.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Setzen Sie Ihr Passwort zur Anmeldung zurück

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Der Link, den Sie angeklickt haben, war unvollständig und könnte durch Ihr E-Mail-Programm beschädigt worden sein. Achten Sie darauf, dass die Adresse korrekt kopiert wird und versuchen Sie es erneut.
report-signin-header = Über unautorisierte Anmeldung berichten?
report-signin-body = Sie haben eine E-Mail über einen Zugriffsversuch auf Ihr Konto erhalten. Möchten Sie diese Aktivität als verdächtig melden?
report-signin-submit-button = Aktivität melden
report-signin-support-link = Warum geschieht dies?
report-signin-error = Beim Senden der Meldung ist ein Problem aufgetreten.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Unbefugte Anmeldung melden
signin-bounced-header = Leider ist Ihr Konto gesperrt.
# $email (string) - The user's email.
signin-bounced-message = Die an { $email } geschickte Bestätigungs-E-Mail wurde zurückgeschickt und wir haben Ihr Konto zum Schutz Ihrer { -brand-firefox }-Daten gesperrt.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Wenn dies eine gültige E-Mail-Adresse ist, <linkExternal>sagen Sie uns Bescheid</linkExternal>, damit wir beim Entsperren Ihres Kontos helfen können.
signin-bounced-create-new-account = Ist das nicht mehr Ihre E-Mail-Adresse? Erstellen Sie ein neues Konto
back = Zurück
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Konto gesperrt

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Anmeldung abschließen
signin-passkey-fallback-heading = Geben Sie zum Synchronisieren Ihr Passwort ein
signin-passkey-fallback-body = Um Ihre Daten zu schützen, müssen Sie Ihr Passwort eingeben, wenn Sie diesen Zugangsschlüssel verwenden.
signin-passkey-fallback-password-label = Passwort
signin-passkey-fallback-continue = Weiter
signin-passkey-fallback-forgot-password-link = Passwort vergessen?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Auf diesem Gerät ist ein Passwort erforderlich
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Dieser Browser oder dieses Gerät kann Sie nicht allein mit Ihrem Zugangsschlüssel bei der Synchronisierung anmelden.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Der Zugangsschlüssel konnte die Synchronisierung nicht entsperren
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Da etwas schiefgegangen ist, müssen Sie dieses Mal Ihr Passwort eingeben.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Weitere Informationen
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Geben Sie zum Synchronisieren Ihr Passwort ein

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Bestätigungscode eingeben
signin-passwordless-code-subheading = Die Anmeldung dauert nur einen Schritt, wenn Sie diesen Code verwenden.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Geben Sie innerhalb von { $expirationMinutes } Minute den Code ein, der an <email>{ $email }</email> gesendet wurde.
       *[other] Geben Sie innerhalb von { $expirationMinutes } Minuten den Code ein, der an <email>{ $email }</email> gesendet wurde.
    }
signin-passwordless-code-input-label-v2 = 6-stelligen Code eingeben
signin-passwordless-code-confirm-button = Bestätigen
signin-passwordless-code-required-error = Bestätigungscode erforderlich
signin-passwordless-code-expired = Code abgelaufen?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Neuen Code in { $seconds } Sekunde per E-Mail senden
       *[other] Neuen Code in { $seconds } Sekunden per E-Mail senden
    }
signin-passwordless-code-resend-link = Neuen Code per E-Mail senden.
signin-passwordless-code-resend-error = Etwas ist schief gelaufen. Es konnte kein neuer Code gesendet werden.
signin-passwordless-code-other-account-link = Ein anderes Konto verwenden

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Die Registrierung dauert nur einen Schritt, wenn Sie diesen Code verwenden.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Die Zwei-Schritt-Authentifizierung ist für Ihr Konto aktiviert. Bitte melden Sie sich mit Ihrem Passwort an.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Mit E-Mail-Code anmelden
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Mit E-Mail-Code registrieren

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Anmelden
signin-recovery-method-subheader = Wählen Sie eine Kontowiederherstellungsmethode
signin-recovery-method-details = Wir prüfen, ob Sie selbst Ihre Kontowiederherstellungsmethode nutzen.
signin-recovery-method-phone = Telefonnummer zur Kontowiederherstellung
signin-recovery-method-code-v2 = Sicherungs-Authentifizierungscodes
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Noch { $numBackupCodes } Code übrig
       *[other] Noch { $numBackupCodes } Codes übrig
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Beim Senden eines Codes an Ihre Telefonnummer zur Wiederherstellung ist ein Fehler aufgetreten
signin-recovery-method-send-code-error-description = Bitte versuchen Sie es später erneut oder verwenden Sie Ihre Sicherungs-Authentifizierungscodes.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Mit Wiederherstellungsmethode anmelden

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Anmelden
signin-recovery-code-sub-heading = Sicherungs-Authentifizierungscode eingeben
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Geben Sie einen der Einmalcodes ein, die Sie beim Einrichten der Zwei-Schritt-Authentifizierung gespeichert haben.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = 10-stelligen Code eingeben
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Bestätigen
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Telefonnummer zur Wiederherstellung verwenden
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Haben Sie sich ausgesperrt?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Sicherungs-Authentifizierungscode erforderlich
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Beim Senden eines Codes an Ihre Telefonnummer zur Wiederherstellung ist ein Fehler aufgetreten
signin-recovery-code-use-phone-failure-description = Bitte versuchen Sie es später erneut.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Mit Sicherungs-Authentifizierungscode anmelden

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Anmelden
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Wiederherstellungscode eingeben
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Ein sechsstelliger Code wurde per SMS an die Telefonnummer gesendet, die auf <span>{ $lastFourPhoneDigits }</span> endet. Dieser Code läuft nach 5 Minuten ab. Geben Sie diesen Code an niemanden weiter.
signin-recovery-phone-input-label = 6-stelligen Code eingeben
signin-recovery-phone-code-submit-button = Bestätigen
signin-recovery-phone-resend-code-button = Code erneut senden
signin-recovery-phone-resend-success = Code gesendet
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Haben Sie sich ausgesperrt?
signin-recovery-phone-send-code-error-heading = Beim Senden eines Codes ist ein Fehler aufgetreten
signin-recovery-phone-code-verification-error-heading = Beim Bestätigen Ihres Codes ist ein Fehler aufgetreten
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Bitte versuchen Sie es später erneut.
signin-recovery-phone-invalid-code-error-description = Der Code ist ungültig oder abgelaufen.
signin-recovery-phone-invalid-code-error-link = Stattdessen Sicherungs-Authentifizierungscodes verwenden?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Erfolgreich angemeldet. Es gelten möglicherweise Beschränkungen, wenn Sie Ihre Telefonnummer erneut verwenden.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Mit Wiederherstellungsnummer anmelden

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Vielen Dank für Ihre Wachsamkeit
signin-reported-message = Unser Team wurde benachrichtigt. Meldungen wie diese helfen uns bei der Abwehr von Eindringlingen.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Anmeldeversuch gemeldet

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Geben Sie den Bestätigungscode <span>für Ihr { -product-mozilla-account }</span> ein
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Geben Sie innerhalb von fünf Minuten den Code ein, der an <email>{ $email }</email> gesendet wurde.
signin-token-code-input-label-v2 = 6-stelligen Code eingeben
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Bestätigen
signin-token-code-code-expired = Code abgelaufen?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Neuen Code per E-Mail senden.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Neuen Code in { $seconds } Sekunde per E-Mail senden
       *[other] Neuen Code in { $seconds } Sekunden per E-Mail senden
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Bestätigungscode erforderlich
signin-token-code-resend-error = Etwas ist schiefgelaufen. Es konnte kein neuer Code gesendet werden.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } wird versuchen, Sie nach der Anmeldung zurückzuleiten, um eine E-Mail-Maske zu verwenden.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Anmeldung per E-Mail-Code bestätigen

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Anmelden
signin-totp-code-subheader-v2 = Code für Zwei-Schritt-Authentifizierung eingeben
signin-totp-code-instruction-v4 = Überprüfen Sie Ihre <strong>Authentifizierungs-App</strong>, um Ihre Anmeldung zu bestätigen.
signin-totp-code-input-label-v4 = 6-stelligen Code eingeben
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Warum werden Sie um eine Authentifizierung gebeten?
signin-totp-code-aal-banner-content = Sie haben die Zwei-Schritt-Authentifizierung für Ihr Konto eingerichtet, haben sich aber noch nicht mit einem Code auf diesem Gerät angemeldet.
signin-totp-code-aal-sign-out = Von diesem Gerät abmelden
signin-totp-code-aal-sign-out-error = Beim Abmelden ist ein Fehler aufgetreten.
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Bestätigen
signin-totp-code-other-account-link = Ein anderes Konto verwenden
signin-totp-code-recovery-code-link = Probleme bei der Codeeingabe?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Authentifizierungscode erforderlich
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } wird versuchen, Sie nach der Anmeldung zurückzuleiten, um eine E-Mail-Maske zu verwenden.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Anmelden mit Zwei-Schritt-Authentifizierung

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Diese Anmeldung autorisieren
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Sehen Sie in Ihrem E-Mail-Postfach nach dem Autorisierungscode, der an { $email } gesendet wurde.
signin-unblock-code-input = Autorisierungscode eingeben
signin-unblock-submit-button = Weiter
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Autorisierungscode erforderlich
signin-unblock-code-incorrect-length = Der Autorisierungscode muss 8 Zeichen enthalten
signin-unblock-code-incorrect-format-2 = Der Autorisierungscode darf nur Buchstaben und/oder Zahlen enthalten
signin-unblock-resend-code-button = Weder in Ihrem Posteingang noch im Spam-Ordner? Erneut senden
signin-unblock-support-link = Warum geschieht dies?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } wird versuchen, Sie nach der Anmeldung zurückzuleiten, um eine E-Mail-Maske zu verwenden.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Diese Anmeldung autorisieren

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Ihre E-Mail-Adresse bestätigen
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Geben Sie den Bestätigungscode <span>für Ihr { -product-mozilla-account }</span> ein
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Geben Sie innerhalb von fünf Minuten den Code ein, der an <email>{ $email }</email> gesendet wurde.
confirm-signup-code-input-label = 6-stelligen Code eingeben
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Bestätigen
confirm-signup-code-sync-button = Mit Synchronisierung beginnen
confirm-signup-code-code-expired = Code abgelaufen?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Neuen Code per E-Mail senden.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Neuen Code in { $seconds } Sekunde per E-Mail senden
       *[other] Neuen Code in { $seconds } Sekunden per E-Mail senden
    }
confirm-signup-code-success-alert = Konto erfolgreich bestätigt
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Bestätigungscode ist erforderlich
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } wird versuchen, Sie nach der Anmeldung zurückzuleiten, um eine E-Mail-Maske zu verwenden.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Passwort erstellen
signup-relay-info = Sie benötigen ein Passwort, um Ihre maskierten E-Mail-Adressen sicher zu verwalten und auf die Sicherheitswerkzeuge von { -brand-mozilla } zuzugreifen.
signup-sync-info = Synchronisieren Sie Ihre Passwörter, Lesezeichen und mehr überall dort, wo Sie { -brand-firefox } verwenden.
signup-sync-info-with-payment = Synchronisieren Sie Ihre Passwörter, Zahlungsmethoden, Lesezeichen und mehr überall dort, wo Sie { -brand-firefox } verwenden.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-Mail-Adresse ändern
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Konto erstellen

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Sync ist aktiviert
signup-confirmed-sync-success-banner = { -product-mozilla-account } bestätigt
signup-confirmed-sync-button = Lossurfen
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Ihre Passwörter, Zahlungsmethoden, Adressen, Lesezeichen, Chronik und mehr werden überall synchronisiert, wo Sie { -brand-firefox } verwenden.
signup-confirmed-sync-description-v2 = Ihre Passwörter, Adressen, Lesezeichen, Chronik und mehr können überall synchronisiert werden, wo Sie { -brand-firefox } verwenden.
signup-confirmed-sync-add-device-link = Weiteres Gerät hinzufügen
signup-confirmed-sync-manage-sync-button = Synchronisierung verwalten
signup-confirmed-sync-set-password-success-banner = Sync-Passwort erstellt
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Sync ist aktiviert

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox }-Update erforderlich
update-firefox-description = Ihr { -product-mozilla-account } verwendet Funktionen, die in Ihrer Version von { -brand-firefox } nicht unterstützt werden. Bitte laden Sie die neueste Version von { -brand-firefox } herunter und installieren Sie diese, um fortzufahren.
update-firefox-download-button = Neueste Version herunterladen
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } muss aktualisiert werden
