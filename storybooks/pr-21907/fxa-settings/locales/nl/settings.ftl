# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Er is een nieuwe code naar uw e-mailadres verzonden.
resend-link-success-banner-heading = Er is een nieuwe koppeling naar uw e-mailadres verzonden.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Voeg { $accountsEmail } toe aan uw contacten om een probleemloze levering te garanderen.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Terug
button-back-title = Terug

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Downloaden en doorgaan
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Sorry, er is een probleem opgetreden bij het downloaden van uw accountherstelsleutel.

## ButtonPasskeySignin

button-passkey-signin = Aanmelden met wachtwoordsleutel
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Veilig aanmelden…

## Dark mode toggle

dark-mode-toggle-light = Licht
dark-mode-toggle-dark = Donker
dark-mode-toggle-system = Systeem
dark-mode-toggle-label = Thema wisselen

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Gedownload
datablock-copy =
    .message = Gekopieerd
datablock-print =
    .message = Afgedrukt

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Code gekopieerd
       *[other] Codes gekopieerd
    }
datablock-download-success =
    { $count ->
        [one] Code gedownload
       *[other] Codes gedownload
    }
datablock-print-success =
    { $count ->
        [one] Code afgedrukt
       *[other] Codes afgedrukt
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Gekopieerd

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (geschat)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (geschat)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (geschat)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (geschat)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Locatie onbekend
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } op { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } op { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-adres: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Ontvang { -brand-firefox } waar u ook bent
firefox-promo-banner-mobile-description = Synchroniseer uw tabbladen, bladwijzers en wachtwoorden op al uw apparaten. Bovendien blijft alles veilig versleuteld.
firefox-promo-banner-mobile-cta = Een apparaat verbinden
firefox-promo-banner-switch-heading = Snel om te schakelen. Snel gewend.
firefox-promo-banner-switch-description = Wanneer u naar { -brand-firefox } overschakelt, kunt u uw bladwijzers, wachtwoorden, geschiedenis en meer meenemen, zodat u naadloos kunt surfen.
firefox-promo-banner-switch-cta = Overstappen naar { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Footer
# Link to the Mozilla accounts help site
footer-help-link = Help
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Taal en thema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Taal
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Thema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Thema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Wachtwoord
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Herhaal wachtwoord
form-password-with-inline-criteria-signup-submit-button = Account aanmaken
form-password-with-inline-criteria-reset-new-password =
    .label = Nieuw wachtwoord
form-password-with-inline-criteria-confirm-password =
    .label = Bevestig wachtwoord
form-password-with-inline-criteria-reset-submit-button = Nieuw wachtwoord aanmaken
form-password-with-inline-criteria-old-password-label =
    .label = Oude wachtwoord
form-password-with-inline-criteria-change-password-submit-button = Wachtwoord wijzigen
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Wachtwoord
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Herhaal wachtwoord
form-password-with-inline-criteria-set-password-submit-button = Begin met synchroniseren
form-password-with-inline-criteria-match-error = Wachtwoorden komen niet overeen
form-password-with-inline-criteria-sr-too-short-message = Wachtwoord dient ten minste 8 tekens te bevatten.
form-password-with-inline-criteria-sr-not-email-message = Wachtwoord mag niet uw e-mailadres bevatten.
form-password-with-inline-criteria-sr-not-common-message = Wachtwoord mag geen veelgebruikt wachtwoord zijn.
form-password-with-inline-criteria-sr-requirements-met = Het ingevoerde wachtwoord voldoet aan alle wachtwoordvereisten.
form-password-with-inline-criteria-sr-passwords-match = Ingevoerde wachtwoorden komen overeen.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Dit veld is verplicht

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Voer een { $codeLength }-cijferige code in om door te gaan
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Voer een code van { $codeLength } tekens in om door te gaan
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-accountherstelsleutel
get-data-trio-title-backup-verification-codes = Reserve-authenticatiecodes
get-data-trio-download-2 =
    .aria-label = Downloaden
    .title = Downloaden
get-data-trio-copy-2 =
    .aria-label = Kopiëren
    .title = Kopiëren
get-data-trio-print-2 =
    .aria-label = Afdrukken
    .title = Afdrukken

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Waarschuwing
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Attentie
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Waarschuwing
authenticator-app-aria-label =
    .aria-label = Authenticator-toepassing
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-authenticatiecodes ingeschakeld
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-authenticatiecodes uitgeschakeld
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Herstel-sms ingeschakeld
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Herstel-sms uitgeschakeld
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Canadese vlag
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Vinkje
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Geslaagd
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Ingeschakeld
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Punthaak naar rechts
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Bericht sluiten
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Code
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Bewerken
error-icon-aria-label =
    .aria-label = Fout
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Informatie
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Amerikaanse vlag
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Laden
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Wachtwoordsleutel
hearts-broken-image-aria-label =
    .aria-label = Een computer en een mobiele telefoon en op beide een afbeelding van een gebroken hart
hearts-verified-image-aria-label =
    .aria-label = Een computer en een mobiele telefoon en een tablet met op elk een kloppend hart
signin-recovery-code-image-description =
    .aria-label = Document dat verborgen tekst bevat.
signin-totp-code-image-label =
    .aria-label = Een apparaat met een verborgen 6-cijferige code.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Illustratie om een sleutel voor accountherstel weer te geven.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Illustratie om een sleutel voor accountherstel weer te geven.
password-image-aria-label =
    .aria-label = Een illustratie om het invoeren van een wachtwoord weer te geven.
lightbulb-aria-label =
    .aria-label = Illustratie om het maken van een opslaghint weer te geven.
email-code-image-aria-label =
    .aria-label = Illustratie om een e-mailbericht met een code weer te geven.
recovery-phone-image-description =
    .aria-label = Mobiel apparaat dat een code per sms ontvangt.
recovery-phone-code-image-description =
    .aria-label = Code ontvangen op een mobiel apparaat.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobiel apparaat met sms-mogelijkheden
backup-authentication-codes-image-aria-label =
    .aria-label = Apparaatscherm met codes
sync-clouds-image-aria-label =
    .aria-label = Wolken met een synchronisatiepictogram
confetti-falling-image-aria-label =
    .aria-label = Geanimeerde vallende confetti
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-venster met een ronde badge met een groen vinkje en ‘VPN’, wat aangeeft dat de VPN actief is.
sync-devices-image-aria-label =
    .aria-label = Een desktopbrowser en een mobiele telefoon, beide synchroniserend, met de { -brand-firefox }-mascotte ernaast
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Illustratie om een succesvolle wachtwoordwijziging weer te geven.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = U bent aangemeld bij { -brand-firefox }.
inline-recovery-key-setup-create-header = Beveilig uw account
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Hebt u even de tijd om uw gegevens te beschermen?
inline-recovery-key-setup-info = Maak een accountherstelsleutel aan, zodat u uw gesynchroniseerde navigatiegegevens kunt herstellen als u ooit uw wachtwoord vergeet.
inline-recovery-key-setup-start-button = Accountherstelsleutel aanmaken
inline-recovery-key-setup-later-button = Later

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Wachtwoord verbergen
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Wachtwoord tonen
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Uw wachtwoord is momenteel zichtbaar op het scherm.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Uw wachtwoord is momenteel verborgen.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Uw wachtwoord is nu zichtbaar op het scherm.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Uw wachtwoord is nu verborgen.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Land selecteren
input-phone-number-enter-number = Voer telefoonnummer in
input-phone-number-country-united-states = Verenigde Staten
input-phone-number-country-canada = Canada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Herinitialisatiekoppeling beschadigd
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Bevestigingskoppeling beschadigd
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Koppeling beschadigd
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Meldingskoppeling beschadigd
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = De koppeling waarop u hebt geklikt miste tekens en is mogelijk beschadigd geraakt door uw e-mailclient. Kopieer het adres zorgvuldig en probeer het opnieuw.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Nieuwe koppeling ontvangen

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Wachtwoord onthouden?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Hebt u een wachtwoordsleutel of weet u uw wachtwoord nog?
# link navigates to the sign in page
remember-password-signin-link = Aanmelden

## Locale Toggle Component

locale-toggle-select-label = Taal selecteren
locale-toggle-browser-default = Browserstandaard
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Ongeldige aanvraag
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Ongeldige aanvraag

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Rond het koppelen af in de app
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Deze pagina sluiten
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Tik op het <b>app-menu</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Aanmelden</b> en scan de code
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Meer info

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Kies een sterk wachtwoord dat u niet op andere websites hebt gebruikt. Zorg ervoor dat het aan de beveiligingsvereisten voldoet:
password-strength-short-instruction = Kies een sterk wachtwoord:
password-strength-inline-min-length = Ten minste 8 tekens
password-strength-inline-not-email = Niet uw e-mailadres
password-strength-inline-not-common = Geen veelgebruikt wachtwoord
password-strength-inline-confirmed-must-match = Bevestiging komt overeen met het nieuwe wachtwoord
password-strength-inline-passwords-match = Wachtwoorden komen overeen

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Uw telefoon. Uw regels.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Ga verder waar u was gebleven, waar u ook heen gaat
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Uw tabbladen en meer, klaar op uw telefoon
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = De browser die u vertrouwt, op uw telefoon
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Dezelfde { -brand-firefox }. Ander scherm.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Uw privacy moet hier niet stoppen
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Houd meer van uw navigatie voor uzelf
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Uw telefoon kan wat minder ruis gebruiken
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Neem rustiger navigeren met u mee
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Scan om de mobiele app te downloaden
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-code om de mobiele { -brand-firefox }-app te downloaden. Richt de camera van uw telefoon op de rechterbenedenhoek van uw scherm om de code te scannen.

## Notification Promo Banner component

account-recovery-notification-cta = Aanmaken
account-recovery-notification-header-value = Verlies uw gegevens niet als u uw wachtwoord vergeet
account-recovery-notification-header-description = Maak een accountherstelsleutel aan, zodat u uw gesynchroniseerde navigatiegegevens kunt herstellen als u ooit uw wachtwoord vergeet.
recovery-phone-promo-cta = Hersteltelefoonnummer toevoegen
recovery-phone-promo-heading = Voeg extra bescherming toe aan uw account met een hersteltelefoonnummer
recovery-phone-promo-description = U kunt zich nu aanmelden met een eenmalig wachtwoord via sms als u uw app voor tweestapsauthenticatie niet kunt gebruiken.
recovery-phone-promo-info-link = Meer info over herstel en simswaprisico
promo-banner-dismiss-button =
    .aria-label = Banner sluiten

## Ready component

ready-complete-set-up-instruction = Voltooi de installatie door uw nieuwe wachtwoord op uw andere { -brand-firefox }-apparaten in te vullen.
manage-your-account-button = Uw account beheren
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = U kunt { $serviceName } nu gebruiken
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = U bent nu klaar om accountinstellingen te gebruiken
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Uw account is gereed!
ready-continue = Doorgaan
sign-in-complete-header = Aanmelding bevestigd
sign-up-complete-header = Account bevestigd
primary-email-verified-header = Primair e-mailadres bevestigd
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Aanmelding bevestigd
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Account bevestigd
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Primair e-mailadres bevestigd

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Plaatsen om uw sleutel op te slaan:
flow-recovery-key-download-storage-ideas-folder-v2 = Map op beveiligd apparaat
flow-recovery-key-download-storage-ideas-cloud = Vertrouwde cloudopslag
flow-recovery-key-download-storage-ideas-print-v2 = Afgedrukt fysiek exemplaar
flow-recovery-key-download-storage-ideas-pwd-manager = Wachtwoordenbeheerder

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Voeg een hint toe om uw sleutel te vinden
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Deze hint helpt u herinneren waar u uw accountherstelsleutel hebt opgeslagen. We kunnen hem u tonen als u uw wachtwoord opnieuw instelt om uw gegevens te herstellen.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Voer een hint in (optioneel)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Voltooien
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = De hint moet minder dan 255 tekens bevatten.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = De hint mag geen onveilige Unicode-tekens bevatten. Alleen letters, cijfers, leestekens en symbolen zijn toegestaan.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Waarschuwing
password-reset-chevron-expanded = Waarschuwing samenvouwen
password-reset-chevron-collapsed = Waarschuwing uitvouwen
password-reset-warning-review-sign-in-options = Aanmeldopties bekijken om browsergegevens te behouden
password-reset-warning-have-key = Hebt u een accountherstelsleutel?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Gebruik deze om uw wachtwoord te herinitialiseren en uw browsergegevens te behouden
password-reset-warning-signed-in-device = Nog steeds aangemeld op een ander apparaat?
password-reset-warning-signed-in-device-description = Uw browsergegevens zijn mogelijk nog beschikbaar. Stel uw wachtwoord opnieuw in en meld u op dat apparaat aan om uw gegevens te herstellen en te synchroniseren.
password-reset-warning-restore-data-link = Lees hoe u browsergegevens van een aangemeld apparaat kunt herstellen
password-reset-warning-new-device = Gebruikt u een nieuw apparaat, maar geen toegang tot uw oude?
password-reset-warning-new-device-description = Nadat u uw wachtwoord opnieuw hebt ingesteld, zijn versleutelde browsergegevens op { -brand-firefox }-servers niet meer beschikbaar op dit apparaat.

## Alert Bar

alert-bar-close-message = Bericht sluiten

## User's avatar

avatar-your-avatar =
    .alt = Uw avatar
avatar-default-avatar =
    .alt = Standaardavatar

##

bento-menu-title-3 = { -brand-mozilla }-producten
bento-menu-tagline = Meer producten van { -brand-mozilla } die uw privacy beschermen
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } Browser voor desktop
bento-menu-firefox-mobile = { -brand-firefox } Browser voor mobiel
bento-menu-made-by-mozilla = Gemaakt door { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Download { -brand-firefox } op mobiel of tablet
connect-another-find-fx-mobile-2 = Zoek { -brand-firefox } in de { -google-play } en de { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Download { -brand-firefox } op { -google-play }
connect-another-app-store-image-3 =
    .alt = Download { -brand-firefox } in de { -app-store }

## Connected services section

cs-heading = Verbonden services
cs-description = Alles wat u gebruikt en waarbij u bent aangemeld.
cs-cannot-refresh =
    Sorry, er is een probleem opgetreden bij het vernieuwen van de lijst
    met verbonden services.
cs-cannot-disconnect = Client niet gevonden, verbinding kan niet worden verbroken
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Afgemeld bij { $service }
cs-refresh-button =
    .title = Verbonden services vernieuwen
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Een apparaat verbinden
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Ontbrekende of dubbele items?
cs-disconnect-sync-heading = Verbinding met Sync verbreken

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Uw navigatiegegevens blijven op <span>{ $device }</span> bestaan,
    maar er wordt niet meer met uw account gesynchroniseerd.
cs-disconnect-sync-reason-3 = Wat is de belangrijkste reden om <span>{ $device }</span> te ontkoppelen?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Het apparaat is:
cs-disconnect-sync-opt-suspicious = Verdacht
cs-disconnect-sync-opt-lost = Verloren of gestolen
cs-disconnect-sync-opt-old = Oud of vervangen
cs-disconnect-sync-opt-duplicate = Een duplicaat
cs-disconnect-sync-opt-not-say = Zeg ik liever niet

##

cs-disconnect-advice-confirm = Oké, begrepen
cs-disconnect-lost-advice-heading = Verloren of gestolen apparaat ontkoppeld
cs-disconnect-lost-advice-content-3 = Omdat uw apparaat verloren of gestolen is dient u, om uw gegevens veilig te houden, het wachtwoord van uw { -product-mozilla-account } te wijzigen in uw accountinstellingen. U kunt het beste ook informatie bij de producent van uw apparaat opzoeken over het op afstand wissen van uw gegevens.
cs-disconnect-suspicious-advice-heading = Verdacht apparaat ontkoppeld
cs-disconnect-suspicious-advice-content-2 = Als het ontkoppelde apparaat inderdaad verdacht is, dient u, om uw gegevens veilig te houden, het wachtwoord van uw { -product-mozilla-account } te wijzigen in uw accountinstellingen. U kunt het beste ook alle overige wachtwoorden die u in { -brand-firefox } hebt opgeslagen wijzigen door in de adresbalk about:logins in te typen.
cs-sign-out-button = Afmelden

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = De ingebouwde VPN van { -brand-firefox }

## Data collection section

dc-heading = Gegevensverzameling en -gebruik
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-browser
dc-subheader-content-2 = { -product-mozilla-accounts } toestaan om technische en interactiegegevens naar { -brand-mozilla } te verzenden.
dc-subheader-ff-content = Als u de technische- en interactiegegevensinstellingen van uw { -brand-firefox }-browser wilt bekijken of bijwerken, opent u de instellingen van { -brand-firefox } en navigeert u naar Privacy en Beveiliging.
dc-opt-out-success-2 = Afmelden succesvol. { -product-mozilla-accounts } stuurt geen technische of interactiegegevens naar { -brand-mozilla }.
dc-opt-in-success-2 = Bedankt! Door deze gegevens te delen helpt u ons { -product-mozilla-accounts } te verbeteren.
dc-opt-in-out-error-2 = Sorry, er is een probleem opgetreden bij het wijzigen van uw voorkeur voor gegevensverzameling
dc-learn-more = Meer info

## Synced data row

dc-subheader-synced-data = Gesynchroniseerde gegevens
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Op de servers van { -brand-mozilla } opgeslagen gesynchroniseerde gegevens verwijderen. Hierdoor worden niet automatisch gegevens op uw apparaten verwijderd of synchronisatie uitgeschakeld. <accountSettingsLink>Ga naar Account en synchronisatie</accountSettingsLink> in de { -brand-firefox }-instellingen om te beheren wat op dit apparaat wordt gesynchroniseerd.
dc-synced-data-delete-button = Gesynchroniseerde gegevens verwijderen
drop-down-menu-title-2 = { -product-mozilla-account }-menu
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Aangemeld als
drop-down-menu-sign-out = Afmelden
drop-down-menu-sign-out-error-2 = Sorry, er is een probleem opgetreden bij het afmelden

## Flow Container

flow-container-back = Terug

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Stap 1 van 2
delete-sync-data-confirm-pwd-heading = Voer uw wachtwoord opnieuw in voor de veiligheid
delete-sync-data-confirm-pwd-input-label = Voer uw wachtwoord in
delete-sync-data-confirm-pwd-submit-button = Doorgaan

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Stap 2 van 2
delete-sync-data-heading = Gesynchroniseerde gegevens verwijderen?
delete-sync-data-content = Dit verwijdert uw gesynchroniseerde gegevens van de servers van { -brand-mozilla }, niet van uw apparaten. Als synchronisatie is ingeschakeld, worden uw gegevens terug gesynchroniseerd met de servers van { -brand-mozilla }. De synchronisatie zal doorgaan, waar u ook bent aangemeld.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (dit apparaat)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Onbekend apparaat
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Meld u af om het synchroniseren van gegevens te stoppen
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Afmelden
delete-sync-data-cancel = Annuleren
delete-sync-data-delete = Verwijderen
delete-sync-data-delete-and-sign-out = Verwijderen en afmelden

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Voer uw wachtwoord opnieuw in voor de veiligheid
flow-recovery-key-confirm-pwd-input-label = Voer uw wachtwoord in
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Accountherstelsleutel aanmaken
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Nieuwe accountherstelsleutel aanmaken

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Accountherstelsleutel aangemaakt – Download en bewaar deze nu
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Met deze sleutel kunt u uw gegevens herstellen als u uw wachtwoord bent vergeten. Download hem nu en bewaar hem op een plek die u kunt onthouden – u kunt later niet meer terugkeren naar deze pagina.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Doorgaan zonder downloaden

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Sleutel voor accountherstel aangemaakt

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Maak een accountherstelsleutel aan voor het geval u uw wachtwoord vergeet
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Uw accountherstelsleutel wijzigen
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = We versleutelen navigatiegegevens – wachtwoorden, bladwijzers en meer. Het is geweldig voor de privacy, maar u kunt uw gegevens verliezen als u uw wachtwoord vergeet.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Daarom is het maken van een accountherstelsleutel zo belangrijk – u kunt deze gebruiken om uw gegevens te herstellen.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Beginnen
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Annuleren

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Maak verbinding met uw authenticator-app
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Stap 1:</strong> scan deze QR-code met een authenticator-app, zoals Duo of Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = QR-code voor het instellen van authenticatie in twee stappen. Scan deze of kies ‘Kunt u de QR-code niet scannen?’ om in plaats daarvan een geheime sleutel voor installatie op te halen.
flow-setup-2fa-cant-scan-qr-button = Kunt u de QR-code niet scannen?
flow-setup-2fa-manual-key-heading = Code handmatig invoeren
flow-setup-2fa-manual-key-instruction = <strong>Stap 1:</strong> voer deze code in de authenticator-app van uw voorkeur in.
flow-setup-2fa-scan-qr-instead-button = QR-code scannen?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Meer info over authenticator-apps
flow-setup-2fa-button = Doorgaan
flow-setup-2fa-step-2-instruction = <strong>Stap 2:</strong> voer de code van uw authenticator-app in.
flow-setup-2fa-input-label = Voer 6-cijferige code in
flow-setup-2fa-code-error = Ongeldige of verlopen code. Controleer uw authenticator-app en probeer het opnieuw.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Kies een herstelmethode
flow-setup-2fa-backup-choice-description = Dit maakt aanmelden mogelijk als u geen toegang hebt tot uw mobiele apparaat of authenticator-app.
flow-setup-2fa-backup-choice-phone-title = Hersteltelefoonnummer
flow-setup-2fa-backup-choice-phone-badge = Meest eenvoudig
flow-setup-2fa-backup-choice-phone-info = Ontvang een herstelcode via sms. Momenteel beschikbaar in de VS en Canada.
flow-setup-2fa-backup-choice-code-title = Reserve-authenticatiecodes
flow-setup-2fa-backup-choice-code-badge = Meest veilig
flow-setup-2fa-backup-choice-code-info = Maak en bewaar authenticatiecodes voor eenmalig gebruik.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Meer over herstel en simswaprisico

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Voer reserve-authenticatiecode in
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Bevestig dat u uw codes hebt opgeslagen door er een in te voeren. Zonder deze codes kunt u zich mogelijk niet aanmelden als u uw authenticator-app niet hebt.
flow-setup-2fa-backup-code-confirm-code-input = Voer code van 10 tekens in
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Voltooien

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Reserve-authenticatiecodes opslaan
flow-setup-2fa-backup-code-dl-save-these-codes = Bewaar deze op een plek die u kunt onthouden. Als u geen toegang hebt tot uw authenticator-app, moet u een van de codes invoeren om aan te melden.
flow-setup-2fa-backup-code-dl-button-continue = Doorgaan

##

flow-setup-2fa-inline-complete-success-banner = Authenticatie in twee stappen ingeschakeld
flow-setup-2fa-inline-complete-success-banner-description = Om al uw verbonden apparaten te beschermen, dient u zich overal waar u deze account gebruikt af te melden en vervolgens weer aan te melden met uw nieuwe authenticatie in twee stappen.
flow-setup-2fa-inline-complete-backup-code = Reserve-authenticatiecodes
flow-setup-2fa-inline-complete-backup-phone = Hersteltelefoonnummer
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } code resterend
       *[other] { $count } codes resterend
    }
flow-setup-2fa-inline-complete-backup-code-description = Dit is de veiligste herstelmethode als u zich niet kunt aanmelden met uw mobiele apparaat of authenticator-app.
flow-setup-2fa-inline-complete-backup-phone-description = Dit is de eenvoudigste herstelmethode als u zich niet kunt aanmelden met uw authenticator-app.
flow-setup-2fa-inline-complete-learn-more-link = Hoe dit uw account beschermt
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Doorgaan naar { $serviceName }
flow-setup-2fa-prompt-heading = Authenticatie in twee stappen instellen
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } vereist dat u authenticatie in twee stappen instelt om uw account veilig te houden.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Met succes aangemeld met wachtwoordsleutel
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } vereist ook authenticatie in twee stappen voor uw { -product-mozilla-account }. Na het instellen hebt u deze niet meer nodig als u zich aanmeldt met een wachtwoordsleutel.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = U kunt elk van <authenticationAppsLink>deze authenticator-apps</authenticationAppsLink> gebruiken om verder te gaan.
flow-setup-2fa-prompt-continue-button = Doorgaan

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Voer verificatiecode in
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Er is per sms een 6-cijferige code verstuurd naar <span>{ $phoneNumber }</span>. Deze code verloopt na 5 minuten.
flow-setup-phone-confirm-code-input-label = Voer 6-cijferige code in
flow-setup-phone-confirm-code-button = Bevestigen
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Code verlopen?
flow-setup-phone-confirm-code-resend-code-button = Code nogmaals versturen
flow-setup-phone-confirm-code-resend-code-success = Code verzonden
flow-setup-phone-confirm-code-success-message-v2 = Hersteltelefoonnummer toegevoegd
flow-change-phone-confirm-code-success-message = Hersteltelefoonnummer gewijzigd
flow-setup-phone-submit-number-heading = Verifieer uw telefoonnummer
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = U ontvangt een sms van { -brand-mozilla } met een code om uw nummer te verifiëren. Deel deze code met niemand.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Hersteltelefoonnummers zijn alleen beschikbaar in de Verenigde Staten en Canada. VoIP-nummers en telefoonmaskers worden niet aanbevolen.
flow-setup-phone-submit-number-legal = Door uw nummer op te geven, gaat u ermee akkoord dat we dit opslaan, zodat we u kunnen sms’en voor uitsluitend accountverificatie. Er kunnen kosten voor berichten en gegevens van toepassing zijn.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Code verzenden

## HeaderLockup component, the header in account settings

header-menu-open = Menu sluiten
header-menu-closed = Websitenavigatiemenu
header-back-to-top-link =
    .title = Naar boven
header-back-to-settings-link =
    .title = Terug naar instellingen voor { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Help

## Linked Accounts section

la-heading = Gekoppelde accounts
la-description = U hebt toegang tot de volgende accounts geautoriseerd.
la-unlink-button = Ontkoppelen
la-unlink-account-button = Ontkoppelen
la-set-password-button = Wachtwoord instellen
la-unlink-heading = Ontkoppelen van externe account
la-unlink-content-3 = Weet u zeker dat u uw account wilt ontkoppelen? Als u uw account ontkoppelt, wordt u niet automatisch afgemeld bij uw verbonden services. Om dat te doen, moet u zich handmatig afmelden vanuit de sectie Verbonden services.
la-unlink-content-4 = Voordat u uw account ontkoppelt, moet u een wachtwoord instellen. Zonder wachtwoord kunt u niet aanmelden nadat u uw account hebt ontkoppeld.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Sluiten
modal-cancel-button = Annuleren
modal-default-confirm-button = Bevestigen

## ModalMfaProtected

modal-mfa-protected-title = Voer bevestigingscode in
modal-mfa-protected-subtitle = Help ons te controleren dat u het bent die uw accountgegevens wijzigt
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Voer binnen { $expirationTime } minuut de code in die naar <email>{ $email }</email> is verzonden.
       *[other] Voer binnen { $expirationTime } minuten de code in die naar <email>{ $email }</email> is verzonden.
    }
modal-mfa-protected-input-label = Voer 6-cijferige code in
modal-mfa-protected-cancel-button = Annuleren
modal-mfa-protected-confirm-button = Bevestigen
modal-mfa-protected-code-expired = Code verlopen?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Nieuwe code versturen per e-mail.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = De klok van uw apparaat staat niet juist. Corrigeer de datum en tijd op uw apparaat en probeer het opnieuw.

## Modal Verify Session

mvs-verify-your-email-2 = Bevestig uw e-mailadres
mvs-enter-verification-code-2 = Voer uw bevestigingscode in
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Voer binnen 5 minuten de bevestigingscode in die naar <email>{ $email }</email> is verzonden.
msv-cancel-button = Annuleren
msv-submit-button-2 = Bevestigen

## Settings Nav

nav-settings = Instellingen
nav-profile = Profiel
nav-security = Beveiliging
nav-connected-services = Verbonden services
nav-data-collection = Gegevensverzameling en -gebruik
nav-paid-subs = Betaalde abonnementen
nav-email-prefs = E-mailvoorkeuren

## Page2faChange

page-2fa-change-title = Authenticatie in twee stappen wijzigen
page-2fa-change-success = Authenticatie in twee stappen is bijgewerkt
page-2fa-change-success-additional-message = Om al uw verbonden apparaten te beschermen, dient u zich overal waar u deze account gebruikt af te melden en vervolgens weer aan te melden met uw nieuwe authenticatie in twee stappen.
page-2fa-change-totpinfo-error = Er is een fout opgetreden bij het vervangen van uw app voor authenticatie in twee stappen. Probeer het later opnieuw.
page-2fa-change-qr-instruction = <strong>Stap 1:</strong> scan deze QR-code met een authenticator-app, zoals Duo of Google Authenticator. Dit creëert een nieuwe verbinding, oude verbindingen zullen niet meer werken.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Reserve-authenticatiecodes
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Er is een probleem opgetreden bij het vervangen van uw reserve-authenticatiecodes
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Er is een probleem opgetreden bij het aanmaken van uw reserve-authenticatiecodes
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Reserve-authenticatiecodes bijgewerkt
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Reserve-authenticatiecodes aangemaakt
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Bewaar deze op een plek die u kunt onthouden. Uw oude codes worden vervangen nadat u de volgende stap hebt voltooid.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Bevestig dat u uw codes hebt opgeslagen door er één in te voeren. Uw oude reserve-authenticatiecodes worden uitgeschakeld zodra deze stap is voltooid.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Onjuiste reserve-authenticatiecode

## Page2faSetup

page-2fa-setup-title = Authenticatie in twee stappen
page-2fa-setup-totpinfo-error = Er is een fout opgetreden bij het instellen van authenticatie in twee stappen. Probeer het later opnieuw.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Die code is niet juist. Probeer het opnieuw.
page-2fa-setup-success = Authenticatie in twee stappen is ingeschakeld
page-2fa-setup-success-additional-message = Om al uw verbonden apparaten te beschermen, dient u zich overal waar u deze account gebruikt af te melden en vervolgens weer aan te melden met authenticatie in twee stappen.

## Avatar change page

avatar-page-title =
    .title = Profielfoto
avatar-page-add-photo = Foto toevoegen
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Foto maken
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Foto verwijderen
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Foto opnieuw maken
avatar-page-cancel-button = Annuleren
avatar-page-save-button = Opslaan
avatar-page-saving-button = Opslaan…
avatar-page-zoom-out-button =
    .title = Uitzoomen
avatar-page-zoom-in-button =
    .title = Inzoomen
avatar-page-rotate-button =
    .title = Roteren
avatar-page-camera-error = Kon camera niet initialiseren
avatar-page-new-avatar =
    .alt = nieuwe profielafbeelding
avatar-page-file-upload-error-3 = Er is een probleem opgetreden bij het uploaden van uw profielafbeelding
avatar-page-delete-error-3 = Er is een probleem opgetreden bij het verwijderen van uw profielafbeelding
avatar-page-image-too-large-error-2 = De afbeeldingsbestandsgrootte is te groot om te uploaden

## Password change page

pw-change-header =
    .title = Wachtwoord wijzigen
pw-8-chars = Ten minste 8 tekens
pw-not-email = Niet uw e-mailadres
pw-change-must-match = Nieuw wachtwoord komt overeen met bevestiging
pw-commonly-used = Geen veelgebruikt wachtwoord
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Blijf veilig – gebruik wachtwoorden niet opnieuw. Meer tips om <linkExternal>sterke wachtwoorden te maken</linkExternal>.
pw-change-cancel-button = Annuleren
pw-change-save-button = Opslaan
pw-change-forgot-password-link = Wachtwoord vergeten?
pw-change-current-password =
    .label = Voer huidig wachtwoord in
pw-change-new-password =
    .label = Voer nieuw wachtwoord in
pw-change-confirm-password =
    .label = Bevestig nieuw wachtwoord
pw-change-success-alert-2 = Wachtwoord bijgewerkt

## Password create page

pw-create-header =
    .title = Wachtwoord aanmaken
pw-create-success-alert-2 = Wachtwoord ingesteld
pw-create-error-2 = Sorry, er is een probleem opgetreden bij het instellen van uw wachtwoord

## Delete account page

delete-account-header =
    .title = Account verwijderen
delete-account-step-1-2 = Stap 1 van 2
delete-account-step-2-2 = Stap 2 van 2
delete-account-confirm-title-4 = U hebt misschien uw { -product-mozilla-account } verbonden met een of meer van de volgende { -brand-mozilla }-producten of -diensten die u veilig en productief houden op internet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox }-gegevens  synchroniseren
delete-account-product-firefox-addons = { -brand-firefox }-add-ons
delete-account-acknowledge = Bevestig dat door uw account te verwijderen:
delete-account-chk-box-1-v4 =
    .label = Al uw betaalde abonnementen worden opgezegd
delete-account-chk-box-2 =
    .label = U opgeslagen informatie en functies in { -brand-mozilla }-producten kunt verliezen
delete-account-chk-box-3 =
    .label = Uw opgeslagen informatie mogelijk niet hersteld kan worden, als u dit e-mailadres opnieuw activeert
delete-account-chk-box-4 =
    .label = Alle extensies en thema’s die u op addons.mozilla.org hebt gepubliceerd zullen worden verwijderd
delete-account-continue-button = Doorgaan
delete-account-delete-button-passwordless = Account verwijderen
delete-account-password-input =
    .label = Voer wachtwoord in
delete-account-cancel-button = Annuleren
delete-account-delete-button-2 = Verwijderen

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Gesynchroniseerde gegevens verwijderen
delete-sync-data-back-button-title = Terug naar instellingen
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Uw gesynchroniseerde gegevens zijn van de servers van { -brand-mozilla } verwijderd.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Uw gesynchroniseerde gegevens zijn van de servers van { -brand-mozilla } verwijderd. Gegevens worden overal waar u nog bent aangemeld opnieuw gesynchroniseerd.
delete-sync-data-error = We konden uw gesynchroniseerde gegevens niet van de servers van { -brand-mozilla } verwijderen. Probeer het later opnieuw.
delete-sync-data-sign-out-error = Uw gesynchroniseerde gegevens zijn van de servers van { -brand-mozilla } verwijderd. We konden op sommige apparaten niet afmelden. Probeer het later opnieuw.

## Display name page

display-name-page-title =
    .title = Weergavenaam
display-name-input =
    .label = Voer schermnaam in
submit-display-name = Opslaan
cancel-display-name = Annuleren
display-name-update-error-2 = Er is een probleem opgetreden bij het bijwerken van uw schermnaam
display-name-success-alert-2 = Schermnaam bijgewerkt

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Wachtwoordsleutel maken…
page-passkey-add-follow-prompts = Volg de aanwijzingen op uw apparaat.
page-passkey-add-cancel = Annuleren

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Wachtwoordsleutel aangemaakt
page-passkey-add-error-system-v2 = Er is een probleem opgetreden bij het aanmaken van uw wachtwoordsleutel. Probeer het later nog eens.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Recente accountactiviteit
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Meer tonen
recent-activity-account-create-v2 = Account aangemaakt
recent-activity-account-disable-v2 = Account uitgeschakeld
recent-activity-account-enable-v2 = Account ingeschakeld
recent-activity-account-login-v2 = Accountaanmelding gestart
recent-activity-account-reset-v2 = Wachtwoordherinitialisatie gestart
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = E-mailbounces gewist
recent-activity-account-login-failure = Accountaanmeldingspoging mislukt
recent-activity-account-two-factor-added = Authenticatie in twee stappen ingeschakeld
recent-activity-account-two-factor-requested = Authenticatie in twee stappen aangevraagd
recent-activity-account-two-factor-failure = Authenticatie in twee stappen mislukt
recent-activity-account-two-factor-success = Authenticatie in twee stappen gelukt
recent-activity-account-two-factor-removed = Authenticatie in twee stappen verwijderd
recent-activity-account-password-reset-requested = Account heeft wachtwoordherinitialisatie aangevraagd
recent-activity-account-password-reset-success = Accountwachtwoord met succes opnieuw ingesteld
recent-activity-account-recovery-key-added = Accountherstelsleutel ingeschakeld
recent-activity-account-recovery-key-verification-failure = Verificatie van accountherstelsleutel mislukt
recent-activity-account-recovery-key-verification-success = Verificatie van accountherstelsleutel gelukt
recent-activity-account-recovery-key-removed = Sleutel voor accountherstel verwijderd
recent-activity-account-password-added = Nieuw wachtwoord toegevoegd
recent-activity-account-password-changed = Wachtwoord gewijzigd
recent-activity-account-secondary-email-added = Secundair e-mailadres toegevoegd
recent-activity-account-secondary-email-removed = Secundair e-mailadres verwijderd
recent-activity-account-emails-swapped = Primaire en secundaire e-mailadressen omgewisseld
recent-activity-session-destroy = Afgemeld bij sessie
recent-activity-account-recovery-phone-send-code = Hersteltelefooncode verzonden
recent-activity-account-recovery-phone-setup-complete = Instellen hersteltelefoonnummer voltooid
recent-activity-account-recovery-phone-signin-complete = Aanmelden met hersteltelefoonnummer voltooid
recent-activity-account-recovery-phone-signin-failed = Aanmeld met hersteltelefoonnummer mislukt
recent-activity-account-recovery-phone-removed = Hersteltelefoonnummer verwijderd
recent-activity-account-recovery-codes-replaced = Herstelcodes vervangen
recent-activity-account-recovery-codes-created = Herstelcodes aangemaakt
recent-activity-account-recovery-codes-signin-complete = Aanmelden met herstelcodes voltooid
recent-activity-password-reset-otp-sent = Bevestigingscode voor wachtwoordherinitialisatie verzonden
recent-activity-password-reset-otp-verified = Bevestigingscode van wachtwoordherinitialisatie geverifieerd
recent-activity-must-reset-password = Wachtwoordherinitialisatie nodig
recent-activity-account-recovery-phone-replace-complete = Hersteltelefoonnummer vervangen
recent-activity-account-recovery-phone-replace-failure = Vervanging van hersteltelefoonnummer mislukt
recent-activity-account-two-factor-replace-success = Authenticatie in twee stappen vervangen
recent-activity-account-two-factor-replace-failure = Vervanging van authenticatie in twee stappen mislukt
recent-activity-account-recovery-phone-setup-failed = Instellen hersteltelefoonnummer mislukt
recent-activity-account-recovery-phone-reset-password-complete = Wachtwoordherinitialisatie met hersteltelefoonnummer voltooid
recent-activity-account-recovery-phone-reset-password-failed = Wachtwoordherinitialisatie met hersteltelefoonnummer mislukt
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Autorisatie voor accountwijziging aangevraagd
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Accountwijziging geautoriseerd
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Autorisatie voor accountwijziging mislukt
recent-activity-account-passkey-registration-success = Wachtwoordsleutel toegevoegd
recent-activity-account-passkey-registration-failure = Registratie wachtwoordsleutel mislukt
recent-activity-account-passkey-removed = Wachtwoordsleutel verwijderd
recent-activity-account-passkey-authentication-success = Aanmelden met wachtwoordsleutel voltooid
recent-activity-account-passkey-authentication-failure = Aanmelding met wachtwoordsleutel mislukt
recent-activity-account-passwordless-login-otp-sent = Code voor aanmelden zonder wachtwoord verzonden
recent-activity-account-passwordless-login-otp-failed = Code voor aanmelden zonder wachtwoord mislukt
recent-activity-account-passwordless-login-otp-verified = Code voor aanmelden zonder wachtwoord geverifieerd
recent-activity-account-passwordless-registration-complete = Wachtwoordloze accountregistratie voltooid
recent-activity-account-recovery-codes-set = Herstelcodes ingesteld
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Wachtwoordsleutel voor synchronisatie ingeschakeld
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Synchronisatie instellen met wachtwoordsleutel mislukt
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Toegang tot wachtwoordsleutelsynchronisatie verwijderd
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Verwijderen van toegang tot wachtwoordsleutelsynchronisatie mislukt
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Wachtwoordsleutel-synchronisatietoegang verwijderd na opnieuw instellen wachtwoord
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Overige accountactiviteit

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Accountherstelsleutel
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Terug naar instellingen

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Hersteltelefoonnummer verwijderen
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Hierdoor wordt <strong>{ $formattedFullPhoneNumber }</strong> verwijderd als uw hersteltelefoonnummer.
settings-recovery-phone-remove-recommend = We raden u aan deze methode te behouden, omdat deze eenvoudiger is dan het opslaan van reserve-authenticatiecodes.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Als u de add-on verwijdert, zorg er dan voor dat u uw opgeslagen reserve-authenticatiecodes nog hebt. <linkExternal>Herstelmethoden vergelijken</linkExternal>
settings-recovery-phone-remove-button = Telefoonnummer verwijderen
settings-recovery-phone-remove-cancel = Annuleren
settings-recovery-phone-remove-success = Hersteltelefoonnummer verwijderd

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Hersteltelefoonnummer toevoegen
page-change-recovery-phone = Hersteltelefoonnummer wijzigen
page-setup-recovery-phone-back-button-title = Terug naar instellingen
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefoonnummer wijzigen

## Add secondary email page

add-secondary-email-step-1 = Stap 1 van 2
add-secondary-email-error-2 = Er is een probleem opgetreden bij het aanmaken van dit e-mailadres
add-secondary-email-page-title =
    .title = Secundair e-mailadres
add-secondary-email-enter-address =
    .label = Voer e-mailadres in
add-secondary-email-cancel-button = Annuleren
add-secondary-email-save-button = Opslaan
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = E-mailmaskers kunnen niet als secundair e-mailadres worden gebruikt

## Verify secondary email page

add-secondary-email-step-2 = Stap 2 van 2
verify-secondary-email-page-title =
    .title = Secundair e-mailadres
verify-secondary-email-verification-code-2 =
    .label = Voer uw bevestigingscode in
verify-secondary-email-cancel-button = Annuleren
verify-secondary-email-verify-button-2 = Bevestigen
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Voer binnen 5 minuten de bevestigingscode in die naar <strong>{ $email }</strong> is verzonden.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } met succes toegevoegd
verify-secondary-email-resend-code-button = Bevestigingscode opnieuw verzenden

##

# Link to delete account on main Settings page
delete-account-link = Account verwijderen
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Met succes aangemeld. Uw { -product-mozilla-account } en gegevens blijven actief.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Ontdek waar uw privégegevens zijn gelekt en neem de controle
# Links out to the Monitor site
product-promo-monitor-cta = Ontvang een gratis scan
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Ontdek een extra laag van anoniem navigeren en bescherming.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short } downloaden

## Profile section

profile-heading = Profiel
profile-picture =
    .header = Afbeelding
profile-display-name =
    .header = Weergavenaam
profile-primary-email =
    .header = Primair e-mailadres

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Stap { $currentStep } van { $numberOfSteps }.

## Security section of Setting

security-heading = Beveiliging
security-password =
    .header = Wachtwoord
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Gemaakt op { $date }
security-not-set = Niet ingesteld
security-action-create = Aanmaken
security-set-password = Stel een wachtwoord in om te synchroniseren en bepaalde accountbeveiligingsfuncties te gebruiken.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Recente accountactiviteit bekijken
signout-sync-header = Sessie verlopen
signout-sync-session-expired = Sorry, er is iets misgegaan. Meld u af vanuit het browsermenu en probeer het opnieuw.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Sessie verlopen

## SubRow component

tfa-row-backup-codes-title = Reserve-authenticatiecodes
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Geen codes beschikbaar
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } code resterend
       *[other] { $numCodesAvailable } codes resterend
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Nieuwe codes aanmaken
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Toevoegen
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Dit is de veiligste herstelmethode als u uw mobiele apparaat of authenticator-app niet kunt gebruiken.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Hersteltelefoonnummer
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Geen telefoonnummer toegevoegd
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Wijzigen
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Toevoegen
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Verwijderen
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Hersteltelefoonnummer verwijderen
tfa-row-backup-phone-delete-restriction-v2 = Als u uw hersteltelefoonnummer wilt verwijderen, voeg dan reserve-authenticatiecodes toe of schakel eerst authenticatie in twee stappen uit om te voorkomen dat u geen toegang meer hebt tot uw account.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Dit is de eenvoudigste herstelmethode als u uw authenticator-app niet kunt gebruiken.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Meer info over het risico van simkaartwisseling
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Gemaakt: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Laatst gebruikt: { $lastUsedDate }
passkey-sub-row-delete-title = Wachtwoordsleutel verwijderen
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } verwijderen
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Verwijderen
passkey-delete-modal-heading = Uw wachtwoordsleutel verwijderen?
passkey-delete-modal-content-v3 = Deze wachtwoordsleutel zal van uw account worden verwijderd. U dient zich aan te melden met een wachtwoord, een andere wachtwoordsleutel of gekoppelde account.
passkey-delete-modal-cancel-button = Annuleren
passkey-delete-modal-confirm-button = Wachtwoordsleutel verwijderen
passkey-delete-success = Wachtwoordsleutel verwijderd
passkey-delete-error = Er is een probleem opgetreden bij het verwijderen van uw wachtwoordsleutel. Probeer het over een paar minuten opnieuw.
passkey-sub-row-rename-title = Wachtwoordsleutel hernoemen
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } hernoemen
passkey-rename-modal-heading = Wachtwoordsleutel hernoemen
passkey-rename-modal-description = Voer een nieuwe naam voor deze wachtwoordsleutel in.
passkey-rename-input-label = Wachtwoordsleutelnaam
passkey-rename-save-button = Opslaan
passkey-rename-cancel-button = Annuleren
passkey-rename-error-empty = Voer een naam voor deze wachtwoordsleutel in
passkey-rename-error-too-long = De naam moet minder dan 256 tekens bevatten.
passkey-rename-error-invalid = Alleen letters, cijfers, leestekens en symbolen zijn toegestaan.
passkey-rename-error-duplicate = Er bestaat al een wachtwoordsleutel met deze naam
passkey-rename-success = Wachtwoordsleutel hernoemd
passkey-rename-error = Er is een probleem opgetreden bij het hernoemen van uw wachtwoordsleutel. Probeer het over een paar minuten opnieuw.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Uitschakelen
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Inschakelen
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Indienen…
switch-is-on = aan
switch-is-off = uit

## Sub-section row Defaults

row-defaults-action-add = Toevoegen
row-defaults-action-change = Wijzigen
row-defaults-action-disable = Uitschakelen
row-defaults-status = Geen

## UnitRowPasskey

passkey-row-header = Wachtwoordsleutels
passkey-row-enabled = Ingeschakeld
passkey-row-not-set = Niet ingesteld
passkey-row-action-create = Aanmaken
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Wachtwoordsleutel aanmaken
passkey-row-description = Maak aanmelden eenvoudiger en veiliger door uw telefoon of een ander ondersteund apparaat voor toegang tot uw account te gebruiken.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Meer info
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] U hebt alle { $count } wachtwoordsleutels gebruikt. Verwijder een wachtwoordsleutel om een nieuwe aan te maken.
       *[other] U hebt alle { $count } wachtwoordsleutels gebruikt. Verwijder een wachtwoordsleutel om een nieuwe aan te maken.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = U hebt het maximale aantal wachtwoordsleutels bereikt.

## Account recovery key sub-section on main Settings page

rk-header-1 = Accountherstelsleutel
rk-enabled = Ingeschakeld
rk-not-set = Niet ingesteld
rk-action-create = Aanmaken
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Wijzigen
rk-action-remove = Verwijderen
rk-key-removed-2 = Sleutel voor accountherstel verwijderd
rk-cannot-remove-key = Uw sleutel voor accountherstel kon niet worden verwijderd.
rk-refresh-key-1 = Accountherstelsleutel vernieuwen
rk-content-explain = Uw gegevens herstellen wanneer u uw wachtwoord vergeet.
rk-cannot-verify-session-4 = Sorry, er is een probleem opgetreden bij het bevestigen van uw sessie
rk-remove-modal-heading-1 = Accountherstelsleutel verwijderen?
rk-remove-modal-content-1 =
    Als u uw wachtwoord herinitialiseert, kunt u uw accountherstelsleutel niet gebruiken
    om toegang te krijgen tot uw gegevens. U kunt deze actie niet ongedaan maken.
rk-remove-error-2 = Uw sleutel voor accountherstel kon niet worden verwijderd
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Accountherstelsleutel verwijderen

## Secondary email sub-section on main Settings page

se-heading = Secundair e-mailadres
    .header = Secundair e-mailadres
se-cannot-refresh-email = Sorry, er is een probleem opgetreden bij het vernieuwen van dat e-mailadres.
se-cannot-resend-code-3 = Sorry, er is een probleem opgetreden bij het opnieuw verzenden van de bevestigingscode
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } is nu uw primaire e-mailadres
se-set-primary-error-2 = Sorry, er is een probleem opgetreden bij het wijzigen van uw primaire e-mailadres
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } met succes verwijderd
se-delete-email-error-2 = Sorry, er is een probleem opgetreden bij het verwijderen van dit e-mailadres
se-verify-session-3 = U moet uw huidige sessie bevestigen om deze actie uit te voeren
se-verify-session-error-3 = Sorry, er is een probleem opgetreden bij het bevestigen van uw sessie
# Button to remove the secondary email
se-remove-email =
    .title = E-mailadres verwijderen
# Button to refresh secondary email status
se-refresh-email =
    .title = E-mailadres vernieuwen
se-unverified-2 = onbevestigd
se-resend-code-2 =
    Bevestiging vereist. <button>Verzend de bevestigingscode opnieuw</button>
    als deze niet in uw Postvak IN of uw map Ongewenste post staat.
# Button to make secondary email the primary
se-make-primary = Primair maken
se-default-content = Toegang tot uw account als u niet kunt aanmelden op uw primaire e-mailadres.
se-content-note-1 =
    Noot: een secundair e-mailadres herstelt uw gegevens niet – daarvoor
    hebt u een <a>accountherstelsleutel</a> nodig.
# Default value for the secondary email
se-secondary-email-none = Geen

## Two Step Auth sub-section on Settings main page

tfa-row-header = Authenticatie in twee stappen
tfa-row-enabled = Ingeschakeld
tfa-row-disabled-status = Uitgeschakeld
tfa-row-action-add = Toevoegen
tfa-row-action-disable = Uitschakelen
tfa-row-action-change = Wijzigen
tfa-row-button-refresh =
    .title = Authenticatie in twee stappen vernieuwen
tfa-row-cannot-refresh =
    Sorry, er is een probleem opgetreden bij het vernieuwen van authenticatie
    in twee stappen.
tfa-row-enabled-description = Uw account wordt beschermd door authenticatie in twee stappen. U dient een eenmalige toegangscode vanaf uw authenticatie-app in te voeren wanneer u zich aanmeldt bij uw { -product-mozilla-account }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Hoe dit uw account beschermt
tfa-row-disabled-description-v2 = Help uw account te beveiligen door een authenticatie-app van derden te gebruiken als tweede stap om u aan te melden.
tfa-row-cannot-verify-session-4 = Sorry, er is een probleem opgetreden bij het bevestigen van uw sessie
tfa-row-disable-modal-heading = Authenticatie in twee stappen uitschakelen?
tfa-row-disable-modal-confirm = Uitschakelen
tfa-row-disable-modal-explain-1 =
    U kunt deze actie niet ongedaan maken. U hebt ook
    de optie om <linkExternal>uw reserve-authenticatiecodes te vervangen</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Authenticatie in twee stappen uitgeschakeld
tfa-row-cannot-disable-2 = Authenticatie in twee stappen kon niet worden uitgeschakeld
tfa-row-verify-session-info = U moet uw huidige sessie bevestigen om authenticatie in twee stappen in te stellen

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Door verder te gaan, gaat u akkoord met het volgende:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Servicevoorwaarden</termsLink> en <privacyLink>Privacyverklaring</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = <mozillaAccountsTos>Servicevoorwaarden</mozillaAccountsTos> en <mozillaAccountsPrivacy>Privacyverklaring</mozillaAccountsPrivacy> van { -product-mozilla-accounts(capitalization: "uppercase") }
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Door door te gaan stemt u in met de <mozillaAccountsTos>Servicevoorwaarden</mozillaAccountsTos> en <mozillaAccountsPrivacy>Privacyverklaring</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Of
continue-with-google-button = Doorgaan met { -brand-google }
continue-with-apple-button = Doorgaan met { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Onbekende account
auth-error-103 = Onjuist wachtwoord
auth-error-105-2 = Ongeldige bevestigingscode
auth-error-110 = Ongeldige token
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = U hebt het te vaak geprobeerd. Probeer het later opnieuw.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = U hebt het te vaak geprobeerd. Probeer het { $retryAfter } opnieuw.
auth-error-125 = De aanvraag is om veiligheidsredenen geblokkeerd
auth-error-129-2 = U hebt een ongeldig telefoonnummer ingevoerd. Controleer dit en probeer het opnieuw.
auth-error-138-2 = Onbevestigde sessie
auth-error-139 = Secundair e-mailadres moet anders zijn dan uw account-e-mailadres
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Dit e-mailadres is door een andere account gereserveerd. Probeer het later opnieuw of gebruik een ander e-mailadres.
auth-error-155 = TOTP-token niet gevonden
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Reserve-authenticatiecode niet gevonden
auth-error-159 = Ongeldige accountherstelsleutel
auth-error-183-2 = Ongeldige of verlopen bevestigingscode
auth-error-202 = Functie niet ingeschakeld
auth-error-203 = Systeem niet beschikbaar, probeer het later opnieuw
auth-error-206 = Kan geen wachtwoord aanmaken, wachtwoord al ingesteld
auth-error-214 = Hersteltelefoonnummer bestaat al
auth-error-215 = Hersteltelefoonnummer bestaat niet
auth-error-216 = Sms-limiet bereikt
auth-error-218 = Kan hersteltelefoonnummer niet verwijderen; reserve-authenticatiecodes ontbreken.
auth-error-219 = Dit telefoonnummer is bij te veel accounts geregistreerd. Probeer een ander nummer.
auth-error-224 = Wachtwoordsleutel niet gevonden
auth-error-225 = Wachtwoordsleutel al geregistreerd
auth-error-226 = Wachtwoordsleutellimiet bereikt
auth-error-227 = Wachtwoordsleutelauthenticatie mislukt
auth-error-228 = Registratie wachtwoordsleutel mislukt
auth-error-233 = Stel een schermvergrendeling, pincode, vingerafdruk of gezichtsherkenning op uw apparaat of beveiligingssleutel in om een wachtwoordsleutel aan te maken. Probeer het daarna opnieuw.
auth-error-238 = Wachtwoordsleutel-uitdaging mislukt
auth-error-239 = Sorry, we konden uw account niet verwijderen. Probeer het opnieuw, of neem contact op met de ondersteuningsafdeling als het probleem aanhoudt.
auth-error-240 = Deze account is uitgeschakeld
auth-error-999 = Onverwachte fout
auth-error-1001 = Aanmeldingspoging geannuleerd
auth-error-1002 = Sessie verlopen. Meld u aan om door te gaan.
auth-error-1003 = Lokale opslag of cookies zijn nog steeds uitgeschakeld
auth-error-1008 = Uw oude en nieuwe wachtwoord moeten verschillen
auth-error-1010 = Geldig wachtwoord vereist
auth-error-1011 = Geldig e-mailadres vereist
auth-error-1018 = Uw bevestigings-e-mail is zojuist geretourneerd. Hebt u het e-mailadres verkeerd getypt?
auth-error-1020 = Hebt u het e-mailadres verkeerd getypt? firefox.com is geen geldige e-mailservice
auth-error-1031 = U moet uw leeftijd invoeren om te registreren
auth-error-1032 = U moet een geldige leeftijd invoeren om te registreren
auth-error-1054 = Ongeldige code voor authenticatie in twee stappen
auth-error-1056 = Ongeldige reserve-authenticatiecode
auth-error-1062 = Ongeldige omleiding
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Hebt u het e-mailadres verkeerd getypt? { $domain } is geen geldige e-mailservice
auth-error-1066 = E-mailmaskers kunnen niet worden gebruikt om een account aan te maken.
auth-error-1067 = Hebt u het e-mailadres verkeerd getypt?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Nummer eindigend op { $lastFourPhoneNumber }
oauth-error-1000 = Er is iets misgegaan. Sluit dit tabblad en probeer het opnieuw.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Instellen van wachtwoordsleutel mislukt of niet beschikbaar. Probeer het opnieuw of kies een andere methode.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Instellen van wachtwoordsleutel is niet beschikbaar op dit apparaat. Het apparaat is al geregistreerd, of het instelproces is geannuleerd.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Instellen van wachtwoordsleutel is geannuleerd. Probeer het opnieuw.
passkey-registration-canceled-v2 = Instellen van wachtwoordsleutel verlopen of geannuleerd.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Meer info
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Uw browser of apparaat ondersteunt geen wachtwoordsleutels.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Meer info
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Het instellen van de wachtwoordsleutel kon niet worden voltooid. Probeer een andere methode of een ander apparaat.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Meer info
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Wachtwoordsleutels kunnen niet op deze pagina worden ingesteld. Gebruik de beveiligde website en probeer het opnieuw.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Deze wachtwoordsleutel is al geregistreerd. Gebruik deze om u aan te melden of voeg een andere wachtwoordsleutel toe.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = We krijgen geen toegang tot de authenticator. Probeer het opnieuw of kies een andere methode.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Instellen van wachtwoordsleutel is niet beschikbaar met dit apparaat. Probeer een andere methode of een ander apparaat.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Instellen wachtwoordsleutel mislukt. Probeer het opnieuw of kies een andere methode.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Kan niet aanmelden met een wachtwoordsleutel
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Probeer het opnieuw of gebruik een andere aanmeldingsoptie.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Wachtwoordsleutels gebruiken
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Aanmelding met wachtwoordsleutel is mislukt of niet beschikbaar. Probeer het opnieuw of kies een andere methode.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Instellen van wachtwoordsleutel is niet beschikbaar op dit apparaat. Probeer het opnieuw of kies een andere methode.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Wachtwoordsleutelverzoek verlopen. Probeer het opnieuw.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Wachttijd voor aanmelden met wachtwoordsleutel is verlopen. Probeer het opnieuw.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Uw browser of apparaat ondersteunt geen wachtwoordsleutels.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Wachtwoordsleutels kunnen niet op deze pagina worden gebruikt. Controleer of u de juiste beveiligde website gebruikt en probeer het opnieuw.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Er is iets misgegaan met uw wachtwoordsleutel. Probeer het opnieuw of gebruik een andere aanmeldingsmethode.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = We krijgen geen toegang tot de authenticator. Probeer het opnieuw of gebruik een andere aanmeldingsmethode.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Er is iets misgegaan. Probeer het opnieuw of kies een andere aanmeldingsmethode.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Wachtwoordsleutel niet herkend. Gebruik een andere aanmeldingsmethode.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = U bent aangemeld bij { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-mailadres bevestigd
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Aanmelding bevestigd
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Meld u aan bij deze { -brand-firefox } om de installatie te voltooien
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Aanmelden
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Wilt u meer apparaten toevoegen? Meld u aan bij { -brand-firefox } op een ander apparaat om de installatie te voltooien
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Meld u aan bij { -brand-firefox } op een ander apparaat om de installatie te voltooien
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Wilt u toegang tot uw tabbladen, bladwijzers en wachtwoorden op een ander apparaat?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Een ander apparaat verbinden
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Niet nu
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Meld u aan bij { -brand-firefox } voor Android om de installatie te voltooien
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Meld u aan bij { -brand-firefox } voor iOS om de installatie te voltooien
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Een ander apparaat verbinden

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Lokale opslag en cookies zijn vereist
cookies-disabled-enable-prompt-2 = Schakel cookies en lokale opslag in uw browser in voor toegang tot uw { -product-mozilla-account }. Hierdoor worden functionaliteiten zoals het onthouden van u tussen sessies ingeschakeld.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Opnieuw proberen
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Meer info
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookies en lokale opslag zijn vereist

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Aanmelden of een account aanmaken
index-header = Voer uw e-mailadres in
index-sync-header = Doorgaan naar uw { -product-mozilla-account }
index-sync-subheader = Synchroniseer uw wachtwoorden, tabbladen en bladwijzers overal waar u { -brand-firefox } gebruikt.
index-relay-header = Een e-mailmasker aanmaken
index-relay-subheader = Geef het e-mailadres op waarnaar u e-mailberichten vanuit uw gemaskeerde e-mailadres wilt doorsturen.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Doorgaan naar { $serviceName }
index-subheader-default = Doorgaan naar accountinstellingen
index-cta = Registreren of aanmelden
index-account-info = Een { -product-mozilla-account } ontgrendelt ook de toegang tot meer privacybeschermende producten van { -brand-mozilla }.
index-email-input =
    .label = Voer uw e-mailadres in
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Account met succes verwijderd
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Uw gesynchroniseerde gegevens zijn van de servers van { -brand-mozilla } verwijderd.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Uw gesynchroniseerde gegevens zijn van de servers van { -brand-mozilla } verwijderd. Gegevens worden overal waar u nog bent aangemeld opnieuw gesynchroniseerd.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Uw bevestigings-e-mailbericht is zojuist geretourneerd. Hebt u het e-mailadres verkeerd getypt?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = De volgende keer het wachtwoord overslaan?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = U bent aangemeld en synchronisatie is ingeschakeld
inline-passwordless-sync-setup-heading = De volgende keer het wachtwoord overslaan?
inline-passwordless-sync-setup-description = Gebruik deze wachtwoordsleutel om u sneller aan te melden.
inline-passwordless-sync-setup-enable-button = Wachtwoordsleutel inschakelen
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Inschakelen…
inline-passwordless-sync-setup-not-now-button = Niet nu
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Deze wachtwoordsleutel is ingeschakeld voor aanmelden en synchroniseren
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Bevestiging van wachtwoordsleutel niet voltooid
inline-passwordless-sync-setup-error-cancelled-description = Bevestig met uw wachtwoordsleutel om het wachtwoord de volgende keer over te slaan.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = We konden deze wachtwoordsleutel niet inschakelen voor aanmelden met synchronisatie. De volgende keer hebt u uw wachtwoord nodig.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Oeps! We konden uw accountherstelsleutel niet aanmaken. Probeer het later opnieuw.
inline-recovery-key-setup-recovery-created = Sleutel voor accountherstel aangemaakt
inline-recovery-key-setup-download-header = Beveilig uw account
inline-recovery-key-setup-download-subheader = Nu downloaden en opslaan
inline-recovery-key-setup-download-info = Bewaar deze sleutel op een plek die u kunt onthouden – u kunt deze pagina later niet meer openen.
inline-recovery-key-setup-hint-header = Beveiligingsaanbeveling
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Een accountherstelsleutel aanmaken
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Uw accountherstelsleutel downloaden
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Een herstelsleutelhint toevoegen
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Kies een herstelmethode
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Uw back-upcodes opslaan
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Een back-upcode bevestigen
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Een hersteltelefoonnummer toevoegen
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Bevestig uw hersteltelefoonnummer
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Authenticatie in twee stappen ingeschakeld

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Configuratie annuleren
inline-totp-setup-continue-button = Doorgaan
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Voeg een beveiligingslaag toe aan uw account door beveiligingscodes van een van <authenticationAppsLink>deze apps voor authenticatie</authenticationAppsLink> te vereisen.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Schakel tweestapsauthenticatie in <span>om door te gaan naar uw accountinstellingen</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Schakel tweestapsauthenticatie in <span>om door te gaan naar { $serviceName }</span>
inline-totp-setup-ready-button = Gereed
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Scan uw authenticatiecode <span>om door te gaan naar { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Voer handmatig uw code in <span>om door te gaan naar { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Scan uw authenticatiecode <span>om door te gaan naar uw accountinstellingen</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Voer handmatig uw code in <span>om door te gaan naar accountinstellingen</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Typ deze geheime sleutel in uw authenticatie-app. <toggleToQRButton>QR-code scannen?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Scan de QR-code in uw authenticatie-app en voer vervolgens de authenticatiecode in die wordt verstrekt. <toggleToManualModeButton>Kunt u de code niet scannen?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Na voltooiing worden authenticatiecodes voor u gegenereerd die u kunt invoeren.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Authenticatiecode
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Authenticatiecode vereist
tfa-qr-code-alt = Gebruik de code { $code } om authenticatie in twee stappen in ondersteunde toepassingen in te schakelen.
inline-totp-setup-page-title = Authenticatie in twee stappen
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Authenticatie in twee stappen instellen
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Verbind uw authenticator-app

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Pagina niet gevonden
page-not-found-description = De opgevraagde pagina is niet gevonden. We zijn op de hoogte en zullen koppelingen die mogelijk niet werken herstellen.
page-not-found-home-button = Startpagina
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Pagina niet gevonden

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Hebt u zich zojuist aangemeld bij { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ja, apparaat goedkeuren
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Als u dit niet was, <a>wijzig dan uw wachtwoord</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox }-aanmelding goedkeuren

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Apparaat verbonden
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = U synchroniseert nu met: { $deviceFamily } op { $deviceOS }
pair-auth-complete-sync-benefits-text = U hebt nu op al uw apparaten toegang tot uw geopende tabbladen, wachtwoorden en bladwijzers.
pair-auth-complete-see-tabs-button = Tabbladen van gesynchroniseerde apparaten bekijken
pair-auth-complete-manage-devices-link = Apparaten beheren

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = U bent klaar om enkele tabbladen te verzenden
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } voor { $deviceOS } is verbonden.
pair-auth-complete-send-tab-benefits = U bent vrij om direct open tabbladen, wachtwoorden en bladwijzers tussen apparaten te verzenden.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Apparaat verbonden
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Gereed voor het verzenden van tabbladen

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Voer uw authenticatiecode in <span>om door te gaan naar uw accountinstellingen</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Voer uw authenticatiecode in <span>om door te gaan naar { $serviceName }</span>
auth-totp-instruction = Open uw app voor authenticatie en voer de aangeboden authenticatiecode in.
auth-totp-input-label = Voer 6-cijferige code in
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Bevestigen
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Authenticatiecode vereist
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Koppelen met authenticatie in twee stappen

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Goedkeuring <span>vanaf uw andere apparaat</span> nu vereist
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Bevestig op uw andere apparaat

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Apparaatkoppeling mislukt
pair-failure-message-v2 = De installatie kon niet worden voltooid. Meld u aan met uw e-mailadres.
pair-failure-try-again-link = Opnieuw proberen
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Apparaatkoppeling mislukt

## Pair index page

pair-sync-header = { -brand-firefox } synchroniseren op uw telefoon of tablet
pair-cad-header-v2 = Een ander apparaat verbinden
pair-already-have-firefox-paragraph = Hebt u al { -brand-firefox } op een telefoon of tablet?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Uw apparaat synchroniseren
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Of downloaden
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Scan om { -brand-firefox } voor mobiel te downloaden, of stuur uzelf een <linkExternal>downloadkoppeling</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Niet nu
pair-take-your-data-message = Neem uw tabbladen, bladwijzers en wachtwoorden overal mee waar u { -brand-firefox } gebruikt.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Beginnen
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-code

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Synchroniseer uw { -brand-firefox }-ervaring
# Description shown on the choice screen
pair-choice-description = Bekijk uw opgeslagen wachtwoorden, tabbladen, navigatiegeschiedenis en meer – op al uw apparaten.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Download of open { -brand-firefox } op het apparaat waarnaar u tabbladen wilt verzenden
# Legend for the radio button fieldset
pair-choice-legend = Selecteer een optie om door te gaan:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Ik heb { -brand-firefox } voor mobiel al
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Begin nu met synchroniseren als u { -brand-firefox } al op uw mobiele apparaat hebt staan.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Ik heb { -brand-firefox } voor mobiel nog niet
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Download { -brand-firefox } op uw mobiele apparaat en start daarna met synchroniseren.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Doorgaan
# Success banner shown after signing in
pair-signed-in-successfully = Met succes aangemeld!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Account aangemaakt. U synchroniseert nu.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Wachtwoord aangemaakt. U synchroniseert nu.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = { -brand-firefox } voor mobiel downloaden
# Description for the download screen
pair-download-description = Om { -brand-firefox } op uw telefoon of tablet te synchroniseren, dient u eerst { -brand-firefox } voor mobiel te downloaden. U doet dit als volgt:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Stap { $stepNumber }</b>: download { -brand-firefox } door deze QR-code te scannen met de camera op uw mobiele apparaat:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Stap { $stepNumber }</b>: selecteer ‘Doorgaan om te synchroniseren’ om uw { -brand-firefox }-ervaring op uw mobiele apparaat te synchroniseren.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Doorgaan om te synchroniseren
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Een ander apparaat verbinden
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Tabbladen naar een ander apparaat verzenden
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = { -brand-firefox } voor mobiel downloaden

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Apparaat verbonden
pair-success-message-2 = Koppelen gelukt.
pair-success-tab-close-message = Dit tabblad wordt automatisch gesloten door { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Apparaat verbonden

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Koppeling <span>voor { $email }</span> bevestigen
pair-supp-allow-confirm-button = Koppeling bevestigen
pair-supp-allow-cancel-link = Annuleren
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Koppeling bevestigen

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Goedkeuring <span>vanaf uw andere apparaat</span> nu vereist
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Bevestig op uw andere apparaat

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Koppelen via een app
pair-unsupported-message = Hebt u de systeemcamera gebruikt? U moet koppelen vanuit een { -brand-firefox }-app.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Oeps! Het lijkt erop dat u geen { -brand-firefox } gebruikt.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Schakel over naar { -brand-firefox } en open deze pagina om een ander apparaat te verbinden.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Oeps! Het lijkt erop dat u geen { -brand-firefox } gebruikt.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Uw mobiele apparaat verbinden met uw { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Open { -brand-firefox } op uw computer, bezoek <b>firefox.com/pair</b> en volg de instructies op het scherm om uw mobiele apparaat te verbinden.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Meer info
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Oeps, er is iets misgegaan.
pair-unsupported-desktop-firefox-fallback-message-v2 = Sluit dit tabblad en probeer het opnieuw.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } vereist
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Koppelen via een app
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Mobiel apparaat verbinden
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Er is iets misgegaan

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Aanmelding goedkeuren?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ja, aanmelding goedkeuren
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Bent u dit niet? <changePassword>Wijzig uw wachtwoord</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Aanmelding goedkeuren

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Doorgaan op uw mobiele apparaat
pair2-authority-continue-on-mobile-description = Volg de stappen op uw telefoon of tablet.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Annuleren
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Doorgaan op uw mobiele apparaat

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Open { -brand-firefox } om te synchroniseren
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Open { -brand-firefox } op dit apparaat en bezoek <b>firefox.com/pair</b> om synchronisatie tussen apparaten in te stellen.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox } downloaden
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Open { -brand-firefox } om te synchroniseren

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Scan om uw mobiele apparaat te verbinden
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Scan de QR-code met uw telefoon of tablet om uw { -brand-firefox }-bladwijzers, tabbladen en meer te synchroniseren.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-code om uw mobiele apparaat te verbinden
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Andere manieren om aan te melden
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Voorlopig overslaan
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Scan om uw mobiele apparaat te verbinden

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Uw apparaat is verbonden
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = De synchronisatie is gestart. Het kan even duren voordat uw gesynchroniseerde gegevens verschijnen. U kunt ondertussen gewoon verder surfen.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Synchronisatie-instellingen beheren
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Apparaat verbonden

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Wilt u toch een apparaat verbinden?
pair2-authority-timeout-and-cancel-timeout-description = Het lijkt erop dat er een time-out is opgetreden. Probeer het opnieuw als u nog steeds verbinding wilt maken met uw mobiele apparaat en uw { -brand-firefox }-gegevens wilt synchroniseren.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Geannuleerd
pair2-authority-timeout-and-cancel-canceled-description = Als u van gedachten verandert of een ander apparaat wilt verbinden, probeer het dan opnieuw.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Opnieuw proberen
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Synchronisatie-instellingen
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Wachttijd voor verbinding verstreken
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Koppelen geannuleerd

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Een laatste synchronisatiestap
pair2-supplicant-approve-sign-in-instruction = Keur de aanmelding op uw computer goed.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Annuleren
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Een laatste synchronisatiestap

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Dit apparaat met uw account verbinden?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Verbinden
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Annuleren
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Dit apparaat verbinden

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = { -brand-firefox } openen op dit apparaat
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Download { -brand-firefox } om bladwijzers, geschiedenis en meer tussen apparaten te synchroniseren.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Doorgaan in { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } openen…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox } downloaden
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Ik heb { -brand-firefox } al
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Meer info
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = { -brand-firefox } openen op dit apparaat

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Koppelen afronden in de app

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Een apparaat verbinden
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Open { -brand-firefox } op uw computer, bezoek <b>firefox.com/pair</b> en volg de instructies op het scherm om dit mobiele apparaat te verbinden.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Meer info
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Klaar om te scannen

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Uw apparaat is verbonden
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = De synchronisatie is gestart. Het kan even duren voordat uw gesynchroniseerde gegevens verschijnen. U kunt ondertussen gewoon verder surfen.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Apparaat verbonden

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Het lijkt erop dat er een time-out is opgetreden
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Bezoek <b>firefox.com/pair</b> op uw computer om uw mobiele apparaat te verbinden en uw { -brand-firefox }-gegevens te synchroniseren.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Geannuleerd
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Bezoek <b>firefox.com/pair</b> op uw computer om op elk gewenst moment een apparaat te verbinden.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Dit apparaat is al aangemeld
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Meld u af bij { -brand-firefox } op dit apparaat en ga vervolgens op uw computer naar <b>firefox.com/pair</b> om de aanmelding te voltooien en verbinding te maken met uw desktopaccount.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Wachttijd voor verbinding verstreken
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Koppelen geannuleerd
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Apparaat al aangemeld

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } wil toegang tot:
permissions-label-email = E-mailadres
permissions-label-display-name = Weergavenaam
permissions-label-avatar = Accountafbeelding
permissions-continue-button = Doorgaan
permissions-cancel-button = Annuleren
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Machtigingen controleren

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Wijzig uw wachtwoord
force-password-change-info = We hebben verdacht gedrag op uw { -product-mozilla-account } gedetecteerd. Maak een nieuw wachtwoord aan om uw account te beschermen. Dit wachtwoord gebruikt u om u weer bij al uw { -product-mozilla-account }-services aan te melden.
force-password-change-data-info = Gesynchroniseerde geschiedenis, bladwijzers, aanmeldingen en andere persoonlijke gegevens gaan niet verloren.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Uw wachtwoord wijzigen

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } bevestigd
service-welcome-signin-success-banner = Met succes aangemeld!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Volgende: VPN inschakelen
service-welcome-vpn-description = Nog één stap om de privacy van uw browser te verbeteren. Ga naar het open paneel en schakel VPN in.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN inschakelen

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Maak een wachtwoord aan om te synchroniseren
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Hierdoor worden uw gegevens versleuteld. Het dient anders te zijn dan uw { -brand-google }- of { -brand-apple }-accountwachtwoord.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Dit wachtwoord versleutelt uw gesynchroniseerde gegevens en houdt ze veilig.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Een wachtwoord aanmaken om te synchroniseren

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Even geduld, u wordt doorgestuurd naar de geautoriseerde toepassing.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Voer uw accountherstelsleutel in
account-recovery-confirm-key-instruction = Deze sleutel herstelt uw versleutelde navigatiegegevens, zoals wachtwoorden en bladwijzers, van { -brand-firefox }-servers.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Voer uw accountherstelsleutel van 32 tekens in
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Uw opslaghint is:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Doorgaan
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Kunt u uw accountherstelsleutel niet vinden?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Wachtwoord opnieuw instellen met herstelsleutel

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Nieuw wachtwoord aanmaken
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Wachtwoord ingesteld
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Sorry, er is een probleem opgetreden bij het instellen van uw wachtwoord
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Accountherstelsleutel gebruiken
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Uw wachtwoord is geherinitialiseerd.
reset-password-complete-banner-message = Vergeet niet een nieuwe accountherstelsleutel aan te maken vanuit uw { -product-mozilla-account }-instellingen om toekomstige aanmeldingsproblemen te voorkomen.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Nieuw wachtwoord aanmaken
confirm-backup-code-reset-password-input-label = Voer code van 10 tekens in
confirm-backup-code-reset-password-confirm-button = Bevestigen
confirm-backup-code-reset-password-subheader = Voer reserve-authenticatiecode in
confirm-backup-code-reset-password-instruction = Voer een van de codes voor eenmalig gebruik in die u hebt opgeslagen bij het instellen van authenticatie in twee stappen.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Bent u buitengesloten?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Wachtwoord opnieuw instellen met een reservecode

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Controleer uw e-mail
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = We hebben een bevestigingscode naar <span>{ $email }</span> gestuurd.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Voer binnen 10 minuten een 8-cijferige code in
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Doorgaan
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Code nogmaals versturen
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Een andere account gebruiken
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Controleer uw e-mail om uw wachtwoord opnieuw in te stellen

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Herinitialiseer uw wachtwoord
confirm-totp-reset-password-subheader-v2 = Voer tweestaps-authenticatiecode in
confirm-totp-reset-password-instruction-v2 = Controleer uw <strong>authenticatie-app</strong> om uw wachtwoord te herinitialiseren.
confirm-totp-reset-password-trouble-code = Problemen bij het invoeren van de code?
confirm-totp-reset-password-confirm-button = Bevestigen
confirm-totp-reset-password-input-label-v2 = Voer 6-cijferige code in
confirm-totp-reset-password-use-different-account = Een andere account gebruiken
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Wachtwoord opnieuw instellen met authenticatie in twee stappen

## ResetPassword start page

password-reset-flow-heading = Uw wachtwoord opnieuw instellen
password-reset-forgot-heading = Uw wachtwoord vergeten?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Probeer u aan te melden met { -brand-google }, { -brand-apple } of een wachtwoordsleutel.</signInLink> Of voer uw e-mailadres in en we sturen u een code om uw wachtwoord opnieuw in te stellen.
password-reset-email-input =
    .label = Voer uw e-mailadres in
password-reset-submit-button-2 = Doorgaan
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Het opnieuw instellen van uw wachtwoord kan invloed hebben op of u gesynchroniseerde browsergegevens kunt herstellen. <learnMoreLink>Meer info</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Uw wachtwoord opnieuw instellen

## ResetPasswordConfirmed

reset-password-complete-header = Uw wachtwoord is opnieuw ingesteld
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Doorgaan naar { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Wachtwoord opnieuw ingesteld

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Uw wachtwoord herinitialiseren
password-reset-recovery-method-subheader = Een herstelmethode kiezen
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Laten we controleren dat u het bent die uw herstelmethoden gebruikt.
password-reset-recovery-method-phone = Hersteltelefoonnummer
password-reset-recovery-method-code = Reserve-authenticatiecodes
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } code resterend
       *[other] { $numBackupCodes } codes resterend
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Er is een probleem opgetreden bij het verzenden van een code naar uw hersteltelefoonnummer
password-reset-recovery-method-send-code-error-description = Probeer het later opnieuw of gebruik uw reserve-authenticatiecodes.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Wachtwoord opnieuw instellen met een herstelmethode

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Herinitialiseer uw wachtwoord
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Voer herstelcode in
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Er is per sms een 6-cijferige code verstuurd naar het telefoonnummer eindigend op <span>{ $lastFourPhoneDigits }</span>. Deze code verloopt na 5 minuten. Deel deze code met niemand.
reset-password-recovery-phone-input-label = Voer 6-cijferige code in
reset-password-recovery-phone-code-submit-button = Bevestigen
reset-password-recovery-phone-resend-code-button = Code nogmaals versturen
reset-password-recovery-phone-resend-success = Code verzonden
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Bent u buitengesloten?
reset-password-recovery-phone-send-code-error-heading = Er is een probleem opgetreden bij het verzenden van een code
reset-password-recovery-phone-code-verification-error-heading = Er is een probleem opgetreden bij het verifiëren van uw code
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Probeer het later opnieuw.
reset-password-recovery-phone-invalid-code-error-description = De code is ongeldig of verlopen.
reset-password-recovery-phone-invalid-code-error-link = Reserve-authenticatiecodes in plaats hiervan gebruiken?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Wachtwoord opnieuw instellen met hersteltelefoonnummer
reset-password-with-recovery-key-verified-page-title = Wachtwoord met succes opnieuw ingesteld
reset-password-complete-new-password-saved = Nieuw wachtwoord opgeslagen!
reset-password-complete-recovery-key-created = Nieuwe accountherstelsleutel aangemaakt. Download en bewaar deze nu.
reset-password-complete-recovery-key-download-info = Deze sleutel is essentieel voor gegevensherstel als u uw wachtwoord vergeet. <b>Download en bewaar het nu veilig, omdat u deze pagina later niet meer kunt openen.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Een herstelsleutelhint toevoegen

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Fout 500
server-error-description = O jee, daar ging iets mis. We zijn op de hoogte gebracht en gaan aan een oplossing werken.
server-error-home-button = Startpagina
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Serverfout

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Fout:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Aanmelding valideren…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Bevestigingsfout
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Bevestigingskoppeling verlopen
signin-link-expired-message-2 = De koppeling waarop u hebt geklikt is verlopen of is al gebruikt.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Fout bij aanmeldingsbevestiging
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Aanmelding bevestigen

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Voer uw wachtwoord in
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Aanmelden
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Kies een aanmeldmethode
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Voer uw wachtwoord in <span>voor uw { -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Beginnen met synchroniseren
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Doorgaan naar { $serviceName }
signin-subheader-without-logo-default = Doorgaan naar accountinstellingen
signin-button = Aanmelden
signin-header = Aanmelden
signin-use-a-different-account-link = Een andere account gebruiken
signin-forgot-password-link = Wachtwoord vergeten?
signin-password-button-label = Wachtwoord
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.
signin-code-expired-error = Code verlopen. Meld u opnieuw aan.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Er is iets misgegaan. Meld u opnieuw aan.
signin-account-locked-banner-heading = Herinitialiseer uw wachtwoord
signin-account-locked-banner-description = We hebben uw account vergrendeld om deze te beschermen tegen verdachte activiteit.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Herinitialiseer uw wachtwoord om u aan te melden

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = De koppeling waarop u hebt geklikt miste tekens en is mogelijk beschadigd geraakt door uw e-mailclient. Kopieer het adres zorgvuldig en probeer het opnieuw.
report-signin-header = Ongeautoriseerde aanmelding melden?
report-signin-body = U hebt een e-mailbericht ontvangen over een poging om toegang tot uw account te krijgen. Wilt u deze activiteit als verdacht melden?
report-signin-submit-button = Activiteit melden
report-signin-support-link = Waarom gebeurt dit?
report-signin-error = Sorry, er was een probleem tijdens het indienen van het rapport.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Ongeautoriseerde aanmelding melden
signin-bounced-header = Sorry. We hebben uw account vergrendeld.
# $email (string) - The user's email.
signin-bounced-message = De bevestigingsmail die we naar { $email } hebben verstuurd, is geretourneerd en om uw { -brand-firefox }-gegevens te beschermen, is uw account vergrendeld.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Als dit een geldig e-mailadres is, <linkExternal>laat dit dan weten</linkExternal> en we helpen uw account te ontgrendelen.
signin-bounced-create-new-account = Hebt u dat e-mailadres niet meer? Maak een nieuwe account
back = Terug
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Account vergrendeld

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Aanmelding voltooien
signin-passkey-fallback-heading = Voer uw wachtwoord in om te synchroniseren
signin-passkey-fallback-body = Om uw gegevens veilig te houden, dient u uw wachtwoord in te voeren wanneer u deze wachtwoordsleutel gebruikt.
signin-passkey-fallback-password-label = Wachtwoord
signin-passkey-fallback-continue = Doorgaan
signin-passkey-fallback-forgot-password-link = Wachtwoord vergeten?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Wachtwoord vereist op dit apparaat
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Deze browser of dit apparaat kan uw wachtwoordsleutel niet zelfstandig gebruiken om u aan te melden bij synchronisatie.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Uw wachtwoordsleutel kan synchronisatie niet ontgrendelen
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Er is iets misgegaan, dus deze keer hebt u uw wachtwoord nodig.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Meer info
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Voer uw wachtwoord in om te synchroniseren

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Voer bevestigingscode in
signin-passwordless-code-subheading = Aanmelden vereist slechts één stap als u deze code gebruikt.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Voer binnen { $expirationMinutes } minuut de code in die naar <email>{ $email }</email> is verzonden.
       *[other] Voer binnen { $expirationMinutes } minuten de code in die naar <email>{ $email }</email> is verzonden.
    }
signin-passwordless-code-input-label-v2 = Voer 6-cijferige code in
signin-passwordless-code-confirm-button = Bevestigen
signin-passwordless-code-required-error = Bevestigingscode vereist
signin-passwordless-code-expired = Code verlopen?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Nieuwe code over { $seconds } seconde verzenden
       *[other] Nieuwe code over { $seconds } seconden verzenden
    }
signin-passwordless-code-resend-link = Nieuwe code versturen per e-mail.
signin-passwordless-code-resend-error = Er is iets misgegaan. Er kon geen nieuwe code worden verzonden.
signin-passwordless-code-other-account-link = Een andere account gebruiken

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Registratie vereist slechts één stap als u deze code gebruikt.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Authenticatie in twee stappen is ingeschakeld voor uw account. Meld u aan met uw wachtwoord.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Aanmelden met e-mailcode
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Registreren met e-mailcode

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Aanmelden
signin-recovery-method-subheader = Kies een herstelmethode
signin-recovery-method-details = Laten we controleren dat u het bent die uw herstelmethoden gebruikt.
signin-recovery-method-phone = Hersteltelefoonnummer
signin-recovery-method-code-v2 = Reserve-authenticatiecodes
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } code resterend
       *[other] { $numBackupCodes } codes resterend
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Er is een probleem opgetreden bij het verzenden van een code naar uw hersteltelefoonnummer
signin-recovery-method-send-code-error-description = Probeer het later opnieuw of gebruik uw reserve-authenticatiecodes.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Aanmelden met een herstelmethode

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Aanmelden
signin-recovery-code-sub-heading = Voer reserve-authenticatiecode in
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Voer een van de codes voor eenmalig gebruik in die u hebt opgeslagen bij het instellen van authenticatie in twee stappen.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Voer code van 10 tekens in
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Bevestigen
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Hersteltelefoonnummer gebruiken
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Bent u buitengesloten?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Reserve-authenticatiecode vereist
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Er is een probleem opgetreden bij het verzenden van een code naar uw hersteltelefoonnummer
signin-recovery-code-use-phone-failure-description = Probeer het later opnieuw.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Aanmelden met een reservecode

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Aanmelden
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Voer herstelcode in
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Er is per sms een 6-cijferige code verstuurd naar het telefoonnummer eindigend op <span>{ $lastFourPhoneDigits }</span>. Deze code verloopt na 5 minuten. Deel deze code met niemand.
signin-recovery-phone-input-label = Voer 6-cijferige code in
signin-recovery-phone-code-submit-button = Bevestigen
signin-recovery-phone-resend-code-button = Code nogmaals versturen
signin-recovery-phone-resend-success = Code verzonden
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Bent u buitengesloten?
signin-recovery-phone-send-code-error-heading = Er is een probleem opgetreden bij het verzenden van een code
signin-recovery-phone-code-verification-error-heading = Er is een probleem opgetreden bij het verifiëren van uw code
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Probeer het later opnieuw.
signin-recovery-phone-invalid-code-error-description = De code is ongeldig of verlopen.
signin-recovery-phone-invalid-code-error-link = Reserve-authenticatiecodes in plaats hiervan gebruiken?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Met succes aangemeld. Er kunnen beperkingen van toepassing zijn als u uw hersteltelefoonnummer opnieuw gebruikt.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Aanmelden met hersteltelefoonnummer

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Bedankt voor uw opmerkzaamheid
signin-reported-message = Ons team is op de hoogte gebracht. Dit soort meldingen helpen ons om indringers tegen te houden.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Aanmelding gerapporteerd

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Voer bevestigingscode in <span>voor uw { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Voer binnen 5 minuten de code in die naar <email>{ $email }</email> is verzonden.
signin-token-code-input-label-v2 = Voer 6-cijferige code in
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Bevestigen
signin-token-code-code-expired = Code verlopen?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Nieuwe code versturen per e-mail.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Nieuwe code over { $seconds } seconde verzenden
       *[other] Nieuwe code over { $seconds } seconden verzenden
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Bevestigingscode vereist
signin-token-code-resend-error = Er is iets misgegaan. Er kon geen nieuwe code worden verzonden.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Aanmelding bevestigen met e-mailcode

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Aanmelden
signin-totp-code-subheader-v2 = Voer tweestaps-authenticatiecode in
signin-totp-code-instruction-v4 = Controleer uw <strong>authenticatie-app</strong> om uw aanmelding te bevestigen.
signin-totp-code-input-label-v4 = Voer 6-cijferige code in
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Waarom wordt u gevraagd om te authenticeren?
signin-totp-code-aal-banner-content = U hebt authenticatie in twee stappen op uw account ingesteld, maar hebt zich op dit apparaat nog niet met een code aangemeld.
signin-totp-code-aal-sign-out = Afmelden op dit apparaat
signin-totp-code-aal-sign-out-error = Sorry, er is een probleem opgetreden bij het afmelden
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Bevestigen
signin-totp-code-other-account-link = Een andere account gebruiken
signin-totp-code-recovery-code-link = Problemen bij het invoeren van de code?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Authenticatiecode vereist
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Aanmelden met authenticatie in twee stappen

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Deze aanmelding autoriseren
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Controleer uw e-mail op de autorisatiecode die naar { $email } is verzonden.
signin-unblock-code-input = Voer autorisatiecode in
signin-unblock-submit-button = Doorgaan
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Autorisatiecode vereist
signin-unblock-code-incorrect-length = Autorisatiecode moet 8 tekens bevatten
signin-unblock-code-incorrect-format-2 = Autorisatiecode mag alleen letters en/of cijfers bevatten
signin-unblock-resend-code-button = Niet in Postvak IN of map met spam? Opnieuw verzenden
signin-unblock-support-link = Waarom gebeurt dit?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Deze aanmelding autoriseren

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Bevestig uw e-mailadres
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Voer bevestigingscode in <span>voor uw { -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Voer binnen 5 minuten de code in die naar <email>{ $email }</email> is verzonden.
confirm-signup-code-input-label = Voer 6-cijferige code in
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Bevestigen
confirm-signup-code-sync-button = Begin met synchroniseren
confirm-signup-code-code-expired = Code verlopen?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Nieuwe code versturen per e-mail.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Nieuwe code over { $seconds } seconde verzenden
       *[other] Nieuwe code over { $seconds } seconden verzenden
    }
confirm-signup-code-success-alert = Account met succes bevestigd
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Bevestigingscode is vereist
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } probeert u terug te sturen om een e-mailmasker te gebruiken nadat u zich hebt aangemeld.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Maak een wachtwoord aan
signup-relay-info = Er is een wachtwoord nodig om uw gemaskeerde e-mailadressen veilig te beheren en toegang te krijgen tot de beveiligingshulpmiddelen van { -brand-mozilla }.
signup-sync-info = Synchroniseer uw wachtwoorden, bladwijzers en meer, overal waar u { -brand-firefox } gebruikt.
signup-sync-info-with-payment = Synchroniseer uw wachtwoorden, betalingsmethoden, bladwijzers en meer, overal waar u { -brand-firefox } gebruikt.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-mailadres wijzigen
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Uw account aanmaken

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Synchronisatie is ingeschakeld
signup-confirmed-sync-success-banner = { -product-mozilla-account } bevestigd
signup-confirmed-sync-button = Beginnen met surfen
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Uw wachtwoorden, betalingsmethoden, adressen, bladwijzers, geschiedenis en meer kunnen overal waar u { -brand-firefox } gebruikt synchroniseren.
signup-confirmed-sync-description-v2 = Uw wachtwoorden, adressen, bladwijzers, geschiedenis en meer kunnen overal waar u { -brand-firefox } gebruikt synchroniseren.
signup-confirmed-sync-add-device-link = Nog een apparaat toevoegen
signup-confirmed-sync-manage-sync-button = Synchronisatie beheren
signup-confirmed-sync-set-password-success-banner = Synchronisatiewachtwoord aangemaakt
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Synchronisatie is ingeschakeld

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } moet worden bijgewerkt
update-firefox-description = Uw { -product-mozilla-account } maakt gebruik van functies die niet worden ondersteund in uw versie van { -brand-firefox }. Download en installeer de nieuwste versie van { -brand-firefox } om verder te gaan.
update-firefox-download-button = Nieuwste versie downloaden
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } moet worden bijgewerkt
