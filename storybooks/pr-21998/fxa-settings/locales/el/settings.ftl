# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Ένας νέος κωδικός στάλθηκε στο email σας.
resend-link-success-banner-heading = Ένας νέος σύνδεσμος στάλθηκε στο email σας.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Προσθέστε το { $accountsEmail } στις επαφές σας για να εξασφαλίσετε την ομαλή παράδοση.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Πίσω
button-back-title = Πίσω

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Λήψη και συνέχεια
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Δυστυχώς, προέκυψε πρόβλημα κατά τη λήψη του κλειδιού ανάκτησης του λογαριασμού σας.

## ButtonPasskeySignin

button-passkey-signin = Σύνδεση με κλειδί πρόσβασης
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Ασφαλής σύνδεση…

## Dark mode toggle

dark-mode-toggle-light = Ανοιχτόχρωμο
dark-mode-toggle-dark = Σκουρόχρωμο
dark-mode-toggle-system = Σύστημα
dark-mode-toggle-label = Αλλαγή θέματος

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Έγινε λήψη
datablock-copy =
    .message = Έγινε αντιγραφή
datablock-print =
    .message = Έγινε εκτύπωση

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Έγινε αντιγραφή του κωδικού
       *[other] Έγινε αντιγραφή των κωδικών
    }
datablock-download-success =
    { $count ->
        [one] Έγινε λήψη του κωδικού
       *[other] Έγινε λήψη των κωδικών
    }
datablock-print-success =
    { $count ->
        [one] Έγινε εκτύπωση του κωδικού
       *[other] Έγινε εκτύπωση των κωδικών
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Αντιγράφηκε

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (εκτίμηση)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (εκτίμηση)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (εκτίμηση)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (εκτίμηση)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Άγνωστη τοποθεσία
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } σε { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } σε { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = Διεύθυνση IP: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Αποκτήστε το { -brand-firefox } σε όλες τις συσκευές σας
firefox-promo-banner-mobile-description = Συγχρονίστε τις καρτέλες, τους σελιδοδείκτες και τους κωδικούς πρόσβασής σας με τις συσκευές σας. Επιπλέον, όλα παραμένουν κρυπτογραφημένα.
firefox-promo-banner-mobile-cta = Σύνδεση συσκευής
firefox-promo-banner-switch-heading = Γρήγορη μετάβαση. Εύκολη ρύθμιση.
firefox-promo-banner-switch-description = Όταν κάνετε τη μετάβαση στο { -brand-firefox }, μπορείτε να μεταφέρετε τους σελιδοδείκτες, τους κωδικούς πρόσβασης, το ιστορικό σας και πολλά άλλα, ώστε να κάνετε περιήγηση όπως πριν.
firefox-promo-banner-switch-cta = Μετάβαση στο { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Υποσέλιδο
# Link to the Mozilla accounts help site
footer-help-link = Βοήθεια
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Γλώσσα και θέμα
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Γλώσσα
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Θέμα
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Θέμα

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Κωδικός πρόσβασης
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Επανάληψη κωδικού πρόσβασης
form-password-with-inline-criteria-signup-submit-button = Δημιουργία λογαριασμού
form-password-with-inline-criteria-reset-new-password =
    .label = Νέος κωδικός πρόσβασης
form-password-with-inline-criteria-confirm-password =
    .label = Επιβεβαίωση κωδικού πρόσβασης
form-password-with-inline-criteria-reset-submit-button = Δημιουργία νέου κωδικού πρόσβασης
form-password-with-inline-criteria-old-password-label =
    .label = Παλιός κωδικός πρόσβασης
form-password-with-inline-criteria-change-password-submit-button = Αλλαγή κωδικού πρόσβασης
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Κωδικός πρόσβασης
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Επανάληψη κωδικού πρόσβασης
form-password-with-inline-criteria-set-password-submit-button = Έναρξη συγχρονισμού
form-password-with-inline-criteria-match-error = Οι κωδικοί πρόσβασης δεν ταιριάζουν
form-password-with-inline-criteria-sr-too-short-message = Ο κωδικός πρόσβασης πρέπει να περιέχει τουλάχιστον 8 χαρακτήρες.
form-password-with-inline-criteria-sr-not-email-message = Ο κωδικός πρόσβασης δεν πρέπει να περιέχει τη διεύθυνση email σας.
form-password-with-inline-criteria-sr-not-common-message = Ο κωδικός πρόσβασης δεν πρέπει να είναι ένας συνήθης κωδικός πρόσβασης.
form-password-with-inline-criteria-sr-requirements-met = Ο κωδικός πρόσβασης πληροί όλες τις απαιτήσεις.
form-password-with-inline-criteria-sr-passwords-match = Οι κωδικοί πρόσβασης ταιριάζουν.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Αυτό το πεδίο απαιτείται

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Εισαγάγετε τον { $codeLength }ψήφιο κωδικό για να συνεχίσετε
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Εισαγάγετε τον κωδικό { $codeLength } χαρακτήρων για να συνεχίσετε
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Κλειδί ανάκτησης λογαριασμού { -brand-firefox }
get-data-trio-title-backup-verification-codes = Εφεδρικοί κωδικοί ταυτοποίησης
get-data-trio-download-2 =
    .aria-label = Λήψη
    .title = Λήψη
get-data-trio-copy-2 =
    .aria-label = Αντιγραφή
    .title = Αντιγραφή
get-data-trio-print-2 =
    .aria-label = Εκτύπωση
    .title = Εκτύπωση

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Προειδοποίηση
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Προσοχή
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Προειδοποίηση
authenticator-app-aria-label =
    .aria-label = Εφαρμογή ελέγχου ταυτότητας
backup-codes-icon-aria-label-v2 =
    .aria-label = Οι εφεδρικοί κωδικοί ταυτοποίησης ενεργοποιήθηκαν
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Οι εφεδρικοί κωδικοί ταυτοποίησης απενεργοποιήθηκαν
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Η ανάκτηση μέσω SMS ενεργοποιήθηκε
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Η ανάκτηση μέσω SMS απενεργοποιήθηκε
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Καναδική σημαία
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Νύγμα
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Επιτυχία
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Ενεργό
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Δεξί βέλος
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Κλείσιμο μηνύματος
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Κωδικός
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Επεξεργασία
error-icon-aria-label =
    .aria-label = Σφάλμα
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Πληροφορίες
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Σημαία Ηνωμένων Πολιτειών
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Φόρτωση
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Κλειδί πρόσβασης
hearts-broken-image-aria-label =
    .aria-label = Ένας υπολογιστής, ένα κινητό τηλέφωνο και μια εικόνα ραγισμένης καρδιάς στο καθένα
hearts-verified-image-aria-label =
    .aria-label = Ένας υπολογιστής, ένα κινητό τηλέφωνο και ένα tablet με μια καρδιά που πάλλεται στο καθένα
signin-recovery-code-image-description =
    .aria-label = Έγγραφο που περιέχει κρυφό κείμενο.
signin-totp-code-image-label =
    .aria-label = Μια συσκευή με κρυφό εξαψήφιο κωδικό.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Απεικόνιση ενός κλειδιού ανάκτησης λογαριασμού.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Απεικόνιση που αναπαριστά ένα κλειδί ανάκτησης λογαριασμού.
password-image-aria-label =
    .aria-label = Απεικόνιση που αναπαριστά την πληκτρολόγηση ενός κωδικού πρόσβασης.
lightbulb-aria-label =
    .aria-label = Απεικόνιση που αναπαριστά μια υπόδειξη για δημιουργία χώρου.
email-code-image-aria-label =
    .aria-label = Απεικόνιση που αναπαριστά ένα email που περιέχει έναν κωδικό.
recovery-phone-image-description =
    .aria-label = Κινητή συσκευή που λαμβάνει κωδικό μέσω μηνύματος κειμένου.
recovery-phone-code-image-description =
    .aria-label = Ελήφθη κωδικός σε κινητή συσκευή.
backup-recovery-phone-image-aria-label =
    .aria-label = Κινητή συσκευή με δυνατότητες μηνυμάτων κειμένου SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Οθόνη συσκευής με κωδικούς
sync-clouds-image-aria-label =
    .aria-label = Σύννεφα με εικονίδιο συγχρονισμού
confetti-falling-image-aria-label =
    .aria-label = Κινούμενη πτώση κομφετί
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Ένα παράθυρο του { -brand-firefox } με κυκλικό σήμα που δείχνει ένα πράσινο σημάδι ελέγχου και το «VPN», που υποδεικνύει ότι το VPN είναι ενεργό.
sync-devices-image-aria-label =
    .aria-label = Ένα παράθυρο προγράμματος περιήγησης για υπολογιστή και ένα κινητό τηλέφωνο, συγχρονισμένα, με τη μασκότ του { -brand-firefox } δίπλα τους
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Λογότυπο { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Απεικόνιση μιας επιτυχούς αλλαγής κωδικού πρόσβασης.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Συνδεθήκατε στο { -brand-firefox }.
inline-recovery-key-setup-create-header = Ασφαλίστε τον λογαριασμό σας
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Έχετε λίγο χρόνο για να προστατέψετε τα δεδομένα σας;
inline-recovery-key-setup-info = Δημιουργήστε ένα κλειδί ανάκτησης λογαριασμού, ώστε να μπορέσετε να ανακτήσετε τα συγχρονισμένα δεδομένα περιήγησής σας σε περίπτωση που ξεχάσετε τον κωδικό πρόσβασής σας.
inline-recovery-key-setup-start-button = Δημιουργία κλειδιού ανάκτησης λογαριασμού
inline-recovery-key-setup-later-button = Αργότερα

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Απόκρυψη κωδικού πρόσβασης
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Εμφάνιση κωδικού πρόσβασης
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Ο κωδικός πρόσβασής σας είναι επί του παρόντος ορατός στην οθόνη.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Ο κωδικός πρόσβασής σας είναι κρυφός.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Ο κωδικός πρόσβασής σας είναι πλέον ορατός στην οθόνη.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Ο κωδικός πρόσβασής σας είναι πλέον κρυφός.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Επιλογή χώρας
input-phone-number-enter-number = Εισαγάγετε τον αριθμό τηλεφώνου
input-phone-number-country-united-states = Ηνωμένες Πολιτείες
input-phone-number-country-canada = Καναδάς

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Ο σύνδεσμος επαναφοράς κωδικού πρόσβασης είναι κατεστραμμένος
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Ο σύνδεσμος επιβεβαίωσης είναι κατεστραμμένος
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Κατεστραμμένος σύνδεσμος
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Ο σύνδεσμος στον οποίο κάνατε κλικ δεν είχε κάποιους χαρακτήρες και ενδέχεται να έχει καταστραφεί από το πρόγραμμα email σας. Αντιγράψτε προσεκτικά τη διεύθυνση και δοκιμάστε ξανά.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Λήψη νέου συνδέσμου

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Απομνημόνευση κωδικού πρόσβασης;
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Έχετε κλειδί πρόσβασης ή θυμάστε τον κωδικό πρόσβασής σας;
# link navigates to the sign in page
remember-password-signin-link = Σύνδεση

## Locale Toggle Component

locale-toggle-select-label = Επιλογή γλώσσας
locale-toggle-browser-default = Προεπιλογή προγράμματος περιήγησης
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Εσφαλμένο αίτημα
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Εσφαλμένο αίτημα

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Ολοκλήρωση σύζευξης στην εφαρμογή
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Κλείσιμο αυτής της σελίδας
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Πατήστε το <b>μενού εφαρμογής</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Συνδεθείτε</b> και σαρώστε τον κωδικό
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Μάθετε περισσότερα

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Επιλέξτε έναν ισχυρό κωδικό πρόσβασης που δεν έχετε χρησιμοποιήσει σε άλλους ιστοτόπους. Βεβαιωθείτε ότι πληροί τις απαιτήσεις ασφαλείας:
password-strength-short-instruction = Επιλέξτε έναν ισχυρό κωδικό πρόσβασης:
password-strength-inline-min-length = Τουλάχιστον 8 χαρακτήρες
password-strength-inline-not-email = Όχι τη διεύθυνση email σας
password-strength-inline-not-common = Όχι κάποιο συνήθη κωδικό πρόσβασής σας
password-strength-inline-confirmed-must-match = Η επιβεβαίωση ταιριάζει με τον νέο κωδικό πρόσβασης
password-strength-inline-passwords-match = Οι κωδικοί πρόσβασης ταιριάζουν

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Το τηλέφωνό σας. Οι κανόνες σας.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Συνεχίστε από εκεί που σταματήσατε, όπου κι αν πάτε
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Οι καρτέλες σας και πολλά άλλα, έτοιμα στο τηλέφωνό σας
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Το πρόγραμμα περιήγησης που εμπιστεύεστε, στο τηλέφωνό σας
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Το ίδιο { -brand-firefox }. Σε διαφορετική οθόνη.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Η προστασία του απορρήτου σας δεν πρέπει να σταματά εδώ
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Κρατήστε την περιήγησή σας πιο ιδιωτική
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Λιγότερη φασαρία στο τηλέφωνό σας δεν θα έβλαπτε
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Απολαύστε πιο ήρεμη περιήγηση εν κινήσει
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Κάντε σάρωση για λήψη της εφαρμογής για κινητά τηλέφωνα
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = Κωδικός QR για λήψη του { -brand-firefox } για κινητές συσκευές. Τοποθετήστε την κάμερα του τηλεφώνου σας στην κάτω δεξιά γωνία της οθόνης για σάρωση.

## Notification Promo Banner component

account-recovery-notification-cta = Δημιουργία
account-recovery-notification-header-value = Μην χάσετε τα δεδομένα σας εάν ξεχάσετε τον κωδικό πρόσβασής σας
account-recovery-notification-header-description = Δημιουργήστε ένα κλειδί ανάκτησης λογαριασμού για να ανακτήσετε τα συγχρονισμένα δεδομένα περιήγησής σας σε περίπτωση που ξεχάσετε τον κωδικό πρόσβασής σας.
recovery-phone-promo-cta = Προσθήκη τηλεφώνου ανάκτησης
recovery-phone-promo-heading = Προσθέστε επιπλέον προστασία στον λογαριασμό σας με ένα τηλέφωνο ανάκτησης
recovery-phone-promo-description = Μπορείτε πλέον να συνδεθείτε με έναν κωδικό πρόσβασης μίας χρήσης μέσω SMS εάν δεν μπορείτε να χρησιμοποιήσετε την εφαρμογή ελέγχου ταυτότητας δύο παραγόντων.
recovery-phone-promo-info-link = Μάθετε περισσότερα σχετικά με την ανάκτηση και τον κίνδυνο εναλλαγής SIM
promo-banner-dismiss-button =
    .aria-label = Απόρριψη μηνύματος

## Ready component

ready-complete-set-up-instruction = Ολοκληρώστε τη ρύθμιση εισάγοντας τον νέο κωδικό πρόσβασής σας στις άλλες σας συσκευές με το { -brand-firefox }.
manage-your-account-button = Διαχείριση του λογαριασμού σας
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Μπορείτε τώρα να χρησιμοποιήσετε το { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Μπορείτε πλέον χρησιμοποιήσετε τις ρυθμίσεις λογαριασμού
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Ο λογαριασμός σας είναι έτοιμος!
ready-continue = Συνέχεια
sign-in-complete-header = Η σύνδεση επιβεβαιώθηκε
sign-up-complete-header = Ο λογαριασμός επιβεβαιώθηκε
primary-email-verified-header = Το κύριο email επιβεβαιώθηκε
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Η σύνδεση επιβεβαιώθηκε
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Ο λογαριασμός επιβεβαιώθηκε
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Το κύριο email επιβεβαιώθηκε

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Τοποθεσίες για αποθήκευση του κλειδιού σας:
flow-recovery-key-download-storage-ideas-folder-v2 = Φάκελος σε ασφαλή συσκευή
flow-recovery-key-download-storage-ideas-cloud = Αξιόπιστος χώρος αποθήκευσης σε cloud
flow-recovery-key-download-storage-ideas-print-v2 = Εκτυπωμένο φυσικό αντίγραφο
flow-recovery-key-download-storage-ideas-pwd-manager = Διαχείριση κωδικών πρόσβασης

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Προσθέστε μια υπόδειξη για να βρείτε εύκολα το κλειδί σας
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Αυτή η υπόδειξη θα σας βοηθήσει να θυμηθείτε πού αποθηκεύσατε το κλειδί ανάκτησης του λογαριασμού σας. Μπορούμε να σας την εμφανίσουμε κατά την επαναφορά του κωδικού πρόσβασης για να ανακτήσετε τα δεδομένα σας.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Εισαγάγετε μια υπόδειξη (προαιρετικό)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Τέλος
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Η υπόδειξη πρέπει να περιέχει λιγότερους από 255 χαρακτήρες.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Η υπόδειξη δεν μπορεί να περιέχει μη ασφαλείς χαρακτήρες Unicode. Επιτρέπονται μόνο γράμματα, αριθμοί, σημεία στίξης και σύμβολα.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Προειδοποίηση
password-reset-chevron-expanded = Σύμπτυξη προειδοποίησης
password-reset-chevron-collapsed = Ανάπτυξη προειδοποίησης
password-reset-warning-review-sign-in-options = Ελέγξτε τις επιλογές σύνδεσης για να διατηρήσετε τα δεδομένα του προγράμματος περιήγησης
password-reset-warning-have-key = Διαθέτετε κλειδί ανάκτησης λογαριασμού;
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Χρησιμοποιήστε το για να επαναφέρετε τον κωδικό πρόσβασής σας και να διατηρήσετε τα δεδομένα σας του προγράμματος περιήγησης
password-reset-warning-signed-in-device = Έχετε συνδεθεί και σε μια άλλη συσκευή;
password-reset-warning-signed-in-device-description = Τα δεδομένα του προγράμματος περιήγησής σας ενδέχεται να είναι διαθέσιμα. Κάντε επαναφορά του κωδικού πρόσβασής σας και συνδεθείτε σε αυτήν τη συσκευή για να ανακτήσετε και να συγχρονίσετε τα δεδομένα σας.
password-reset-warning-restore-data-link = Μάθετε πώς να κάνετε επαναφορά των δεδομένων του προγράμματος περιήγησης από μια συνδεδεμένη συσκευή
password-reset-warning-new-device = Χρησιμοποιείτε μια νέα συσκευή, αλλά δεν έχετε πρόσβαση στις παλιές σας;
password-reset-warning-new-device-description = Αφού κάνετε επαναφορά του κωδικού πρόσβασής σας, τα κρυπτογραφημένα δεδομένα του προγράμματος περιήγησης στους διακομιστές του { -brand-firefox } δεν θα είναι διαθέσιμα σε αυτήν τη συσκευή.

## Alert Bar

alert-bar-close-message = Κλείσιμο μηνύματος

## User's avatar

avatar-your-avatar =
    .alt = Η εικόνα σας
avatar-default-avatar =
    .alt = Προεπιλεγμένη εικόνα χρήστη

##

bento-menu-title-3 = Προϊόντα { -brand-mozilla }
bento-menu-tagline = Περισσότερα προϊόντα από τη { -brand-mozilla } που προστατεύουν το απόρρητό σας
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } για υπολογιστές
bento-menu-firefox-mobile = { -brand-firefox } για κινητές συσκευές
bento-menu-made-by-mozilla = Από τη { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Αποκτήστε το { -brand-firefox } για κινητά ή tablet
connect-another-find-fx-mobile-2 = Βρείτε το { -brand-firefox } στο { -google-play } και το { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Λήψη του { -brand-firefox } στο { -google-play }
connect-another-app-store-image-3 =
    .alt = Λήψη του { -brand-firefox } στο { -app-store }

## Connected services section

cs-heading = Συνδεδεμένες υπηρεσίες
cs-description = Όλες οι υπηρεσίες που χρησιμοποιείτε και έχετε κάνετε σύνδεση.
cs-cannot-refresh =
    Δυστυχώς, προέκυψε πρόβλημα με την ανανέωση της λίστας συνδεδεμένων
    υπηρεσιών.
cs-cannot-disconnect = Η εφαρμογή πελάτη δεν βρέθηκε, δεν είναι δυνατή η αποσύνδεση
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Έγινε αποσύνδεση από το { $service }
cs-refresh-button =
    .title = Ανανέωση συνδεδεμένων υπηρεσιών
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Σύνδεση συσκευής
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Απουσία ή διπλή παρουσία στοιχείων;
cs-disconnect-sync-heading = Αποσύνδεση από το Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Τα δεδομένα περιήγησής σας θα παραμείνουν στο <span>{ $device }</span>,
    αλλά δεν θα συγχρονίζονται πλέον με τον λογαριασμό σας.
cs-disconnect-sync-reason-3 = Ποιος είναι ο κύριος λόγος για την αποσύνδεση του <span>{ $device }</span>;

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Η συσκευή:
cs-disconnect-sync-opt-suspicious = Είναι ύποπτη
cs-disconnect-sync-opt-lost = Έχει χαθεί ή κλαπεί
cs-disconnect-sync-opt-old = Είναι παλιά ή έχει αντικατασταθεί
cs-disconnect-sync-opt-duplicate = Είναι αντίγραφο
cs-disconnect-sync-opt-not-say = Προτιμώ να μην πω

##

cs-disconnect-advice-confirm = Εντάξει, το κατάλαβα
cs-disconnect-lost-advice-heading = Αποσυνδέθηκε απολεσθείσα ή κλεμμένη συσκευή
cs-disconnect-lost-advice-content-3 = Εφόσον η συσκευή σας χάθηκε ή κλάπηκε, θα πρέπει να αλλάξετε τον κωδικό πρόσβασης του { -product-mozilla-account(capitalization: "lower", case: "gen") } στις ρυθμίσεις λογαριασμού σας, για την προστασία των δεδομένων σας. Θα πρέπει επίσης να αναζητήσετε πληροφορίες από τον κατασκευαστή της συσκευής σας σχετικά με την απομακρυσμένη διαγραφή δεδομένων.
cs-disconnect-suspicious-advice-heading = Η ύποπτη συσκευή αποσυνδέθηκε
cs-disconnect-suspicious-advice-content-2 =
    Αν η αποσυνδεδεμένη συσκευή είναι πράγματι ύποπτη, θα πρέπει να αλλάξετε τον κωδικό πρόσβασης του
    { -product-mozilla-account(capitalization: "lower", case: "gen") } σας, για την προστασία των δεδομένων σας. Θα πρέπει επίσης να αλλάξετε όλους τους άλλους αποθηκευμένους κωδικούς πρόσβασης του { -brand-firefox } στη σελίδα «about:logins».
cs-sign-out-button = Αποσύνδεση

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Το ενσωματωμένο VPN του { -brand-firefox }

## Data collection section

dc-heading = Συλλογή και χρήση δεδομένων
dc-subheader-moz-accounts = { -product-mozilla-accounts(capitalization: "upper", case: "nom") }
dc-subheader-ff-browser = Πρόγραμμα περιήγησης { -brand-firefox }
dc-subheader-content-2 = Να επιτρέπεται στους { -product-mozilla-accounts(capitalization: "lower", case: "acc") } η αποστολή τεχνικών δεδομένων και δεδομένων αλληλεπίδρασης στη { -brand-mozilla }.
dc-subheader-ff-content = Για να ελέγξετε ή να ενημερώσετε τις ρυθμίσεις των τεχνικών δεδομένων και των δεδομένων αλληλεπίδρασης του προγράμματος περιήγησης { -brand-firefox }, ανοίξτε τις ρυθμίσεις του { -brand-firefox } και μεταβείτε στην ενότητα «Απόρρητο και ασφάλεια».
dc-opt-out-success-2 = Επιτυχής απενεργοποίηση. Οι { -product-mozilla-accounts(capitalization: "lower", case: "nom") } δεν θα στέλνουν τεχνικά δεδομένα ή δεδομένα αλληλεπίδρασης στη { -brand-mozilla }.
dc-opt-in-success-2 = Ευχαριστούμε! Η κοινοποίηση αυτών των δεδομένων μάς βοηθά να βελτιώσουμε τους { -product-mozilla-accounts(capitalization: "lower", case: "acc") }.
dc-opt-in-out-error-2 = Δυστυχώς, προέκυψε πρόβλημα κατά την αλλαγή της προτίμησής σας για τη συλλογή δεδομένων
dc-learn-more = Μάθετε περισσότερα

## Synced data row

dc-subheader-synced-data = Συγχρονισμένα δεδομένα
dc-synced-data-delete-button = Διαγραφή συγχρονισμένων δεδομένων
drop-down-menu-title-2 = Μενού { -product-mozilla-account(capitalization: "lower", case: "gen") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Συνδεθήκατε ως
drop-down-menu-sign-out = Αποσύνδεση
drop-down-menu-sign-out-error-2 = Δυστυχώς, προέκυψε πρόβλημα κατά την αποσύνδεση

## Flow Container

flow-container-back = Πίσω

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Βήμα 1 από 2
delete-sync-data-confirm-pwd-input-label = Εισαγάγετε τον κωδικό πρόσβασής σας
delete-sync-data-confirm-pwd-submit-button = Συνέχεια

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Βήμα 2 από 2
delete-sync-data-heading = Διαγραφή συγχρονισμένων δεδομένων;
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (αυτή η συσκευή)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Άγνωστη συσκευή
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Αποσύνδεση
delete-sync-data-cancel = Ακύρωση
delete-sync-data-delete = Διαγραφή
delete-sync-data-delete-and-sign-out = Διαγραφή και αποσύνδεση

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Εισαγάγετε ξανά τον κωδικό πρόσβασής σας για ασφάλεια
flow-recovery-key-confirm-pwd-input-label = Εισαγάγετε τον κωδικό πρόσβασής σας
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Δημιουργία κλειδιού ανάκτησης λογαριασμού
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Δημιουργία νέου κλειδιού ανάκτησης λογαριασμού

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Το κλειδί ανάκτησης λογαριασμού δημιουργήθηκε. Κάντε λήψη και αποθήκευσή του τώρα
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Αυτό το κλειδί σάς επιτρέπει να ανακτήσετε τα δεδομένα σας εάν ξεχάσετε τον κωδικό πρόσβασής σας. Αποθηκεύστε το κάπου που θα θυμάστε. Δεν θα μπορείτε να επιστρέψετε σε αυτήν τη σελίδα αργότερα.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Συνέχεια χωρίς λήψη

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Το κλειδί ανάκτησης λογαριασμού δημιουργήθηκε

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Δημιουργήστε ένα κλειδί ανάκτησης λογαριασμού σε περίπτωση που ξεχάσετε τον κωδικό πρόσβασής σας
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Αλλαγή κλειδιού ανάκτησης λογαριασμού
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Κρυπτογραφούμε τα δεδομένα περιήγησης, τους κωδικούς πρόσβασης, τους σελιδοδείκτες και πολλά άλλα. Είναι εξαιρετικό για το απόρρητο, αλλά μπορεί να χάσετε τα δεδομένα σας εάν ξεχάσετε τον κωδικό πρόσβασής σας.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Αυτός είναι ο λόγος για τον οποίο η δημιουργία ενός κλειδιού ανάκτησης λογαριασμού είναι τόσο σημαντική: μπορείτε να το χρησιμοποιήσετε για να επαναφέρετε τα δεδομένα σας.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Έναρξη
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Ακύρωση

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Συνδεθείτε στην εφαρμογή ελέγχου ταυτότητάς σας
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Βήμα 1:</strong> Σαρώστε αυτόν τον κωδικό QR με οποιαδήποτε εφαρμογή ελέγχου ταυτότητας, όπως το Duo ή τον Επαληθευτή Google.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Κωδικός QR για τη ρύθμιση της ταυτοποίησης δύο παραγόντων. Σαρώστε τον ή επιλέξτε «Αδυναμία σάρωσης κωδικού QR;» για να αποκτήστε ένα μυστικό κλειδί ρύθμισης.
flow-setup-2fa-cant-scan-qr-button = Δεν είναι δυνατή η σάρωση του κωδικού QR;
flow-setup-2fa-manual-key-heading = Εισαγάγετε τον κωδικό χειροκίνητα
flow-setup-2fa-manual-key-instruction = <strong>Βήμα 1:</strong> Εισαγάγετε αυτόν τον κωδικό στην εφαρμογή ελέγχου ταυτότητας της επιλογής σας.
flow-setup-2fa-scan-qr-instead-button = Σάρωση κωδικού QR;
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Μάθετε περισσότερα για τις εφαρμογές ελέγχου ταυτότητας
flow-setup-2fa-button = Συνέχεια
flow-setup-2fa-step-2-instruction = <strong>Βήμα 2:</strong> Εισαγάγετε τον κωδικό από την εφαρμογή ελέγχου ταυτότητάς σας.
flow-setup-2fa-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
flow-setup-2fa-code-error = Μη έγκυρος ή ληγμένος κωδικός. Ελέγξτε την εφαρμογή ελέγχου ταυτότητας και δοκιμάστε ξανά.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Επιλέξτε μια μέθοδο ανάκτησης
flow-setup-2fa-backup-choice-description = Αυτή σας επιτρέπει να συνδεθείτε εάν χάσετε την πρόσβαση στην κινητή συσκευή ή την εφαρμογή ελέγχου ταυτότητάς σας.
flow-setup-2fa-backup-choice-phone-title = Τηλέφωνο ανάκτησης
flow-setup-2fa-backup-choice-phone-badge = Ευκολότερη μέθοδος
flow-setup-2fa-backup-choice-phone-info = Λάβετε έναν κωδικό ανάκτησης μέσω γραπτού μηνύματος. Διατίθεται προς το παρόν στις ΗΠΑ και τον Καναδά.
flow-setup-2fa-backup-choice-code-title = Εφεδρικοί κωδικοί ταυτοποίησης
flow-setup-2fa-backup-choice-code-badge = Ασφαλέστερη μέθοδος
flow-setup-2fa-backup-choice-code-info = Δημιουργήστε και αποθηκεύστε κωδικούς ταυτοποίησης μιας χρήσης.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Μάθετε για την ανάκτηση και τον κίνδυνο εναλλαγής SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Εισαγάγετε εφεδρικό κωδικό ταυτοποίησης
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Πληκτρολογήστε έναν από τους κωδικούς σας για να επιβεβαιώσετε ότι τους έχετε αποθηκεύσει. Χωρίς αυτούς τους κωδικούς, ενδέχεται να μην μπορείτε να συνδεθείτε αν δεν έχετε την εφαρμογή ελέγχου ταυτότητάς σας.
flow-setup-2fa-backup-code-confirm-code-input = Εισαγάγετε κωδικό 10 χαρακτήρων
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Τέλος

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Αποθήκευση εφεδρικών κωδικών ταυτοποίησης
flow-setup-2fa-backup-code-dl-save-these-codes = Διατηρήστε τους σε ένα μέρος που θα θυμάστε. Σε περίπτωση που δεν έχετε πρόσβαση στην εφαρμογή ελέγχου ταυτότητάς σας, θα χρειαστεί να εισαγάγετε έναν από αυτούς τους κωδικούς για να συνδεθείτε.
flow-setup-2fa-backup-code-dl-button-continue = Συνέχεια

##

flow-setup-2fa-inline-complete-success-banner = Η ταυτοποίηση δύο παραγόντων ενεργοποιήθηκε
flow-setup-2fa-inline-complete-success-banner-description = Για την προστασία όλων των συνδεδεμένων συσκευών σας, θα πρέπει να αποσυνδεθείτε από οπουδήποτε χρησιμοποιείτε αυτόν τον λογαριασμό και έπειτα, να συνδεθείτε ξανά με τη χρήση της νέας σας ταυτοποίησης δύο παραγόντων.
flow-setup-2fa-inline-complete-backup-code = Εφεδρικοί κωδικοί ταυτοποίησης
flow-setup-2fa-inline-complete-backup-phone = Τηλέφωνο ανάκτησης
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Απομένει { $count } κωδικός
       *[other] Απομένουν { $count } κωδικοί
    }
flow-setup-2fa-inline-complete-backup-code-description = Αυτή είναι η πιο ασφαλής μέθοδος ανάκτησης εάν δεν μπορείτε να συνδεθείτε με την κινητή σας συσκευή ή την εφαρμογή ελέγχου ταυτότητάς σας.
flow-setup-2fa-inline-complete-backup-phone-description = Αυτή είναι η πιο εύκολη μέθοδος ανάκτησης εάν δεν μπορείτε να συνδεθείτε με την εφαρμογή ελέγχου ταυτότητάς σας.
flow-setup-2fa-inline-complete-learn-more-link = Πώς προστατεύεται ο λογαριασμός σας
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Συνέχεια στο { $serviceName }
flow-setup-2fa-prompt-heading = Ρύθμιση ταυτοποίησης δύο παραγόντων
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = Το { $serviceName } απαιτεί να ρυθμίσετε την ταυτοποίηση δύο παραγόντων για την προστασία του λογαριασμού σας.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Έγινε επιτυχής σύνδεση με κλειδί πρόσβασης
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = Το { $serviceName } απαιτεί επίσης ταυτοποίηση δύο παραγόντων για τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας. Μετά τη ρύθμιση, δεν θα τη χρειάζεστε πλέον όταν θα κάνετε σύνδεση με κλειδί πρόσβασης.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Μπορείτε να χρησιμοποιήσετε οποιαδήποτε από <authenticationAppsLink>αυτές τις εφαρμογές ελέγχου ταυτότητας</authenticationAppsLink> για να συνεχίσετε.
flow-setup-2fa-prompt-continue-button = Συνέχεια

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Εισάγετε τον κωδικό επαλήθευσής
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Ένας εξαψήφιος κωδικός έχει αποσταλεί στο <span>{ $phoneNumber }</span> μέσω μηνύματος κειμένου. Αυτός ο κωδικός λήγει μετά από 5 λεπτά.
flow-setup-phone-confirm-code-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
flow-setup-phone-confirm-code-button = Επιβεβαίωση
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Έληξε ο κωδικός;
flow-setup-phone-confirm-code-resend-code-button = Αποστολή νέου κωδικού
flow-setup-phone-confirm-code-resend-code-success = Ο κωδικός απεστάλη
flow-setup-phone-confirm-code-success-message-v2 = Προστέθηκε τηλέφωνο ανάκτησης
flow-change-phone-confirm-code-success-message = Το τηλέφωνο ανάκτησης άλλαξε
flow-setup-phone-submit-number-heading = Επαληθεύστε τον αριθμό τηλεφώνου σας
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Θα λάβετε ένα μήνυμα κειμένου από τη { -brand-mozilla } με έναν κωδικό για την επαλήθευση του αριθμού σας. Μην μοιραστείτε αυτόν τον κωδικό με κανέναν.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Το τηλέφωνο ανάκτησης είναι διαθέσιμο μόνο στις Ηνωμένες Πολιτείες και τον Καναδά. Δεν προτείνεται η χρήση αριθμών VoIP και μασκών τηλεφώνου.
flow-setup-phone-submit-number-legal = Παρέχοντας τον αριθμό σας, συμφωνείτε με την αποθήκευσή του από εμάς, ώστε να μπορούμε να σας στέλνουμε μηνύματα αποκλειστικά για την επαλήθευση του λογαριασμού σας. Ενδέχεται να ισχύουν χρεώσεις μηνυμάτων και δεδομένων.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Αποστολή κωδικού

## HeaderLockup component, the header in account settings

header-menu-open = Κλείσιμο μενού
header-menu-closed = Μενού πλοήγησης ιστοτόπου
header-back-to-top-link =
    .title = Επιστροφή στην κορυφή
header-back-to-settings-link =
    .title = Επιστροφή στις ρυθμίσεις { -product-mozilla-account(capitalization: "lower", case: "gen") }
header-title-2 = { -product-mozilla-account(capitalization: "upper", case: "nom") }
header-help = Βοήθεια

## Linked Accounts section

la-heading = Συνδεδεμένοι λογαριασμοί
la-description = Έχετε παραχωρήσει πρόσβαση στους εξής λογαριασμούς.
la-unlink-button = Αποσύνδεση
la-unlink-account-button = Αποσύνδεση
la-set-password-button = Ορισμός κωδικού πρόσβασης
la-unlink-heading = Αποσύνδεση από τρίτο λογαριασμό
la-unlink-content-3 = Θέλετε σίγουρα να αποσυνδέσετε τον λογαριασμό σας; Η αποσύνδεση του λογαριασμού σας δεν θα σας αποσυνδέσει αυτόματα από τις συνδεδεμένες υπηρεσίες σας. Για να το κάνετε αυτό, θα πρέπει να αποσυνδεθείτε χειροκίνητα από την ενότητα «Συνδεδεμένες υπηρεσίες».
la-unlink-content-4 = Πριν αποσυνδέσετε τον λογαριασμό σας, πρέπει να ορίσετε έναν κωδικό πρόσβασης. Χωρίς κωδικό πρόσβασης, δεν θα υπάρχει τρόπος να κάνετε είσοδο μετά την αποσύνδεση του λογαριασμού σας.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Κλείσιμο
modal-cancel-button = Ακύρωση
modal-default-confirm-button = Επιβεβαίωση

## ModalMfaProtected

modal-mfa-protected-title = Εισαγωγή κωδικού επιβεβαίωσης
modal-mfa-protected-subtitle = Βοηθήστε μας να βεβαιωθούμε ότι εσείς αλλάζετε τα στοιχεία του λογαριασμού σας
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Εισαγάγετε τον κωδικό που απεστάλη στο <email>{ $email }</email> εντός { $expirationTime } λεπτού.
       *[other] Εισαγάγετε τον κωδικό που απεστάλη στο <email>{ $email }</email> εντός { $expirationTime } λεπτών.
    }
modal-mfa-protected-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
modal-mfa-protected-cancel-button = Ακύρωση
modal-mfa-protected-confirm-button = Επιβεβαίωση
modal-mfa-protected-code-expired = Έληξε ο κωδικός;
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Αποστολή νέου κωδικού.

## Modal Verify Session

mvs-verify-your-email-2 = Επιβεβαίωση email
mvs-enter-verification-code-2 = Εισαγωγή κωδικού επιβεβαίωσης
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Εισαγάγετε τον κωδικό επιβεβαίωσης που απεστάλη στο <email>{ $email }</email> εντός 5 λεπτών.
msv-cancel-button = Ακύρωση
msv-submit-button-2 = Επιβεβαίωση

## Settings Nav

nav-settings = Ρυθμίσεις
nav-profile = Προφίλ
nav-security = Ασφάλεια
nav-connected-services = Συνδεδεμένες υπηρεσίες
nav-data-collection = Συλλογή και χρήση δεδομένων
nav-paid-subs = Συνδρομές επί πληρωμή
nav-email-prefs = Προτιμήσεις email

## Page2faChange

page-2fa-change-title = Τροποποίηση ελέγχου ταυτότητας δύο παραγόντων
page-2fa-change-success = Η ταυτοποίηση δύο παραγόντων έχει ενημερωθεί
page-2fa-change-success-additional-message = Για την προστασία όλων των συνδεδεμένων συσκευών σας, θα πρέπει να αποσυνδεθείτε από οπουδήποτε χρησιμοποιείτε αυτόν τον λογαριασμό και έπειτα, να συνδεθείτε ξανά με τη χρήση της νέας σας ταυτοποίησης δύο παραγόντων.
page-2fa-change-totpinfo-error = Προέκυψε σφάλμα κατά την αντικατάσταση της εφαρμογής ταυτοποίησης δύο παραγόντων. Δοκιμάστε ξανά αργότερα.
page-2fa-change-qr-instruction = <strong>Βήμα 1:</strong> Σαρώστε τον κωδικό QR με οποιαδήποτε εφαρμογή ελέγχου ταυτότητας, όπως το Duo ή το Google Authenticator. Αυτό δημιουργεί μια νέα σύνδεση και οι παλιές συνδέσεις δεν θα λειτουργούν πλέον.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Εφεδρικοί κωδικοί ταυτοποίησης
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Προέκυψε πρόβλημα κατά την αντικατάσταση των εφεδρικών κωδικών ταυτοποίησής σας
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Προέκυψε πρόβλημα κατά τη δημιουργία των εφεδρικών κωδικών ταυτοποίησής σας
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Οι εφεδρικοί κωδικοί ταυτοποίησης ενημερώθηκαν
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Οι εφεδρικοί κωδικοί ταυτοποίησης δημιουργήθηκαν
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Φυλάξτε τους σε ένα μέρος που θα θυμάστε. Οι παλιοί σας κωδικοί ταυτοποίησης θα αντικατασταθούν αφού ολοκληρώσετε το επόμενο βήμα.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Επιβεβαιώστε ότι έχετε αποθηκεύσει τους κωδικούς ταυτοποίησης σας εισάγοντας έναν. Οι παλιοί σας εφεδρικοί κωδικοί θα απενεργοποιηθούν μόλις ολοκληρωθεί αυτό το βήμα.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Εσφαλμένος εφεδρικός κωδικός ταυτοποίησης

## Page2faSetup

page-2fa-setup-title = Ταυτοποίηση δύο παραγόντων
page-2fa-setup-totpinfo-error = Προέκυψε σφάλμα κατά τη ρύθμιση της ταυτοποίησης δύο παραγόντων. Δοκιμάστε ξανά αργότερα.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Αυτός ο κωδικός δεν είναι σωστός. Δοκιμάστε ξανά.
page-2fa-setup-success = Η ταυτοποίηση δύο παραγόντων έχει ενεργοποιηθεί
page-2fa-setup-success-additional-message = Για την προστασία όλων των συνδεδεμένων συσκευών σας, θα πρέπει να αποσυνδεθείτε από οπουδήποτε χρησιμοποιείτε αυτόν τον λογαριασμό και έπειτα, να συνδεθείτε ξανά με τη χρήση της ταυτοποίησης δύο παραγόντων.

## Avatar change page

avatar-page-title =
    .title = Εικόνα προφίλ
avatar-page-add-photo = Προσθήκη φωτογραφίας
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Λήψη φωτογραφίας
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Αφαίρεση φωτογραφίας
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Λήψη νέας φωτογραφίας
avatar-page-cancel-button = Ακύρωση
avatar-page-save-button = Αποθήκευση
avatar-page-saving-button = Αποθήκευση…
avatar-page-zoom-out-button =
    .title = Σμίκρυνση
avatar-page-zoom-in-button =
    .title = Μεγέθυνση
avatar-page-rotate-button =
    .title = Περιστροφή
avatar-page-camera-error = Δεν ήταν δυνατή η εκκίνηση της κάμερας
avatar-page-new-avatar =
    .alt = νέα εικόνα προφίλ
avatar-page-file-upload-error-3 = Προέκυψε πρόβλημα κατά τη μεταφόρτωση της εικόνας του προφίλ σας
avatar-page-delete-error-3 = Προέκυψε πρόβλημα κατά τη διαγραφή της εικόνας του προφίλ σας
avatar-page-image-too-large-error-2 = Το μέγεθος του αρχείου εικόνας είναι πολύ μεγάλο για μεταφόρτωση

## Password change page

pw-change-header =
    .title = Αλλαγή κωδικού πρόσβασης
pw-8-chars = Τουλάχιστον 8 χαρακτήρες
pw-not-email = Όχι τη διεύθυνση email σας
pw-change-must-match = Ο νέος κωδικός πρόσβασης αντιστοιχεί στην επιβεβαίωση
pw-commonly-used = Όχι κάποιο συνήθη κωδικό πρόσβασής σας
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Για την προστασία σας, μην επαναχρησιμοποιείτε κωδικούς πρόσβασης. Δείτε περισσότερες συμβουλές για τη <linkExternal>δημιουργία ισχυρών κωδικών πρόσβασης</linkExternal>.
pw-change-cancel-button = Ακύρωση
pw-change-save-button = Αποθήκευση
pw-change-forgot-password-link = Ξεχάσατε τον κωδικό πρόσβασής σας;
pw-change-current-password =
    .label = Εισαγωγή τρέχοντος κωδικού πρόσβασης
pw-change-new-password =
    .label = Εισαγωγή νέου κωδικού πρόσβασης
pw-change-confirm-password =
    .label = Επιβεβαίωση νέου κωδικού πρόσβασης
pw-change-success-alert-2 = Ο κωδικός πρόσβασης ενημερώθηκε

## Password create page

pw-create-header =
    .title = Δημιουργία κωδικού πρόσβασης
pw-create-success-alert-2 = Ο κωδικός πρόσβασης ορίστηκε
pw-create-error-2 = Δυστυχώς, προέκυψε πρόβλημα κατά τον ορισμό του κωδικού πρόσβασής σας

## Delete account page

delete-account-header =
    .title = Διαγραφή λογαριασμού
delete-account-step-1-2 = Βημα 1 απο 2
delete-account-step-2-2 = Βημα 2 απο 2
delete-account-confirm-title-4 = Ίσως έχετε συνδέσει τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας με ένα ή περισσότερα από τα εξής προϊόντα ή υπηρεσίες της { -brand-mozilla }, που σας προστατεύουν και σας βοηθούν με τις εργασίες σας στο διαδίκτυο:
delete-account-product-mozilla-account = { -product-mozilla-account(capitalization: "upper", case: "nom") }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Συγχρονισμός δεδομένων { -brand-firefox }
delete-account-product-firefox-addons = Πρόσθετα { -brand-firefox }
delete-account-acknowledge = Σημειώστε ότι με τη διαγραφή του λογαριασμού σας:
delete-account-chk-box-1-v4 =
    .label = Όλες οι επί πληρωμή συνδρομές σας θα ακυρωθούν
delete-account-chk-box-2 =
    .label = Ενδέχεται να χάσετε τις αποθηκευμένες πληροφορίες και λειτουργίες από τα προϊόντα { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Η εκ νέου ενεργοποίηση με το ίδιο email ενδέχεται να μην επαναφέρει τις αποθηκευμένες πληροφορίες σας
delete-account-chk-box-4 =
    .label = Όλες οι επεκτάσεις και τα θέματα που έχετε δημοσιεύει στο addons.mozilla.org θα διαγραφούν
delete-account-continue-button = Συνέχεια
delete-account-delete-button-passwordless = Διαγραφή λογαριασμού
delete-account-password-input =
    .label = Εισαγωγή κωδικού πρόσβασης
delete-account-cancel-button = Ακύρωση
delete-account-delete-button-2 = Διαγραφή

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Διαγραφή συγχρονισμένων δεδομένων

## Display name page

display-name-page-title =
    .title = Εμφανιζόμενο όνομα
display-name-input =
    .label = Εισαγάγετε το εμφανιζόμενο όνομα
submit-display-name = Αποθήκευση
cancel-display-name = Ακύρωση
display-name-update-error-2 = Προέκυψε πρόβλημα κατά την ενημέρωση του εμφανιζόμενου ονόματός σας
display-name-success-alert-2 = Το εμφανιζόμενο όνομα ενημερώθηκε

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Δημιουργία κλειδιού πρόσβασης…
page-passkey-add-follow-prompts = Ακολουθήστε τις οδηγίες στη συσκευή σας.
page-passkey-add-cancel = Ακύρωση

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Δημιουργήθηκε κλειδί πρόσβασης
page-passkey-add-error-system-v2 = Προέκυψε πρόβλημα κατά τη δημιουργία του κλειδιού πρόσβασής σας. Δοκιμάστε ξανά αργότερα.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Πρόσφατη δραστηριότητα λογαριασμού
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Εμφάνιση περισσότερων
recent-activity-account-create-v2 = Ο λογαριασμός δημιουργήθηκε
recent-activity-account-disable-v2 = Ο λογαριασμός απενεργοποιήθηκε
recent-activity-account-enable-v2 = Ο λογαριασμός ενεργοποιήθηκε
recent-activity-account-login-v2 = Έναρξη σύνδεσης στον λογαριασμό
recent-activity-account-reset-v2 = Ξεκίνησε η επαναφορά κωδικού πρόσβασης
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Οι ειδοποιήσεις αδυναμίας παράδοσης email διαγράφηκαν
recent-activity-account-login-failure = Αποτυχία απόπειρας σύνδεσης στον λογαριασμό
recent-activity-account-two-factor-added = Η ταυτοποίηση δύο παραγόντων ενεργοποιήθηκε
recent-activity-account-two-factor-requested = Ζητήθηκε ταυτοποίηση δύο παραγόντων
recent-activity-account-two-factor-failure = Η ταυτοποίηση δύο παραγόντων απέτυχε
recent-activity-account-two-factor-success = Επιτυχής ταυτοποίηση δύο παραγόντων
recent-activity-account-two-factor-removed = Η ταυτοποίηση δύο παραγόντων καταργήθηκε
recent-activity-account-password-reset-requested = Ο λογαριασμός ζήτησε επαναφορά κωδικού πρόσβασης
recent-activity-account-password-reset-success = Επιτυχής επαναφορά κωδικού πρόσβασης λογαριασμού
recent-activity-account-recovery-key-added = Το κλειδί ανάκτησης λογαριασμού ενεργοποιήθηκε
recent-activity-account-recovery-key-verification-failure = Αποτυχία επαλήθευσης κλειδιού ανάκτησης λογαριασμού
recent-activity-account-recovery-key-verification-success = Επιτυχής επαλήθευση κλειδιού ανάκτησης λογαριασμού
recent-activity-account-recovery-key-removed = Το κλειδί ανάκτησης λογαριασμού αφαιρέθηκε
recent-activity-account-password-added = Προστέθηκε νέος κωδικός πρόσβασης
recent-activity-account-password-changed = Ο κωδικός πρόσβασης άλλαξε
recent-activity-account-secondary-email-added = Προστέθηκε δευτερεύουσα διεύθυνση email
recent-activity-account-secondary-email-removed = Αφαιρέθηκε δευτερεύουσα διεύθυνση email
recent-activity-account-emails-swapped = Έγινε εναλλαγή του κύριου email με το δευτερεύον
recent-activity-session-destroy = Έγινε αποσύνδεση από τη συνεδρία
recent-activity-account-recovery-phone-send-code = Απεστάλη κωδικός τηλεφώνου ανάκτησης
recent-activity-account-recovery-phone-setup-complete = Η ρύθμιση του τηλεφώνου ανάκτησης ολοκληρώθηκε
recent-activity-account-recovery-phone-signin-complete = Η σύνδεση με τηλέφωνο ανάκτησης ολοκληρώθηκε
recent-activity-account-recovery-phone-signin-failed = Η σύνδεση με τηλέφωνο ανάκτησης απέτυχε
recent-activity-account-recovery-phone-removed = Το τηλέφωνο ανάκτησης αφαιρέθηκε
recent-activity-account-recovery-codes-replaced = Οι κωδικοί ανάκτησης αντικαταστάθηκαν
recent-activity-account-recovery-codes-created = Δημιουργήθηκαν κωδικοί ανάκτησης
recent-activity-account-recovery-codes-signin-complete = Η σύνδεση με κωδικούς ανάκτησης ολοκληρώθηκε
recent-activity-password-reset-otp-sent = Έγινε αποστολή του κωδικού επιβεβαίωσης επαναφοράς κωδικού πρόσβασης
recent-activity-password-reset-otp-verified = Έγινε επαλήθευση του κωδικού επιβεβαίωσης επαναφοράς κωδικού πρόσβασης
recent-activity-must-reset-password = Ζητήθηκε επαναφορά του κωδικού πρόσβασης
recent-activity-account-recovery-phone-replace-complete = Το τηλέφωνο ανάκτησης αντικαταστάθηκε
recent-activity-account-recovery-phone-replace-failure = Η αντικατάσταση του τηλεφώνου ανάκτησης απέτυχε
recent-activity-account-two-factor-replace-success = Η ταυτοποίηση δύο παραγόντων αντικαταστάθηκε
recent-activity-account-two-factor-replace-failure = Η αντικατάσταση της ταυτοποίησης δύο παραγόντων απέτυχε
recent-activity-account-recovery-phone-setup-failed = Η ρύθμιση του τηλεφώνου ανάκτησης απέτυχε
recent-activity-account-recovery-phone-reset-password-complete = Η επαναφορά του κωδικού πρόσβασης με τηλέφωνο ανάκτησης ολοκληρώθηκε
recent-activity-account-recovery-phone-reset-password-failed = Η επαναφορά του κωδικού πρόσβασης με τηλέφωνο ανάκτησης απέτυχε
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Ζητήθηκε έγκριση αλλαγής λογαριασμού
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Εγκρίθηκε αλλαγή στον λογαριασμό
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Η έγκριση της αλλαγής στον λογαριασμό απέτυχε
recent-activity-account-passkey-registration-success = Προστέθηκε κλειδί πρόσβασης
recent-activity-account-passkey-registration-failure = Αποτυχία καταχώρισης κλειδιού πρόσβασης
recent-activity-account-passkey-removed = Το κλειδί πρόσβασης αφαιρέθηκε
recent-activity-account-passkey-authentication-success = Η σύνδεση με κλειδί πρόσβασης ολοκληρώθηκε
recent-activity-account-passkey-authentication-failure = Η σύνδεση με κλειδί πρόσβασης απέτυχε
recent-activity-account-passwordless-login-otp-sent = Απεστάλη κωδικός για σύνδεση χωρίς κωδικό πρόσβασης
recent-activity-account-passwordless-login-otp-failed = Ο κωδικός για σύνδεση χωρίς κωδικό πρόσβασης απέτυχε
recent-activity-account-passwordless-login-otp-verified = Ο κωδικός για σύνδεση χωρίς κωδικό πρόσβασης επαληθεύτηκε
recent-activity-account-passwordless-registration-complete = Η δημιουργία λογαριασμού χωρίς κωδικό πρόσβασης ολοκληρώθηκε
recent-activity-account-recovery-codes-set = Ορίστηκαν κωδικοί ανάκτησης
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Το κλειδί πρόσβασης ενεργοποιήθηκε για συγχρονισμό
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Η ρύθμιση του συγχρονισμού με κλειδί πρόσβασης απέτυχε
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Η πρόσβαση στον συγχρονισμό με κλειδί πρόσβασης καταργήθηκε
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Η κατάργηση πρόσβασης στον συγχρονισμό με κλειδί πρόσβασης απέτυχε
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Η πρόσβαση στον συγχρονισμό με κλειδί πρόσβασης καταργήθηκε μετά την επαναφορά του κωδικού πρόσβασης
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Άλλη δραστηριότητα λογαριασμού

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Κλειδί ανάκτησης λογαριασμού
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Πίσω στις ρυθμίσεις

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Αφαίρεση αριθμού τηλεφώνου ανάκτησης
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Αυτή η ενέργεια θα καταργήσει το <strong>{ $formattedFullPhoneNumber }</strong> από τηλέφωνο ανάκτησης.
settings-recovery-phone-remove-recommend = Προτείνουμε να διατηρήσετε αυτήν τη μέθοδο, επειδή είναι πιο εύκολη από την αποθήκευση εφεδρικών κωδικών ταυτοποίησης.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Εάν το διαγράψετε, βεβαιωθείτε ότι διαθέτετε ακόμα τους αποθηκευμένους εφεδρικούς κωδικούς ταυτοποίησής σας. <linkExternal>Σύγκριση μεθόδων ανάκτησης</linkExternal>
settings-recovery-phone-remove-button = Αφαίρεση αριθμού τηλεφώνου
settings-recovery-phone-remove-cancel = Ακύρωση
settings-recovery-phone-remove-success = Το τηλέφωνο ανάκτησης αφαιρέθηκε

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Προσθήκη τηλεφώνου ανάκτησης
page-change-recovery-phone = Αλλαγή τηλεφώνου ανάκτησης
page-setup-recovery-phone-back-button-title = Πίσω στις ρυθμίσεις
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Αλλαγή αριθμού τηλεφώνου

## Add secondary email page

add-secondary-email-step-1 = Βήμα 1 από 2
add-secondary-email-error-2 = Προέκυψε πρόβλημα κατά τη δημιουργία αυτού του email
add-secondary-email-page-title =
    .title = Δευτερεύον email
add-secondary-email-enter-address =
    .label = Εισαγωγή διεύθυνσης email
add-secondary-email-cancel-button = Ακύρωση
add-secondary-email-save-button = Αποθήκευση
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Οι μάσκες email δεν μπορούν να χρησιμοποιηθούν ως δευτερεύον email

## Verify secondary email page

add-secondary-email-step-2 = Βήμα 2 από 2
verify-secondary-email-page-title =
    .title = Δευτερεύον email
verify-secondary-email-verification-code-2 =
    .label = Εισαγωγή κωδικού επιβεβαίωσης
verify-secondary-email-cancel-button = Ακύρωση
verify-secondary-email-verify-button-2 = Επιβεβαίωση
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Εισαγάγετε τον κωδικό επιβεβαίωσης που απεστάλη στο <strong>{ $email }</strong> εντός 5 λεπτών.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = Το { $email } προστέθηκε επιτυχώς
verify-secondary-email-resend-code-button = Εκ νέου αποστολή κωδικού επιβεβαίωσης

##

# Link to delete account on main Settings page
delete-account-link = Διαγραφή λογαριασμού
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Έγινε επιτυχής σύνδεση. Ο { -product-mozilla-account(capitalization: "lower", case: "nom") } και τα δεδομένα σας θα παραμείνουν ενεργά.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Μάθετε πού εκτίθενται τα προσωπικά σας δεδομένα και ανακτήστε τον έλεγχό τους
# Links out to the Monitor site
product-promo-monitor-cta = Δωρεάν σάρωση
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Ανακαλύψτε ένα επιπλέον επίπεδο ανώνυμης περιήγησης και προστασίας.
# Links out to the VPN site
product-promo-vpn-cta = Λήψη του { -product-mozilla-vpn-short }

## Profile section

profile-heading = Προφίλ
profile-picture =
    .header = Εικόνα
profile-display-name =
    .header = Εμφανιζόμενο όνομα
profile-primary-email =
    .header = Κύριο email

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Βήμα { $currentStep } από { $numberOfSteps }.

## Security section of Setting

security-heading = Ασφάλεια
security-password =
    .header = Κωδικός πρόσβασης
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Δημιουργία: { $date }
security-not-set = Δεν έχει οριστεί
security-action-create = Δημιουργία
security-set-password = Ορίστε έναν κωδικό πρόσβασης για συγχρονισμό και χρήση συγκεκριμένων λειτουργιών ασφαλείας του λογαριασμού.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Προβολή πρόσφατης δραστηριότητας λογαριασμού
signout-sync-header = Η συνεδρία έληξε
signout-sync-session-expired = Δυστυχώς, κάτι πήγε στραβά. Αποσυνδεθείτε από το μενού του προγράμματος περιήγησης και δοκιμάστε ξανά.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Η συνεδρία έληξε

## SubRow component

tfa-row-backup-codes-title = Εφεδρικοί κωδικοί ταυτοποίησης
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Δεν υπάρχουν διαθέσιμοι κωδικοί
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Απομένει { $numCodesAvailable } κωδικός
       *[other] Απομένουν { $numCodesAvailable } κωδικοί
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Δημιουργία νέων κωδικών
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Προσθήκη
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Αυτή είναι η πιο ασφαλής μέθοδος ανάκτησης εάν δεν μπορείτε να χρησιμοποιήσετε την κινητή σας συσκευή ή την εφαρμογή ελέγχου ταυτότητάς σας.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Τηλέφωνο ανάκτησης
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Δεν έχει προστεθεί αριθμός τηλεφώνου
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Αλλαγή
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Προσθήκη
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Αφαίρεση
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Αφαίρεση τηλεφώνου ανάκτησης
tfa-row-backup-phone-delete-restriction-v2 = Εάν θέλετε να αφαιρέσετε το τηλέφωνο ανάκτησής σας, προσθέστε εφεδρικούς κωδικούς ταυτοποίησης ή απενεργοποιήστε πρώτα την ταυτοποίηση δύο παραγόντων, ώστε να μην κλειδωθείτε εκτός του λογαριασμού σας.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Αυτή είναι η πιο εύκολη μέθοδος ανάκτησης εάν δεν μπορείτε να χρησιμοποιήσετε την εφαρμογή ελέγχου ταυτότητάς σας.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Μάθετε σχετικά με τον κίνδυνο εναλλαγής SIM
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Δημιουργία: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Τελευταία χρήση: { $lastUsedDate }
passkey-sub-row-delete-title = Διαγραφή κλειδιού πρόσβασης
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Αφαίρεση
passkey-delete-modal-heading = Διαγραφή κλειδιού πρόσβασης;
passkey-delete-modal-content-v3 = Αυτό το κλειδί πρόσβασης θα αφαιρεθεί από τον λογαριασμό σας. Θα πρέπει να συνδεθείτε με κωδικό πρόσβασης, άλλο κλειδί πρόσβασης ή συνδεδεμένο λογαριασμό.
passkey-delete-modal-cancel-button = Ακύρωση
passkey-delete-modal-confirm-button = Διαγραφή κλειδιού πρόσβασης
passkey-delete-success = Το κλειδί πρόσβασης διαγράφηκε
passkey-delete-error = Προέκυψε πρόβλημα κατά τη διαγραφή του κλειδιού πρόσβασής σας. Δοκιμάστε ξανά σε λίγα λεπτά.
passkey-sub-row-rename-title = Μετονομασία κλειδιού πρόσβασης
passkey-rename-modal-heading = Μετονομασία κλειδιού πρόσβασης
passkey-rename-modal-description = Εισαγάγετε ένα νέο όνομα για αυτό το κλειδί πρόσβασης.
passkey-rename-input-label = Όνομα κλειδιού πρόσβασης
passkey-rename-save-button = Αποθήκευση
passkey-rename-cancel-button = Ακύρωση
passkey-rename-error-empty = Εισαγάγετε ένα όνομα για αυτό το κλειδί πρόσβασης
passkey-rename-error-too-long = Το όνομα πρέπει να περιέχει λιγότερους από 256 χαρακτήρες.
passkey-rename-error-invalid = Επιτρέπονται μόνο γράμματα, αριθμοί, σημεία στίξης και σύμβολα.
passkey-rename-error-duplicate = Υπάρχει ήδη κλειδί πρόσβασης με αυτό το όνομα.
passkey-rename-success = Το κλειδί πρόσβασης μετονομάστηκε
passkey-rename-error = Προέκυψε πρόβλημα κατά τη μετονομασία του κλειδιού πρόσβασής σας. Δοκιμάστε ξανά σε λίγα λεπτά.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Απενεργοποίηση
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Ενεργοποίηση
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Υποβολή…
switch-is-on = ενεργό
switch-is-off = ανενεργό

## Sub-section row Defaults

row-defaults-action-add = Προσθήκη
row-defaults-action-change = Αλλαγή
row-defaults-action-disable = Απενεργοποίηση
row-defaults-status = Κανένα

## UnitRowPasskey

passkey-row-header = Κλειδιά πρόσβασης
passkey-row-enabled = Ενεργό
passkey-row-not-set = Δεν έχει ρυθμιστεί
passkey-row-action-create = Δημιουργία
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Δημιουργία κλειδιού πρόσβασης
passkey-row-description = Κάντε τη σύνδεση ευκολότερη και ασφαλέστερη χρησιμοποιώντας το τηλέφωνό σας ή κάποια άλλη υποστηριζόμενη συσκευή για είσοδο στον λογαριασμό σας.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Μάθετε περισσότερα
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] Έχετε χρησιμοποιήσει και τα { $count } κλειδιά πρόσβασης. Διαγράψτε ένα κλειδί πρόσβασης για να δημιουργήσετε ένα νέο.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Έχετε φτάσει τον μέγιστο αριθμό κλειδιών πρόσβασης.

## Account recovery key sub-section on main Settings page

rk-header-1 = Κλειδί ανάκτησης λογαριασμού
rk-enabled = Ενεργό
rk-not-set = Δεν έχει οριστεί
rk-action-create = Δημιουργία
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Αλλαγή
rk-action-remove = Αφαίρεση
rk-key-removed-2 = Το κλειδί ανάκτησης λογαριασμού αφαιρέθηκε
rk-cannot-remove-key = Δεν ήταν δυνατή η κατάργηση του κλειδιού ανάκτησης λογαριασμού.
rk-refresh-key-1 = Ανανέωση κλειδιού ανάκτησης λογαριασμού
rk-content-explain = Ανακτήστε τις πληροφορίες σας εάν ξεχάσετε τον κωδικό πρόσβασής σας.
rk-cannot-verify-session-4 = Δυστυχώς, προέκυψε πρόβλημα με την επιβεβαίωση της συνεδρίας σας
rk-remove-modal-heading-1 = Αφαίρεση κλειδιού ανάκτησης λογαριασμού;
rk-remove-modal-content-1 =
    Σε περίπτωση που επαναφέρετε τον κωδικό πρόσβασής σας, δεν θα μπορείτε να χρησιμοποιήσετε
    το κλειδί ανάκτησης λογαριασμού σας για πρόσβαση στα δεδομένα σας. Αυτή η ενέργεια δεν μπορεί να αναιρεθεί.
rk-remove-error-2 = Δεν ήταν δυνατή η αφαίρεση του κλειδιού ανάκτησης του λογαριασμού σας
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Διαγραφή κλειδιού ανάκτησης λογαριασμού

## Secondary email sub-section on main Settings page

se-heading = Δευτερεύον email
    .header = Δευτερεύον email
se-cannot-refresh-email = Δυστυχώς, προέκυψε πρόβλημα κατά την ανανέωση του email.
se-cannot-resend-code-3 = Δυστυχώς, προέκυψε πρόβλημα κατά την επαναποστολή του κωδικού επιβεβαίωσης
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = Το { $email } είναι πλέον το κύριο email σας
se-set-primary-error-2 = Δυστυχώς, προέκυψε πρόβλημα κατά την αλλαγή του κύριου email σας
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = Το { $email } διαγράφηκε επιτυχώς
se-delete-email-error-2 = Δυστυχώς, προέκυψε πρόβλημα κατά τη διαγραφή αυτού του email
se-verify-session-3 = Θα χρειαστεί να επιβεβαιώσετε την τρέχουσα συνεδρία σας για την εκτέλεση αυτής της ενέργειας
se-verify-session-error-3 = Δυστυχώς, προέκυψε πρόβλημα με την επιβεβαίωση της συνεδρίας σας
# Button to remove the secondary email
se-remove-email =
    .title = Αφαίρεση email
# Button to refresh secondary email status
se-refresh-email =
    .title = Ανανέωση email
se-unverified-2 = μη επιβεβαιωμένο
se-resend-code-2 =
    Απαιτείται επιβεβαίωση. Κάντε <button>νέα αποστολή κωδικού επιβεβαίωσης</button>
    εάν δεν υπάρχει στα εισερχόμενα ή τον φάκελο ανεπιθύμητων μηνυμάτων σας.
# Button to make secondary email the primary
se-make-primary = Ορισμός ως κύριο
se-default-content = Αποκτήστε πρόσβαση στον λογαριασμό σας εάν δεν μπορείτε να συνδεθείτε στο κύριο email σας.
se-content-note-1 =
    Σημείωση: ένα δευτερεύον email δεν θα ανακτήσει τα δεδομένα σας. Για τον
    σκοπό αυτό, θα χρειαστείτε ένα <a>κλειδί ανάκτησης λογαριασμού</a>.
# Default value for the secondary email
se-secondary-email-none = Κανένα

## Two Step Auth sub-section on Settings main page

tfa-row-header = Ταυτοποίηση δύο παραγόντων
tfa-row-enabled = Ενεργή
tfa-row-disabled-status = Ανενεργή
tfa-row-action-add = Προσθήκη
tfa-row-action-disable = Απενεργοποίηση
tfa-row-action-change = Αλλαγή
tfa-row-button-refresh =
    .title = Ανανέωση ταυτοποίησης δύο παραγόντων
tfa-row-cannot-refresh =
    Δυστυχώς, προέκυψε πρόβλημα κατά την ανανέωση
    της ταυτοποίησης δύο παραγόντων.
tfa-row-enabled-description = Ο λογαριασμός σας προστατεύεται από ταυτοποίηση δύο παραγόντων. Θα πρέπει να εισαγάγετε έναν κωδικό μίας χρήσης από την εφαρμογή ελέγχου ταυτότητάς σας κατά τη σύνδεση στον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Πώς προστατεύεται ο λογαριασμός σας
tfa-row-disabled-description-v2 = Ασφαλίστε τον λογαριασμό σας με μια τρίτη εφαρμογή ελέγχου ταυτότητας ως ένα δεύτερο βήμα για τη σύνδεση.
tfa-row-cannot-verify-session-4 = Δυστυχώς, προέκυψε πρόβλημα με την επιβεβαίωση της συνεδρίας σας
tfa-row-disable-modal-heading = Απενεργοποίηση ταυτοποίησης δύο παραγόντων;
tfa-row-disable-modal-confirm = Απενεργοποίηση
tfa-row-disable-modal-explain-1 =
    Δεν μπορείτε να αναιρέσετε αυτήν την ενέργεια. Έχετε επίσης
    την επιλογή <linkExternal>αντικατάστασης των εφεδρικών κωδικών ταυτοποίησής σας</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Η ταυτοποίηση δύο παραγόντων απενεργοποιήθηκε
tfa-row-cannot-disable-2 = Δεν ήταν δυνατή η απενεργοποίηση της ταυτοποίησης δύο παραγόντων
tfa-row-verify-session-info = Θα χρειαστεί να επιβεβαιώσετε την τρέχουσα συνεδρία σας για να ρυθμίσετε την ταυτοποίηση δύο παραγόντων

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Συνεχίζοντας, αποδέχεστε τα εξής:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Όροι παροχής υπηρεσιών</termsLink> και <privacyLink>Δήλωση απορρήτου</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "upper", case: "nom") }: <mozillaAccountsTos>Όροι παροχής υπηρεσιών</mozillaAccountsTos> και <mozillaAccountsPrivacy>Δήλωση απορρήτου</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Συνεχίζοντας, αποδέχεστε τους <mozillaAccountsTos>Όρους παροχής υπηρεσιών</mozillaAccountsTos> και τη <mozillaAccountsPrivacy>Δήλωση απορρήτου</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Ή
continue-with-google-button = Συνέχεια με { -brand-google }
continue-with-apple-button = Συνέχεια με { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Άγνωστος λογαριασμός
auth-error-103 = Λάθος κωδικός πρόσβασης
auth-error-105-2 = Μη έγκυρος κωδικός επιβεβαίωσης
auth-error-110 = Μη έγκυρο διακριτικό
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Έχετε προσπαθήσει πάρα πολλές φορές. Δοκιμάστε ξανά αργότερα.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Έχετε προσπαθήσει πάρα πολλές φορές. Δοκιμάστε ξανά { $retryAfter }.
auth-error-125 = Το αίτημα αποκλείστηκε για λόγους ασφαλείας
auth-error-129-2 = Πληκτρολογήσατε μη έγκυρο αριθμό τηλεφώνου. Ελέγξτε τον και δοκιμάστε ξανά.
auth-error-138-2 = Μη επιβεβαιωμένη συνεδρία
auth-error-139 = Το δευτερεύον email πρέπει να είναι διαφορετικό από το email του λογαριασμού σας
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Αυτή η διεύθυνση email έχει δεσμευτεί από άλλο λογαριασμό. Δοκιμάστε ξανά αργότερα ή χρησιμοποιήστε μια άλλη διεύθυνση email.
auth-error-155 = Δεν βρέθηκε διακριτικό TOTP
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Δεν βρέθηκε εφεδρικός κωδικός ταυτοποίησης
auth-error-159 = Μη έγκυρο κλειδί ανάκτησης λογαριασμού
auth-error-183-2 = Μη έγκυρος ή παλιός κωδικός επιβεβαίωσης
auth-error-202 = Η λειτουργία δεν είναι ενεργή
auth-error-203 = Το σύστημα δεν είναι διαθέσιμο, δοκιμάστε ξανά σύντομα
auth-error-206 = Δεν είναι δυνατή η δημιουργία κωδικού πρόσβασης, έχει ήδη οριστεί κωδικός πρόσβασης
auth-error-214 = Ο αριθμός τηλεφώνου ανάκτησης υπάρχει ήδη
auth-error-215 = Ο αριθμός τηλεφώνου ανάκτησης δεν υπάρχει
auth-error-216 = Έχετε φτάσει το όριο των μηνυμάτων κειμένου
auth-error-218 = Δεν είναι δυνατή η αφαίρεση του τηλεφώνου ανάκτησης, δεν υπάρχουν εφεδρικοί κωδικοί ταυτοποίησης.
auth-error-219 = Αυτός ο αριθμός τηλεφώνου έχει καταχωριστεί σε πάρα πολλούς λογαριασμούς. Δοκιμάστε έναν άλλο αριθμό.
auth-error-224 = Δεν βρέθηκε το κλειδί πρόσβασης
auth-error-225 = Το κλειδί πρόσβασης έχει ήδη καταχωριστεί
auth-error-226 = Έχετε φτάσει το όριο κλειδιών πρόσβασης
auth-error-227 = Αποτυχία ταυτοποίησης με κλειδί πρόσβασης
auth-error-228 = Αποτυχία καταχώρισης κλειδιού πρόσβασης
auth-error-233 = Για να δημιουργήσετε ένα κλειδί πρόσβασης, ορίστε ένα κλείδωμα οθόνης, PIN, δακτυλικό αποτύπωμα ή αναγνώριση προσώπου στη συσκευή ή το κλειδί ασφαλείας σας. Έπειτα, δοκιμάστε ξανά.
auth-error-238 = Αποτυχία ελέγχου κλειδιού πρόσβασης
auth-error-239 = Δυστυχώς, δεν ήταν δυνατή η διαγραφή του λογαριασμού σας. Δοκιμάστε ξανά ή επικοινωνήστε με την υποστήριξη αν το πρόβλημα παραμένει.
auth-error-240 = Αυτός ο λογαριασμός έχει απενεργοποιηθεί
auth-error-999 = Μη αναμενόμενο σφάλμα
auth-error-1001 = Η προσπάθεια σύνδεσης ακυρώθηκε
auth-error-1002 = Η συνεδρία έληξε. Συνδεθείτε για να συνεχίσετε.
auth-error-1003 = Η τοπική αποθήκευση ή τα cookie εξακολουθούν να είναι απενεργοποιημένα
auth-error-1008 = Ο νέος κωδικός πρόσβασής σας πρέπει να είναι διαφορετικός
auth-error-1010 = Απαιτείται έγκυρος κωδικός πρόσβασης
auth-error-1011 = Απαιτείται έγκυρο email
auth-error-1018 = Το email επιβεβαίωσής σας μόλις επιστράφηκε. Μήπως πληκτρολογήσατε λάθος email;
auth-error-1020 = Εσφαλμένο email; Το firefox.com δεν είναι έγκυρη υπηρεσία email
auth-error-1031 = Πρέπει να εισαγάγετε την ηλικία σας για εγγραφή
auth-error-1032 = Πρέπει να εισαγάγετε μια έγκυρη ηλικία για εγγραφή
auth-error-1054 = Μη έγκυρος κωδικός ταυτοποίησης δύο παραγόντων
auth-error-1056 = Μη έγκυρος εφεδρικός κωδικός ταυτοποίησης
auth-error-1062 = Μη έγκυρη ανακατεύθυνση
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Εσφαλμένο email; Το { $domain } δεν είναι έγκυρη υπηρεσία email
auth-error-1066 = Οι μάσκες email δεν μπορούν να χρησιμοποιηθούν για τη δημιουργία λογαριασμού.
auth-error-1067 = Εσφαλμένο email;
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Αριθμός που λήγει σε { $lastFourPhoneNumber }
oauth-error-1000 = Κάτι πήγε στραβά. Κλείστε αυτήν την καρτέλα και δοκιμάστε ξανά.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Η ρύθμιση του κλειδιού πρόσβασης απέτυχε ή δεν είναι διαθέσιμη. Δοκιμάστε ξανά ή επιλέξτε άλλη μέθοδο.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Η ρύθμιση του κλειδιού πρόσβασης δεν είναι διαθέσιμη με αυτήν τη συσκευή. Είτε η συσκευή έχει ήδη καταχωριστεί είτε η διαδικασία ρύθμισης ακυρώθηκε.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Η ρύθμιση του κλειδιού πρόσβασης ακυρώθηκε. Δοκιμάστε ξανά.
passkey-registration-canceled-v2 = Έγινε υπέρβαση του χρονικού ορίου ή ακύρωση της ρύθμισης κλειδιού πρόσβασης.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Μάθετε περισσότερα
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Το πρόγραμμα περιήγησης ή η συσκευή σας δεν υποστηρίζει κλειδιά πρόσβασης.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Μάθετε περισσότερα
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Δεν ήταν δυνατή η ολοκλήρωση της ρύθμισης του κλειδιού πρόσβασης. Δοκιμάστε μια άλλη μέθοδο ή συσκευή.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Μάθετε περισσότερα
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Δεν είναι δυνατή η ρύθμιση κλειδιών πρόσβασης σε αυτήν τη σελίδα. Χρησιμοποιήστε τον ασφαλή ιστότοπο και δοκιμάστε ξανά.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Αυτό το κλειδί πρόσβασης έχει ήδη καταχωριστεί. Χρησιμοποιήστε το για σύνδεση ή προσθέστε ένα άλλο κλειδί πρόσβασης.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Δεν ήταν δυνατή η πρόσβαση στην εφαρμογή ελέγχου ταυτότητας. Δοκιμάστε ξανά ή επιλέξτε άλλη μέθοδο.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Η ρύθμιση του κλειδιού πρόσβασης δεν είναι διαθέσιμη με αυτήν τη συσκευή. Δοκιμάστε μια άλλη μέθοδο ή συσκευή.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Η ρύθμιση του κλειδιού πρόσβασης απέτυχε. Δοκιμάστε ξανά ή επιλέξτε άλλη μέθοδο.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Αδυναμία σύνδεσης με κλειδί πρόσβασης
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Δοκιμάστε ξανά ή χρησιμοποιήστε κάποια άλλη επιλογή σύνδεσης.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Οδηγίες χρήσης των κλειδιών πρόσβασης
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Η σύνδεση με κλειδί πρόσβασης απέτυχε ή δεν είναι διαθέσιμη. Δοκιμάστε ξανά ή επιλέξτε άλλη μέθοδο.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Η ρύθμιση του κλειδιού πρόσβασης δεν είναι διαθέσιμη με αυτήν τη συσκευή. Δοκιμάστε ξανά ή επιλέξτε μια άλλη μέθοδο.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Το χρονικό όριο του αιτήματος κλειδιού πρόσβασης έληξε. Δοκιμάστε ξανά.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Το χρονικό όριο σύνδεσης με κλειδί πρόσβασης έληξε. Δοκιμάστε ξανά.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Το πρόγραμμα περιήγησης ή η συσκευή σας δεν υποστηρίζει κλειδιά πρόσβασης.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Δεν είναι δυνατή η χρήση κλειδιών πρόσβασης σε αυτήν τη σελίδα. Βεβαιωθείτε ότι βρίσκεστε στον σωστό ασφαλή ιστότοπο και δοκιμάστε ξανά.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Κάτι πήγε στραβά με το κλειδί πρόσβασής σας. Δοκιμάστε ξανά ή χρησιμοποιήστε άλλη μέθοδο σύνδεσης.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Δεν ήταν δυνατή η πρόσβαση στην εφαρμογή ελέγχου ταυτότητάς σας. Δοκιμάστε ξανά ή χρησιμοποιήστε άλλη μέθοδο σύνδεσης.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Κάτι πήγε στραβά. Δοκιμάστε ξανά ή επιλέξτε άλλη μέθοδο σύνδεσης.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Δεν αναγνωρίστηκε το κλειδί πρόσβασης. Χρησιμοποιήστε άλλη μέθοδο σύνδεσης.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Συνδεθήκατε στο { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Το email επιβεβαιώθηκε
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Η είσοδος επιβεβαιώθηκε
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Συνδεθείτε σε αυτό το { -brand-firefox } για να ολοκληρώσετε τη ρύθμιση
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Σύνδεση
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Προσθέτετε ακόμα συσκευές; Συνδεθείτε στο { -brand-firefox } από μια άλλη συσκευή για να ολοκληρώσετε τη ρύθμιση
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Συνδεθείτε στο { -brand-firefox } σε κάποια άλλη συσκευή για να ολοκληρώσετε τη ρύθμιση
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Θέλετε να λάβετε τις καρτέλες, τους σελιδοδείκτες και τους κωδικούς πρόσβασής σας σε μια άλλη συσκευή;
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Σύνδεση άλλης συσκευής
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Όχι τώρα
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Συνδεθείτε στο { -brand-firefox } για Android για να ολοκληρώσετε τη ρύθμιση
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Συνδεθείτε στο { -brand-firefox } για iOS για να ολοκληρώσετε τη ρύθμιση
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Σύνδεση άλλης συσκευής

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Απαιτούνται cookie και τοπική αποθήκευση
cookies-disabled-enable-prompt-2 = Ενεργοποιήστε τα cookie και τον τοπικό χώρο αποθήκευσης στο πρόγραμμα περιήγησής σας για να αποκτήσετε πρόσβαση στον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας. Με αυτόν τον τρόπο, θα ενεργοποιήσετε λειτουργίες όπως η απομνημόνευση της σύνδεσής σας μεταξύ των συνεδριών.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Δοκιμή ξανά
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Μάθετε περισσότερα

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Σύνδεση ή δημιουργία λογαριασμού
index-header = Εισαγάγετε το email σας
index-sync-header = Συνέχεια στον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας
index-sync-subheader = Συγχρονίστε τους κωδικούς πρόσβασης, τις καρτέλες και τους σελιδοδείκτες σας οπουδήποτε χρησιμοποιείτε το { -brand-firefox }.
index-relay-header = Δημιουργία μάσκας email
index-relay-subheader = Εισαγάγετε τη διεύθυνση email όπου θα θέλατε να προωθούνται τα email από τη μάσκα email σας.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Συνέχεια στο { $serviceName }
index-subheader-default = Συνέχεια στις ρυθμίσεις λογαριασμού
index-cta = Εγγραφή ή σύνδεση
index-account-info = Ένας { -product-mozilla-account(capitalization: "lower", case: "nom") } ξεκλειδώνει επίσης την πρόσβαση σε περισσότερα προϊόντα της { -brand-mozilla } που προστατεύουν το απόρρητό σας.
index-email-input =
    .label = Εισαγάγετε το email σας
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Επιτυχής διαγραφή λογαριασμού
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Το email επιβεβαίωσής σας μόλις επιστράφηκε. Μήπως πληκτρολογήσατε λάθος email;

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Παράλειψη του κωδικού πρόσβασης την επόμενη φορά;
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Έχετε συνδεθεί και ο συγχρονισμός είναι ενεργός
inline-passwordless-sync-setup-heading = Παράλειψη του κωδικού πρόσβασης την επόμενη φορά;
inline-passwordless-sync-setup-description = Χρησιμοποιήστε αυτό το κλειδί πρόσβασης για ταχύτερη σύνδεση.
inline-passwordless-sync-setup-enable-button = Ενεργοποίηση κλειδιού πρόσβασης
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Ενεργοποίηση…
inline-passwordless-sync-setup-not-now-button = Όχι τώρα
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Αυτό το κλειδί πρόσβασης έχει ενεργοποιηθεί για σύνδεση στον συγχρονισμό
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Η επιβεβαίωση του κλειδιού πρόσβασης δεν ολοκληρώθηκε
inline-passwordless-sync-setup-error-cancelled-description = Κάντε επιβεβαίωση με το κλειδί πρόσβασής σας για να παραλείψετε τον κωδικό πρόσβασης την επόμενη φορά.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Δεν ήταν δυνατή η ενεργοποίηση αυτού του κλειδιού πρόσβασης για τη σύνδεση στον συγχρονισμό. Θα χρειαστείτε τον κωδικό πρόσβασής σας την επόμενη φορά.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Ωχ! Δεν ήταν δυνατή η δημιουργία του κλειδιού ανάκτησης του λογαριασμού σας. Δοκιμάστε ξανά αργότερα.
inline-recovery-key-setup-recovery-created = Το κλειδί ανάκτησης λογαριασμού δημιουργήθηκε
inline-recovery-key-setup-download-header = Ασφαλίστε τον λογαριασμό σας
inline-recovery-key-setup-download-subheader = Κάντε το λήψη και αποθήκευση τώρα
inline-recovery-key-setup-download-info = Αποθηκεύστε αυτό το κλειδί σε μέρος που θα θυμάστε. Δεν θα μπορείτε να επιστρέψετε σε αυτήν τη σελίδα αργότερα.
inline-recovery-key-setup-hint-header = Σύσταση ασφαλείας
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Δημιουργία κλειδιού ανάκτησης λογαριασμού
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Λήψη κλειδιού ανάκτησης λογαριασμού
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Επιλογή μεθόδου ανάκτησης
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Αποθήκευση εφεδρικών κωδικών
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Επιβεβαίωση εφεδρικού κωδικού
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Προσθήκη τηλεφώνου ανάκτησης
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Επιβεβαίωση τηλεφώνου ανάκτησης
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Ταυτοποίηση δύο παραγόντων ενεργή

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Ακύρωση ρύθμισης
inline-totp-setup-continue-button = Συνέχεια
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Προσθέστε ένα επιπλέον επίπεδο ασφαλείας στον λογαριασμό σας με κωδικούς ταυτοποίησης από μία από <authenticationAppsLink>αυτές τις εφαρμογές ταυτοποίησης</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Ενεργοποιήστε την ταυτοποίηση δύο παραγόντων <span>για να συνεχίσετε στις ρυθμίσεις λογαριασμού</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Ενεργοποιήστε την ταυτοποίηση δύο παραγόντων <span>για να συνεχίσετε στο { $serviceName }</span>
inline-totp-setup-ready-button = Έτοιμο
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Σαρώστε τον κωδικό ταυτοποίησης <span>για να συνεχίσετε στο { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Εισαγάγετε τον κωδικό χειροκίνητα <span>για να συνεχίσετε στο { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Σαρώστε τον κωδικό ταυτοποίησης <span>για να συνεχίσετε στις ρυθμίσεις λογαριασμού</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Εισαγάγετε τον κωδικό χειροκίνητα <span>για να συνεχίσετε στις ρυθμίσεις λογαριασμού</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Πληκτρολογήστε αυτό το μυστικό κλειδί στην εφαρμογή ταυτοποίησής σας. <toggleToQRButton>Σάρωση κωδικού QR;</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Σαρώστε τον κωδικό QR στην εφαρμογή ταυτοποίησης και εισαγάγετε τον κωδικό που παρέχει. <toggleToManualModeButton>Δεν μπορείτε να σαρώσετε τον κωδικό;</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Μόλις τελειώσετε, θα αρχίσει η δημιουργία των κωδικών ταυτοποίησής σας.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Κωδικός ταυτοποίησης
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Απαιτείται κωδικός ταυτοποίησης
tfa-qr-code-alt = Χρησιμοποιήστε τον κωδικό { $code } για να ρυθμίσετε την ταυτοποίηση δύο παραγόντων στις υποστηριζόμενες εφαρμογές.
inline-totp-setup-page-title = Ταυτοποίηση δύο παραγόντων
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Ρύθμιση ταυτοποίησης δύο παραγόντων

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Η σελίδα δεν βρέθηκε
page-not-found-description = Η σελίδα που ζητήσατε δεν βρέθηκε. Έχουμε ειδοποιηθεί και θα διορθώσουμε τυχόν συνδέσμους που ενδέχεται να έχουν χαλάσει.
page-not-found-home-button = Αρχική
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Η σελίδα δεν βρέθηκε

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Συνδεθήκατε μόλις στο { -brand-firefox };
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Ναι, έγκριση συσκευής
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Εάν δεν το κάνατε εσείς, <a>αλλάξτε τον κωδικό πρόσβασής σας</a>

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Η συσκευή συνδέθηκε
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Κάνετε τώρα συγχρονισμό με το: { $deviceFamily } με { $deviceOS }
pair-auth-complete-sync-benefits-text = Τώρα μπορείτε να έχετε πρόσβαση στις ανοικτές καρτέλες, τους κωδικούς πρόσβασης και τους σελιδοδείκτες σας σε όλες τις συσκευές σας.
pair-auth-complete-see-tabs-button = Εμφάνιση καρτελών από συγχρονισμένες συσκευές
pair-auth-complete-manage-devices-link = Διαχείριση συσκευών

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Είστε έτοιμοι να στείλετε μερικές καρτέλες
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = Το { $deviceFamily } για { $deviceOS } έχει συνδεθεί.
pair-auth-complete-send-tab-benefits = Μπορείτε να στείλετε άμεσα ανοικτές καρτέλες, κωδικούς πρόσβασης και σελιδοδείκτες μεταξύ των συσκευών σας.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Η συσκευή συνδέθηκε

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Εισαγάγετε τον κωδικό ταυτοποίησης <span>για να συνεχίσετε στις ρυθμίσεις λογαριασμού</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Εισαγάγετε τον κωδικό ταυτοποίησης <span>για να συνεχίσετε στο { $serviceName }</span>
auth-totp-instruction = Ανοίξτε την εφαρμογή ταυτοποίησής σας και εισαγάγετε τον κωδικό ταυτοποίησης που σας παρέχει.
auth-totp-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Επιβεβαίωση
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Απαιτείται κωδικός ταυτοποίησης
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Σύζευξη με ταυτοποίηση δύο παραγόντων

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Απαιτείται τώρα έγκριση <span>από την άλλη συσκευή σας</span>

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Η σύζευξη συσκευής απέτυχε
pair-failure-message-v2 = Δεν ήταν δυνατή η ολοκλήρωση της ρύθμισης. Συνδεθείτε με το email σας.
pair-failure-try-again-link = Δοκιμή ξανά
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Η σύζευξη συσκευής απέτυχε

## Pair index page

pair-sync-header = Συγχρονίστε το { -brand-firefox } στο τηλέφωνο ή το tablet σας
pair-cad-header-v2 = Σύνδεση άλλης συσκευής
pair-already-have-firefox-paragraph = Έχετε ήδη το { -brand-firefox } στο κινητό ή το tablet σας;
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Συγχρονισμός συσκευής
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Ή λήψη
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Κάντε σάρωση για λήψη του { -brand-firefox } για κινητές συσκευές ή στείλτε στον εαυτό σας έναν <linkExternal>σύνδεσμο λήψης</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Όχι τώρα
pair-take-your-data-message = Μεταφέρετε τις καρτέλες, τους σελιδοδείκτες και τους κωδικούς πρόσβασής σας οπουδήποτε χρησιμοποιείτε το { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Έναρξη
# This is the aria label on the QR code image
pair-qr-code-aria-label = Κωδικός QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Συγχρονίστε την εμπειρία σας με το { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Δείτε τους αποθηκευμένους κωδικούς πρόσβασης, τις καρτέλες, το ιστορικό περιήγησης και πολλά άλλα, σε όλες τις συσκευές σας.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Κάντε λήψη ή ανοίξτε το { -brand-firefox } στη συσκευή που θέλετε να στείλετε καρτέλες
# Legend for the radio button fieldset
pair-choice-legend = Ορίστε μια επιλογή για να συνεχίσετε:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Έχω ήδη το { -brand-firefox } για κινητές συσκευές
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Ξεκινήστε τώρα τον συγχρονισμό αν έχετε ήδη το { -brand-firefox } στην κινητή σας συσκευή.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Δεν έχω το { -brand-firefox } για κινητές συσκευές
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Κάντε λήψη του { -brand-firefox } στην κινητή σας συσκευή και ξεκινήστε τον συγχρονισμό.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Συνέχεια
# Success banner shown after signing in
pair-signed-in-successfully = Επιτυχής σύνδεση!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Ο λογαριασμός δημιουργήθηκε. Πραγματοποιείται τώρα συγχρονισμός.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Ο κωδικός πρόσβασης δημιουργήθηκε. Πραγματοποιείται τώρα συγχρονισμός.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Λήψη { -brand-firefox } για κινητές συσκευές
# Description for the download screen
pair-download-description = Για να συγχρονίσετε το { -brand-firefox } στο τηλέφωνο ή το tablet σας, θα πρέπει πρώτα να κάνετε λήψη του { -brand-firefox } για κινητές συσκευές. Δείτε πώς:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Βήμα { $stepNumber }:</b> Κάντε λήψη του { -brand-firefox } σαρώνοντας αυτόν τον κωδικό QR με την κάμερα της κινητής σας συσκευής:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Βήμα { $stepNumber }:</b> Επιλέξτε «Συνέχεια για συγχρονισμό» για να συγχρονίσετε την εμπειρία σας με το { -brand-firefox } στην κινητή σας συσκευή.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Συνέχεια για συγχρονισμό
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Σύνδεση άλλης συσκευής
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Αποστολή καρτελών σε άλλη συσκευή
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Λήψη του { -brand-firefox } για κινητές συσκευές

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Η συσκευή συνδέθηκε
pair-success-message-2 = Επιτυχής σύζευξη.
pair-success-tab-close-message = Αυτή η καρτέλα θα κλείσει αυτόματα από το { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Η συσκευή συνδέθηκε

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Επιβεβαίωση σύζευξης <span>για το { $email }</span>
pair-supp-allow-confirm-button = Επιβεβαίωση σύζευξης
pair-supp-allow-cancel-link = Ακύρωση
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Επιβεβαίωση σύζευξης

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Απαιτείται έγκριση <span>από την άλλη συσκευή σας</span>

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Σύζευξη με εφαρμογή
pair-unsupported-message = Χρησιμοποιήσατε την κάμερα συστήματος; Πρέπει να κάνετε σύζευξη μέσα από την εφαρμογή { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ωχ! Φαίνεται ότι δεν χρησιμοποιείτε το { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Κάντε εναλλαγή στο { -brand-firefox } και ανοίξτε αυτήν τη σελίδα για να συνδέσετε μια άλλη συσκευή.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ωχ! Φαίνεται ότι δεν χρησιμοποιείτε το { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Σύνδεση της κινητής συσκευής σας, με τον λογαριασμό { -product-mozilla-account } σας.
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Ανοίξτε το { -brand-firefox } στον υπολογιστή σας, επισκεφτείτε το <b>firefox.com/pair</b> και ακολουθήστε τις οδηγίες που εμφανίζονται στην οθόνη, προκειμένου να συνδέσετε την κινητή σας συσκευή.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Μάθετε περισσότερα
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ωχ! Κάτι πήγε στραβά.
pair-unsupported-desktop-firefox-fallback-message-v2 = Κλείστε αυτήν την καρτέλα και δοκιμάστε ξανά.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Απαιτείται το { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Σύζευξη μέσω εφαρμογής
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Κάτι πήγε στραβά

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Έγκριση σύνδεσης;
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Ναι, έγκριση σύνδεσης
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Δεν είστε εσείς; <changePassword>Αλλάξτε τον κωδικό πρόσβασής σας</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Έγκριση σύνδεσης

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Συνεχίστε στην κινητή σας συσκευή
pair2-authority-continue-on-mobile-description = Ακολουθήστε τα βήματα στο τηλέφωνο ή το tablet σας.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Ακύρωση

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Ανοίξτε το { -brand-firefox } για συγχρονισμό
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Για να ρυθμίσετε τον συγχρονισμό μεταξύ των συσκευών, ανοίξτε το { -brand-firefox } σε αυτήν τη συσκευή και επισκεφθείτε το <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Λήψη του { -brand-firefox }

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Κάντε σάρωση για να συνδέσετε άλλη συσκευή
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Σαρώστε τον κωδικό QR με το τηλέφωνο ή το tablet σας για να συγχρονίσετε τους σελιδοδείκτες, τις καρτέλες και άλλα δεδομένα του { -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Κωδικός QR για σύνδεση της κινητής σας συσκευής
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Άλλοι τρόποι σύνδεσης
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Παράλειψη για την ώρα

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Η συσκευή σας έχει συνδεθεί
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Ο συγχρονισμός βρίσκεται σε εξέλιξη. Ενδέχεται να χρειαστεί λίγος χρόνος μέχρι να εμφανιστούν τα συγχρονισμένα δεδομένα σας. Στο μεταξύ, μπορείτε να συνεχίσετε την περιήγηση.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Διαχείριση ρυθμίσεων συγχρονισμού
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Η συσκευή συνδέθηκε

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Θέλετε ακόμα να συνδέσετε μια συσκευή;
pair2-authority-timeout-and-cancel-timeout-description = Φαίνεται ότι το χρονικό όριο έληξε. Δοκιμάστε ξανά αν θέλετε ακόμα να συνδέσετε την κινητή συσκευή σας και να συγχρονίσετε τα δεδομένα του { -brand-firefox } σας.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Ακυρώθηκε
pair2-authority-timeout-and-cancel-canceled-description = Εάν αλλάξετε γνώμη ή θέλετε να συνδέσετε μια άλλη συσκευή, δοκιμάστε ξανά.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Δοκιμή ξανά
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Ρυθμίσεις συγχρονισμού
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Το χρονικό όριο σύνδεσης έληξε
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Η σύζευξη ακυρώθηκε

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Ένα τελευταίο βήμα πριν το συγχρονισμό
pair2-supplicant-approve-sign-in-instruction = Εγκρίνετε τη σύνδεση στον υπολογιστή σας.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Ακύρωση

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Σύνδεση συσκευής στον λογαριασμό σας;
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Σύνδεση
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Ακύρωση

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Ανοίξτε το { -brand-firefox } σε αυτήν τη συσκευή
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Κάντε λήψη του { -brand-firefox } για συγχρονισμό σελιδοδεικτών, ιστορικού και άλλων δεδομένων στις συσκευές σας.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Συνέχεια στο { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Άνοιγμα του { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Λήψη του { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Διαθέτω ήδη το { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Μάθετε περισσότερα

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Για να συνδέσετε μια συσκευή
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Στον υπολογιστή σας, ανοίξτε το { -brand-firefox }, μεταβείτε στο <b>firefox.com/pair</b> και ακολουθήστε τις οδηγίες που εμφανίζονται στην οθόνη για να συνδέσετε αυτήν την κινητή συσκευή.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Μάθετε περισσότερα

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Η συσκευή σας έχει συνδεθεί
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Ο συγχρονισμός βρίσκεται σε εξέλιξη. Ενδέχεται να χρειαστεί λίγος χρόνος μέχρι να εμφανιστούν τα συγχρονισμένα δεδομένα σας. Στο μεταξύ, μπορείτε να συνεχίσετε την περιήγηση.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Η συσκευή συνδέθηκε

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Φαίνεται ότι το χρονικό όριο έληξε
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Για να συνδέσετε την κινητή σας συσκευή και να συγχρονίσετε τα δεδομένα σας από το { -brand-firefox }, επισκεφθείτε το <b>firefox.com/pair</b> από τον υπολογιστή σας.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Ακυρώθηκε
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Για να συνδέσετε μια συσκευή ανά πάσα στιγμή, επισκεφθείτε το <b>firefox.com/pair</b> από τον υπολογιστή σας.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Αυτή η συσκευή έχει ήδη συνδεθεί
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Για να συνδεθείτε στον λογαριασμό του υπολογιστή σας, αποσυνδεθείτε από το { -brand-firefox } σε αυτήν τη συσκευή και, έπειτα, επισκεφθείτε το <b>firefox.com/pair</b> από τον υπολογιστή σας για να ολοκληρώσετε τη σύνδεση.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Το χρονικό όριο σύνδεσης έληξε
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Η σύζευξη ακυρώθηκε
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Η συσκευή έχει ήδη συνδεθεί

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = Το { $serviceName } ζητά πρόσβαση σε:
permissions-label-email = Διεύθυνση email
permissions-label-display-name = Εμφανιζόμενο όνομα
permissions-label-avatar = Εικόνα λογαριασμού
permissions-continue-button = Συνέχεια
permissions-cancel-button = Ακύρωση
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Έλεγχος δικαιωμάτων

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Αλλάξτε τον κωδικό πρόσβασής σας
force-password-change-info = Ανιχνεύσαμε ύποπτη συμπεριφορά στον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας. Για την προστασία του λογαριασμού σας, δημιουργήστε έναν νέο κωδικό πρόσβασης. Θα πρέπει να τον χρησιμοποιήσετε για να συνδεθείτε ξανά σε όλες τις υπηρεσίες του { -product-mozilla-account(capitalization: "lower", case: "gen") } σας.
force-password-change-data-info = Το συγχρονισμένο ιστορικό, οι σελιδοδείκτες, οι συνδέσεις και άλλα προσωπικά δεδομένα δεν θα χαθούν.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Αλλαγή κωδικού πρόσβασης

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = Ο { -product-mozilla-account(capitalization: "lower", case: "nom") } επιβεβαιώθηκε
service-welcome-signin-success-banner = Επιτυχής σύνδεση!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Επόμενο: Ενεργοποιήστε το VPN
service-welcome-vpn-description = Ένα ακόμα βήμα για την ενίσχυση του απορρήτου του προγράμματος περιήγησής σας. Μεταβείτε στον ανοικτό πίνακα και ενεργοποιήστε το.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Ενεργοποίηση VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Δημιουργία κωδικού πρόσβασης για συγχρονισμό
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Αυτός κρυπτογραφεί τα δεδομένα σας. Πρέπει να είναι διαφορετικός από τον κωδικό πρόσβασης του λογαριασμού { -brand-google } ή { -brand-apple } σας.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Αυτός ο κωδικός πρόσβασης κρυπτογραφεί και τα προστατεύει τα συγχρονισμένα δεδομένα σας.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Δημιουργία κωδικού πρόσβασης για συγχρονισμό

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Περιμένετε, ανακατευθύνεστε στην εξουσιοδοτημένη εφαρμογή.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Εισαγάγετε το κλειδί ανάκτησης του λογαριασμού σας
account-recovery-confirm-key-instruction = Αυτό το κλειδί ανακτά τα κρυπτογραφημένα δεδομένα περιήγησής σας, όπως κωδικούς πρόσβασης και σελιδοδείκτες, από τους διακομιστές του { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Εισαγάγετε το κλειδί ανάκτησης 32 χαρακτήρων του λογαριασμού σας
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Η υπόδειξη για την τοποθεσία αποθήκευσης είναι:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Συνέχεια
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Δεν μπορείτε να βρείτε το κλειδί ανάκτησης του λογαριασμού σας;

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Δημιουργία νέου κωδικού πρόσβασης
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Ο κωδικός πρόσβασης ορίστηκε
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Δυστυχώς, προέκυψε πρόβλημα κατά τον ορισμό του κωδικού πρόσβασής σας
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Χρήση κλειδιού ανάκτησης λογαριασμού
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Έγινε επαναφορά του κωδικού πρόσβασής σας.
reset-password-complete-banner-message = Μην ξεχάσετε να δημιουργήσετε ένα νέο κλειδί ανάκτησης λογαριασμού από τις ρυθμίσεις του { -product-mozilla-account(capitalization: "lower", case: "gen") } σας για να αποτρέψετε μελλοντικά προβλήματα σύνδεσης.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Δημιουργία νέου κωδικού πρόσβασης
confirm-backup-code-reset-password-input-label = Εισαγάγετε τον κωδικό 10 χαρακτήρων
confirm-backup-code-reset-password-confirm-button = Επιβεβαίωση
confirm-backup-code-reset-password-subheader = Εισαγάγετε εφεδρικό κωδικό ταυτοποίησης
confirm-backup-code-reset-password-instruction = Εισαγάγετε έναν από τους κωδικούς μίας χρήσης που αποθηκεύσατε κατά τη ρύθμιση της ταυτοποίησης δύο παραγόντων.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Έχετε κλειδωθεί;

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Ελέγξτε τα email σας
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Στείλαμε έναν κωδικό επιβεβαίωσης στο <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Εισαγάγετε τον οκταψήφιο κωδικό μέσα σε 10 λεπτά
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Συνέχεια
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Αποστολή νέου κωδικού
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Χρήση διαφορετικού λογαριασμού

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Επαναφορά κωδικού πρόσβασης
confirm-totp-reset-password-subheader-v2 = Εισαγάγετε κωδικό ταυτοποίησης δύο παραγόντων
confirm-totp-reset-password-instruction-v2 = Ελέγξτε την <strong>εφαρμογή ταυτοποίησής</strong> σας για να επαναφορέρετε τον κωδικό πρόσβασής σας.
confirm-totp-reset-password-trouble-code = Πρόβλημα με την εισαγωγή του κωδικού;
confirm-totp-reset-password-confirm-button = Επιβεβαίωση
confirm-totp-reset-password-input-label-v2 = Εισαγάγετε τον εξαψήφιο κωδικό
confirm-totp-reset-password-use-different-account = Χρήση διαφορετικού λογαριασμού

## ResetPassword start page

password-reset-flow-heading = Επαναφορά κωδικού πρόσβασης
password-reset-forgot-heading = Ξεχάσατε τον κωδικό πρόσβασής σας;
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Δοκιμάστε να συνδεθείτε μέσω { -brand-google }, μέσω { -brand-apple } ή με κλειδί πρόσβασης.</signInLink> Εναλλακτικά, εισαγάγετε το email σας και θα σας στείλουμε έναν κωδικό για την επαναφορά του κωδικού πρόσβασής σας.
password-reset-email-input =
    .label = Εισαγάγετε το email σας
password-reset-submit-button-2 = Συνέχεια
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Η επαναφορά του κωδικού πρόσβασής σας ενδέχεται να επηρεάσει την ανάκτηση των συγχρονισμένων δεδομένων του προγράμματος περιήγησης. <learnMoreLink>Μάθετε περισσότερα</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Επαναφορά κωδικού πρόσβασης

## ResetPasswordConfirmed

reset-password-complete-header = Έγινε επαναφορά του κωδικού πρόσβασής σας
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Συνέχεια στο { $serviceName }

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Επαναφέρετε τον κωδικό πρόσβασής σας
password-reset-recovery-method-subheader = Επιλέξτε μια μέθοδο ανάκτησης
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Ας βεβαιωθούμε ότι είστε εσείς, χρησιμοποιώντας τις μεθόδους ανάκτησής σας.
password-reset-recovery-method-phone = Τηλέφωνο ανάκτησης
password-reset-recovery-method-code = Εφεδρικοί κωδικοί ταυτοποίησης
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Απομένει { $numBackupCodes } κωδικός
       *[other] Απομένουν { $numBackupCodes } κωδικοί
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Προέκυψε πρόβλημα κατά την αποστολή του κωδικού στο τηλέφωνο ανάκτησής σας
password-reset-recovery-method-send-code-error-description = Δοκιμάστε ξανά αργότερα ή χρησιμοποιήστε τους εφεδρικούς κωδικούς ταυτοποίησής σας.

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Επαναφορά κωδικού πρόσβασης
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Εισαγάγετε κωδικό ανάκτησης
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = Ένας εξαψήφιος κωδικός έχει αποσταλεί στον αριθμό τηλεφώνου που λήγει σε <span>{ $lastFourPhoneDigits }</span> μέσω μηνύματος κειμένου. Αυτός ο κωδικός λήγει μετά από 5 λεπτά. Μην μοιραστείτε αυτόν τον κωδικό με κανέναν.
reset-password-recovery-phone-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
reset-password-recovery-phone-code-submit-button = Επιβεβαίωση
reset-password-recovery-phone-resend-code-button = Αποστολή νέου κωδικού
reset-password-recovery-phone-resend-success = Ο κωδικός απεστάλη
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Έχετε κλειδωθεί;
reset-password-recovery-phone-send-code-error-heading = Προέκυψε πρόβλημα κατά την αποστολή του κωδικού
reset-password-recovery-phone-code-verification-error-heading = Προέκυψε πρόβλημα κατά την επαλήθευση του κωδικού σας
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Δοκιμάστε ξανά αργότερα.
reset-password-recovery-phone-invalid-code-error-description = Ο κωδικός δεν είναι έγκυρος ή έχει λήξει.
reset-password-recovery-phone-invalid-code-error-link = Χρήση εφεδρικών κωδικών ταυτοποίησης;
reset-password-with-recovery-key-verified-page-title = Επιτυχής επαναφορά κωδικού πρόσβασης
reset-password-complete-new-password-saved = Ο νέος κωδικός πρόσβασης αποθηκεύτηκε!
reset-password-complete-recovery-key-created = Το νέο κλειδί ανάκτησης λογαριασμού δημιουργήθηκε. Κάντε λήψη και αποθήκευσή του τώρα
reset-password-complete-recovery-key-download-info =
    Αυτό το κλειδί είναι απαραίτητο για την ανάκτηση των δεδομένων
    σας εάν ξεχάσετε τον κωδικό πρόσβασής σας. <b>Αποθηκεύστε το σε ένα ασφαλές μέρος
    τώρα, καθώς δεν θα μπορέσετε να αποκτήσετε ξανά πρόσβαση σε αυτήν τη σελίδα αργότερα.</b>

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Σφάλμα 500
server-error-description = Ωχ, κάτι πήγε στραβά. Έχουμε ενημερωθεί και θα ξεκινήσουμε αμέσως να το διορθώνουμε.
server-error-home-button = Αρχική
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Σφάλμα διακομιστή

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Σφάλμα:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Επικύρωση σύνδεσης…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Σφάλμα επιβεβαίωσης
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Ο σύνδεσμος επιβεβαίωσης έληξε
signin-link-expired-message-2 = Ο σύνδεσμος στον οποίο κάνατε κλικ έχει λήξει ή έχει ήδη χρησιμοποιηθεί.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Σφάλμα επιβεβαίωσης σύνδεσης
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Επιβεβαίωση σύνδεσης

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Εισαγάγετε τον κωδικό πρόσβασής σας
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Σύνδεση
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Εισαγάγετε τον κωδικό πρόσβασης <span>για τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Έναρξη συγχρονισμού
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Συνέχεια στο { $serviceName }
signin-subheader-without-logo-default = Συνέχεια στις ρυθμίσεις λογαριασμού
signin-button = Σύνδεση
signin-header = Σύνδεση
signin-use-a-different-account-link = Χρήση διαφορετικού λογαριασμού
signin-forgot-password-link = Ξεχάσατε τον κωδικό πρόσβασής σας;
signin-password-button-label = Κωδικός πρόσβασης
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.
signin-code-expired-error = Ο κωδικός έληξε. Κάντε ξανά σύνδεση.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Κάτι πήγε στραβά. Πραγματοποιήστε ξανά σύνδεση.
signin-account-locked-banner-heading = Επαναφορά κωδικού πρόσβασης
signin-account-locked-banner-description = Κλειδώσαμε τον λογαριασμό σας για να τον προφυλάξουμε από ύποπτη δραστηριότητα.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Επαναφέρετε τον κωδικό πρόσβασής σας για να συνδεθείτε

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Λείπουν χαρακτήρες απο τον σύνδεσμο που κάνατε κλικ και ενδέχεται να έχει καταστραφεί από το πρόγραμμα email σας. Αντιγράψτε προσεκτικά τη διεύθυνση και δοκιμάστε ξανά.
report-signin-header = Αναφορά μη εξουσιοδοτημένης σύνδεσης;
report-signin-body = Λάβατε ένα email σχετικά με κάποια απόπειρα πρόσβασης στον λογαριασμό σας. Θα θέλατε να αναφέρετε αυτήν τη δραστηριότητα ως ύποπτη;
report-signin-submit-button = Αναφορά δραστηριότητας
report-signin-support-link = Γιατί συμβαίνει αυτό;
report-signin-error = Δυστυχώς, προέκυψε πρόβλημα κατά την υποβολή της αναφοράς.
signin-bounced-header = Συγγνώμη. Έχουμε κλειδώσει τον λογαριασμό σας.
# $email (string) - The user's email.
signin-bounced-message = Το email επιβεβαίωσης που στείλαμε στο { $email } επιστράφηκε και έχουμε κλειδώσει τον λογαριασμό σας για να προστατέψουμε τα δεδομένα του { -brand-firefox } σας.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Αν αυτή είναι μια έγκυρη διεύθυνση email, <linkExternal>ενημερώστε μας</linkExternal> και θα σας βοηθήσουμε να ξεκλειδώσετε τον λογαριασμό σας.
signin-bounced-create-new-account = Δεν είστε πλέον κάτοχος αυτού του email; Δημιουργήστε έναν νέο λογαριασμό
back = Πίσω
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Ο λογαριασμός κλειδώθηκε

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Ολοκλήρωση σύνδεσης
signin-passkey-fallback-heading = Εισαγάγετε τον κωδικό πρόσβασής σας για συγχρονισμό
signin-passkey-fallback-body = Για την προστασία των δεδομένων σας, θα πρέπει να εισάγετε τον κωδικό πρόσβασής σας όταν χρησιμοποιείτε αυτό το κλειδί πρόσβασης.
signin-passkey-fallback-password-label = Κωδικός πρόσβασης
signin-passkey-fallback-continue = Συνέχεια
signin-passkey-fallback-forgot-password-link = Ξεχάσατε τον κωδικό πρόσβασής σας;
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Απαιτείται κωδικός πρόσβασης σε αυτήν τη συσκευή
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Αυτό το πρόγραμμα περιήγησης ή συσκευή δεν μπορεί να χρησιμοποιήσει από μόνο του το κλειδί πρόσβασής σας για σύνδεση στον συγχρονισμό.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Το κλειδί πρόσβασής σας δεν κατάφερε να ξεκλειδώσει τον συγχρονισμό
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Κάτι πήγε στραβά, επομένως θα χρειαστείτε τον κωδικό πρόσβασής σας αυτήν τη φορά.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Μάθετε περισσότερα
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Εισαγάγετε τον κωδικό πρόσβασής σας για συγχρονισμό

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Εισαγωγή κωδικού επιβεβαίωσης
signin-passwordless-code-subheading = Η σύνδεση γίνεται σε ένα μόνο βήμα όταν χρησιμοποιείτε αυτόν τον κωδικό.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Εισαγάγετε τον κωδικό που απεστάλη στο <email>{ $email }</email> εντός { $expirationMinutes } λεπτού.
       *[other] Εισαγάγετε τον κωδικό που απεστάλη στο <email>{ $email }</email> εντός { $expirationMinutes } λεπτών.
    }
signin-passwordless-code-input-label-v2 = Εισαγάγετε τον εξαψήφιο κωδικό
signin-passwordless-code-confirm-button = Επιβεβαίωση
signin-passwordless-code-required-error = Απαιτείται κωδικός επιβεβαίωσης
signin-passwordless-code-expired = Έληξε ο κωδικός;
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτο
       *[other] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτα
    }
signin-passwordless-code-resend-link = Αποστολή νέου κωδικού μέσω email.
signin-passwordless-code-resend-error = Κάτι πήγε στραβά. Δεν ήταν δυνατή η αποστολή νέου κωδικού.
signin-passwordless-code-other-account-link = Χρήση διαφορετικού λογαριασμού

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Η εγγραφή γίνεται σε ένα μόνο βήμα όταν χρησιμοποιείτε αυτόν τον κωδικό.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Έχει ενεργοποιηθεί η ταυτοποίηση δύο παραγόντων στον λογαριασμό σας. Συνδεθείτε με τον κωδικό πρόσβασής σας.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Σύνδεση με κωδικό μέσω email
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Εγγραφή με κωδικό μέσω email

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Σύνδεση
signin-recovery-method-subheader = Επιλέξτε μια μέθοδο ανάκτησης
signin-recovery-method-details = Ας βεβαιωθούμε ότι είστε εσείς που χρησιμοποιείτε τις μεθόδους ανάκτησής σας.
signin-recovery-method-phone = Τηλέφωνο ανάκτησης
signin-recovery-method-code-v2 = Εφεδρικοί κωδικοί ταυτοποίησης
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Απομένει { $numBackupCodes } κωδικός
       *[other] Απομένουν { $numBackupCodes } κωδικοί
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Προέκυψε πρόβλημα κατά την αποστολή κωδικού στο τηλέφωνο ανάκτησής σας
signin-recovery-method-send-code-error-description = Δοκιμάστε ξανά αργότερα ή χρησιμοποιήστε τους εφεδρικούς κωδικούς ταυτοποίησής σας.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Σύνδεση μέσω μεθόδου ανάκτησης

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Σύνδεση
signin-recovery-code-sub-heading = Εισαγάγετε εφεδρικό κωδικό ταυτοποίησης
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Εισαγάγετε έναν από τους κωδικούς μιας χρήσης που αποθηκεύσατε κατά τη ρύθμιση της ταυτοποίησης δύο παραγόντων.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Εισαγάγετε τον κωδικό 10 χαρακτήρων
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Επιβεβαίωση
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Χρήση τηλεφώνου ανάκτησης
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Έχετε κλειδωθεί;
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Απαιτείται εφεδρικός κωδικός ταυτοποίησης
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Προέκυψε πρόβλημα κατά την αποστολή κωδικού στο τηλέφωνο ανάκτησής σας
signin-recovery-code-use-phone-failure-description = Δοκιμάστε ξανά αργότερα.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Σύνδεση με εφεδρικό κωδικό

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Σύνδεση
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Εισαγάγετε τον κωδικό ανάκτησης
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Ένας εξαψήφιος κωδικός έχει αποσταλεί στον αριθμό τηλεφώνου που λήγει σε <span>{ $lastFourPhoneDigits }</span> μέσω μηνύματος κειμένου. Αυτός ο κωδικός λήγει μετά από 5 λεπτά. Μην μοιραστείτε αυτόν τον κωδικό με κανέναν.
signin-recovery-phone-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
signin-recovery-phone-code-submit-button = Επιβεβαίωση
signin-recovery-phone-resend-code-button = Αποστολή νέου κωδικού
signin-recovery-phone-resend-success = Ο κωδικός απεστάλη
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Έχετε κλειδωθεί;
signin-recovery-phone-send-code-error-heading = Προέκυψε πρόβλημα κατά την αποστολή του κωδικού
signin-recovery-phone-code-verification-error-heading = Προέκυψε πρόβλημα κατά την επαλήθευση του κωδικού σας
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Δοκιμάστε ξανά αργότερα.
signin-recovery-phone-invalid-code-error-description = Ο κωδικός δεν είναι έγκυρος ή έχει λήξει.
signin-recovery-phone-invalid-code-error-link = Χρήση εφεδρικών κωδικών ταυτοποίησης;
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Έγινε επιτυχής σύνδεση. Ενδέχεται να ισχύσουν περιορισμοί αν χρησιμοποιήσετε ξανά το τηλέφωνο ανάκτησής σας.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Σύνδεση με τηλέφωνο ανάκτησης

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Σας ευχαριστούμε για την εγρήγορσή σας
signin-reported-message = Η ομάδα μας έχει ειδοποιηθεί. Αναφορές σαν κι αυτή μάς βοηθούν να αποκλείουμε τους εισβολείς.

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Εισαγάγετε τον κωδικό επιβεβαίωσης <span>για τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Εισαγάγετε τον κωδικό επιβεβαίωσης που απεστάλη στο <email>{ $email }</email>, εντός 5 λεπτών.
signin-token-code-input-label-v2 = Εισαγάγετε τον εξαψήφιο κωδικό
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Επιβεβαίωση
signin-token-code-code-expired = Έληξε ο κωδικός;
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Αποστολή νέου κωδικού.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτο
       *[other] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτα
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Απαιτείται κωδικός επιβεβαίωσης
signin-token-code-resend-error = Κάτι πήγε στραβά. Δεν ήταν δυνατή η αποστολή νέου κωδικού.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Σύνδεση
signin-totp-code-subheader-v2 = Εισαγάγετε κωδικό ταυτοποίησης δύο παραγόντων
signin-totp-code-instruction-v4 = Ελέγξτε την <strong>εφαρμογή ταυτοποίησής</strong> σας για να επιβεβαιώσετε τη σύνδεσή σας.
signin-totp-code-input-label-v4 = Εισαγάγετε τον εξαψήφιο κωδικό
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Γιατί σας ζητείται να κάνετε ταυτοποίηση;
signin-totp-code-aal-banner-content = Έχετε ρυθμίσει την ταυτοποίηση δύο παραγόντων στον λογαριασμό σας, αλλά δεν έχετε συνδεθεί ακόμα με κωδικό σε αυτήν τη συσκευή.
signin-totp-code-aal-sign-out = Αποσύνδεση σε αυτήν τη συσκευή
signin-totp-code-aal-sign-out-error = Δυστυχώς, προέκυψε πρόβλημα κατά την αποσύνδεση
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Επιβεβαίωση
signin-totp-code-other-account-link = Χρήση διαφορετικού λογαριασμού
signin-totp-code-recovery-code-link = Πρόβλημα με την εισαγωγή του κωδικού;
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Απαιτείται κωδικός ταυτοποίησης
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Πιστοποίηση σύνδεσης
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Ελέγξτε το email σας για τον κωδικό ταυτοποίησης που απεστάλη στο { $email }.
signin-unblock-code-input = Εισαγάγετε κωδικό ταυτοποίησης
signin-unblock-submit-button = Συνέχεια
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Απαιτείται κωδικός ταυτοποίησης
signin-unblock-code-incorrect-length = Ο κωδικός ταυτοποίησης πρέπει να περιέχει 8 χαρακτήρες
signin-unblock-code-incorrect-format-2 = Ο κωδικός ταυτοποίησης μπορεί να περιέχει μόνο γράμματα ή/και αριθμούς
signin-unblock-resend-code-button = Δεν βρίσκεται στα εισερχόμενα ή στα ανεπιθύμητα; Αποστολή ξανά
signin-unblock-support-link = Γιατί συμβαίνει αυτό;
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Επιβεβαίωση email
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Εισαγάγετε τον κωδικό επιβεβαίωσης <span>για τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Εισαγάγετε τον κωδικό επιβεβαίωσης που απεστάλη στο <email>{ $email }</email>, εντός 5 λεπτών.
confirm-signup-code-input-label = Εισαγάγετε τον εξαψήφιο κωδικό
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Επιβεβαίωση
confirm-signup-code-sync-button = Έναρξη συγχρονισμού
confirm-signup-code-code-expired = Έληξε ο κωδικός;
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Αποστολή νέου κωδικού.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτο
       *[other] Αποστολή νέου κωδικού μέσω email σε { $seconds } δευτερόλεπτα
    }
confirm-signup-code-success-alert = Επιτυχής επιβεβαίωση λογαριασμού
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Απαιτείται κωδικός επιβεβαίωσης
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = Το { -brand-firefox } θα προσπαθήσει να σας μεταφέρει στην αρχική καρτέλα για να χρησιμοποιήσετε μια μάσκα email αφού συνδεθείτε.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Δημιουργία κωδικού πρόσβασης
signup-relay-info = Απαιτείται ένας κωδικός πρόσβασης για τη διαχείριση των μασκών email σας και την πρόσβαση στα εργαλεία ασφαλείας της { -brand-mozilla }.
signup-sync-info = Συγχρονίστε τους κωδικούς πρόσβασης, τους σελιδοδείκτες και πολλά άλλα, σε όποια συσκευή χρησιμοποιείτε το { -brand-firefox }.
signup-sync-info-with-payment = Συγχρονίστε τους κωδικούς πρόσβασης, τις μεθόδους πληρωμής, τους σελιδοδείκτες και πολλά άλλα, σε όποια συσκευή χρησιμοποιείτε το { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Αλλαγή email
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Δημιουργία λογαριασμού

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Ο συγχρονισμός είναι ενεργός
signup-confirmed-sync-success-banner = Ο { -product-mozilla-account(capitalization: "lower", case: "nom") } επιβεβαιώθηκε
signup-confirmed-sync-button = Έναρξη περιήγησης
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Οι κωδικοί πρόσβασης, οι μέθοδοι πληρωμής, οι διευθύνσεις, οι σελιδοδείκτες, το ιστορικό σας και πολλά άλλα μπορούν να συγχρονίζονται σε όποια συσκευή χρησιμοποιείτε το { -brand-firefox }.
signup-confirmed-sync-description-v2 = Οι κωδικοί πρόσβασης, οι διευθύνσεις, οι σελιδοδείκτες, το ιστορικό σας και πολλά άλλα μπορούν να συγχρονίζονται σε όποια συσκευή χρησιμοποιείτε το { -brand-firefox }.
signup-confirmed-sync-add-device-link = Προσθήκη άλλης συσκευής
signup-confirmed-sync-manage-sync-button = Διαχείριση συγχρονισμού
signup-confirmed-sync-set-password-success-banner = Ο κωδικός πρόσβασης συγχρονισμού δημιουργήθηκε
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Ο συγχρονισμός είναι ενεργός

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Απαιτείται ενημέρωση του { -brand-firefox }
update-firefox-description = O { -product-mozilla-account(capitalization: "lower", case: "nom") } σας αξιοποιεί λειτουργίες που δεν υποστηρίζονται στην έκδοση του { -brand-firefox } που χρησιμοποιείτε. Κάντε λήψη και εγκατάσταση της πιο πρόσφατης έκδοσης του { -brand-firefox } για να συνεχίσετε.
update-firefox-download-button = Λήψη τελευταίας έκδοσης
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Απαιτείται ενημέρωση του { -brand-firefox }
