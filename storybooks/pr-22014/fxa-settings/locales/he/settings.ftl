# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = קוד חדש נשלח לדוא״ל שלך.
resend-link-success-banner-heading = קישור חדש נשלח לדוא״ל שלך.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = מומלץ להוסיף את { $accountsEmail } לרשימת אנשי הקשר שלך כדי לוודא העברה חלקה.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = חזרה
button-back-title = חזרה

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = הורדה והמשך
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = אירעה שגיאה בהורדת מפתח שחזור החשבון, עמך הסליחה.

## ButtonPasskeySignin

button-passkey-signin = כניסה באמצעות מפתח גישה
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = בתהליך התחברות מאובטחת…

## Dark mode toggle

dark-mode-toggle-light = בהיר
dark-mode-toggle-dark = כהה
dark-mode-toggle-system = מערכת
dark-mode-toggle-label = הפעלה/כיבוי של ערכת נושא

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = הוּרד
datablock-copy =
    .message = הועתק
datablock-print =
    .message = הודפס

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] הקוד הועתק
       *[other] הקודים הועתקו
    }
datablock-download-success =
    { $count ->
        [one] הקוד הורד
       *[other] הקודים הורדו
    }
datablock-print-success =
    { $count ->
        [one] הקוד הודפס
       *[other] הקודים הודפסו
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = הועתק

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (משוער)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = ‏{ $region }, { $country } (משוער)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = ‏{ $city }, { $country } (משוער)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (משוער)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = מיקום לא ידוע
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = ‏{ $browserName } ב־{ $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = ‏{ $browserName } ב־{ $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = כתובת IP:‏ { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-cta = חיבור מכשיר
firefox-promo-banner-switch-description = בעת המעבר ל־{ -brand-firefox }, ניתן להביא את הסימניות, הססמאות, ההיסטוריה שלך ועוד, כך שאפשר לגלוש בלי לפספס פעימה.
firefox-promo-banner-switch-cta = מעבר ל־{ -brand-firefox }

## Footer

# Link to the Mozilla accounts help site
footer-help-link = עזרה
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = שפה וערכת נושא
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = שפה
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = ערכת נושא
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = ערכת נושא

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = ססמה
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = חזרה על הססמה
form-password-with-inline-criteria-signup-submit-button = יצירת חשבון
form-password-with-inline-criteria-reset-new-password =
    .label = ססמה חדשה
form-password-with-inline-criteria-confirm-password =
    .label = אימות ססמה
form-password-with-inline-criteria-reset-submit-button = יצירת ססמה חדשה
form-password-with-inline-criteria-old-password-label =
    .label = ססמה ישנה
form-password-with-inline-criteria-change-password-submit-button = שינוי ססמה
form-password-with-inline-criteria-set-password-new-password-label =
    .label = ססמה
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = חזרה על הססמה
form-password-with-inline-criteria-set-password-submit-button = התחלה בסנכרון
form-password-with-inline-criteria-match-error = הססמאות אינן תואמות
form-password-with-inline-criteria-sr-too-short-message = הססמה חייבת להכיל לפחות 8 תווים.ת
form-password-with-inline-criteria-sr-not-email-message = הססמה אינה יכולה להכיל את כתובת הדוא״ל שלך.
form-password-with-inline-criteria-sr-not-common-message = אסור שהססמה תהיה ססמה נפוצה.
form-password-with-inline-criteria-sr-requirements-met = הססמה שהוזנה מכבדת את כל הדרישות לססמה תקינה.
form-password-with-inline-criteria-sr-passwords-match = הססמאות שהוזנו תואמות.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = שדה זה נדרש

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = יש להזין קוד בן { $codeLength } ספרות כדי להמשיך
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = יש להזין קוד בן { $codeLength } תווים כדי להמשיך
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = מפתח לשחזור חשבון { -brand-firefox }
get-data-trio-download-2 =
    .aria-label = הורדה
    .title = הורדה
get-data-trio-copy-2 =
    .aria-label = העתקה
    .title = העתקה
get-data-trio-print-2 =
    .aria-label = הדפסה
    .title = הדפסה

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = התרעה
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = לתשומת ליבך
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = אזהרה
authenticator-app-aria-label =
    .aria-label = יישום מאמת
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = הודעת SMS לשחזור מופעלת
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = הודעת SMS לשחזור מושבתת
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = דגל קנדי
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = סימון
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = הצלחה
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = מופעל
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = חץ שמאלה
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = סגירת הודעה
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = קוד
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = עריכה
error-icon-aria-label =
    .aria-label = שגיאה
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = מידע
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = דגל ארצות הברית
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = בטעינה
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = מפתח גישה
hearts-broken-image-aria-label =
    .aria-label = מחשב וטלפון נייד עם תמונה של לב שבור על כל אחד
hearts-verified-image-aria-label =
    .aria-label = מחשב, טלפון נייד ומחשב לוח עם תמונה של לב פועם על כל אחד
signin-recovery-code-image-description =
    .aria-label = מסמך המכיל טקסט מוסתר.
signin-totp-code-image-label =
    .aria-label = מכשיר עם קוד נסתר בן 6 ספרות.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = איור המייצג מפתח שחזור חשבון.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = איור המייצג מפתח שחזור חשבון.
password-image-aria-label =
    .aria-label = איור המייצג הקלדת ססמה.
lightbulb-aria-label =
    .aria-label = איור המייצג יצירת רמז לאחסון.
email-code-image-aria-label =
    .aria-label = איור המייצג מייל המכיל קוד.
recovery-phone-image-description =
    .aria-label = מכשיר נייד המקבל קוד בהודעת טקסט.
recovery-phone-code-image-description =
    .aria-label = קוד שהתקבל במכשיר נייד.
backup-recovery-phone-image-aria-label =
    .aria-label = מכשיר נייד עם יכולות של הודעות SMS
backup-authentication-codes-image-aria-label =
    .aria-label = מסך מכשיר עם קודים
sync-clouds-image-aria-label =
    .aria-label = עננים עם סמל של סנכרון
confetti-falling-image-aria-label =
    .aria-label = קונפטי נופל מונפש
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = חלון של { -brand-firefox } עם תג עגול המציג סימן וי ירוק ו־״VPN״, המציין שה־VPN פעיל.
sync-devices-image-aria-label =
    .aria-label = חלון דפדפן של מחשב שולחני וטלפון נייד, שניהם מסתנכרנים, כשלצידם הקמע של { -brand-firefox }
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = הלוגו של { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = איור המייצג שינוי ססמה מוצלח.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = התחברת ל־{ -brand-firefox }.
inline-recovery-key-setup-create-header = אבטחת החשבון שלך
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = יש לך רגע להגן על הנתונים שלך?
inline-recovery-key-setup-info = ניתן ליצור מפתח לשחזור חשבון כדי לשחזר את נתוני הגלישה המסונכרנים שלך אם הססמה שלך תישכח.
inline-recovery-key-setup-start-button = יצירת מפתח שחזור חשבון
inline-recovery-key-setup-later-button = אעשה זאת מאוחר יותר

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = הסתרת ססמה
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = הצגת ססמה
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = הססמה שלך גלויה כרגע על המסך.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = הססמה שלך מוסתרת כרגע.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = הססמה שלך עכשיו גלויה על המסך.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = הססמה שלך עכשיו מוסתרת.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = בחירת מדינה
input-phone-number-enter-number = נא להכניס מספר טלפון
input-phone-number-country-united-states = ארצות הברית
input-phone-number-country-canada = קנדה

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = קישור לאיפוס ססמה פגום
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = קישור האימות פגום
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = קישור פגום
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = דיווח על קישור פגום
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = לקישור שלחצת חסרים תווים, ויתכן שנפגם על־ידי לקוח הדואר האלקטרוני שלך. יש להעתיק את כתובת הקישור בזהירות, ולנסות שוב.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = קבלת קישור חדש

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = נזכרת בססמה שלך?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = יש לך מפתח גישה או שנזכרת בססמה שלך?
# link navigates to the sign in page
remember-password-signin-link = כניסה

## Locale Toggle Component

locale-toggle-select-label = בחירת שפה
locale-toggle-browser-default = ברירת המחדל של הדפדפן
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = בקשה שגויה
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = בקשה שגויה

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = סיום הצימוד ביישומון
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = סגירת דף זה
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = יש להקיש על <b>תפריט היישומון</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>יש להתחבר</b>, ולאחר מכן לסרוק את הקוד
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = מידע נוסף

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = יש לבחור בססמה חזקה שלא השתמשת בה באתרים אחרים. יש לוודא כי עומדת בדרישות האבטחה:
password-strength-short-instruction = יש לבחור בססמה חזקה:
password-strength-inline-min-length = לפחות 8 תווים
password-strength-inline-not-email = לא כתובת הדוא״ל שלך
password-strength-inline-not-common = לא ססמה נפוצה
password-strength-inline-confirmed-must-match = האימות מתאים לססמה החדשה
password-strength-inline-passwords-match = הססמאות תואמות

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = הטלפון שלך. החוקים שלך.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = להמשיך מהמקום שבו שהפסקת, לא משנה לאן תלכו.
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = הלשוניות שלך ועוד, מוכנים בטלפון שלך
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = הדפדפן שנתת בו אמון, בטלפון שלך
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = אותו ה־{ -brand-firefox }. מסך שונה.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = הפרטיות שלך לא צריכה להיעצר כאן
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = לשמור יותר מהגלישה שלך לעצמך
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = הטלפון שלך יכול להיות קצת יותר נקי מהסחות דעת
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = דרך רגועה יותר לגלוש
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = יש לסרוק כדי להוריד את היישומון לנייד
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = קוד QR להורדת היישומון { -brand-firefox } לנייד. יש למקם את מצלמת הטלפון שלך בפינה הימנית התחתונה של המסך כדי לסרוק אותו.

## Notification Promo Banner component

account-recovery-notification-cta = יצירה
account-recovery-notification-header-value = לא לאבד את הנתונים שלך אם הססמה שלך תישכח
account-recovery-notification-header-description = ניתן ליצור מפתח לשחזור חשבון כדי לשחזר את נתוני הגלישה המסונכרנים שלך אם הססמה שלך תישכח.
recovery-phone-promo-cta = הוספת טלפון לשחזור
recovery-phone-promo-heading = הוספת הגנה נוספת לחשבון שלך באמצעות טלפון לשחזור
recovery-phone-promo-description = כעת ניתן להתחבר עם ססמה חד פעמית באמצעות SMS אם אין באפשרותך להשתמש ביישומון האימות הדו־שלבי שלך.
recovery-phone-promo-info-link = מידע נוסף על שחזור וסיכון החלפת כרטיס SIM
promo-banner-dismiss-button =
    .aria-label = סגירת באנר

## Ready component

ready-complete-set-up-instruction = ניתן להשלים את ההתקנה על ידי הקלדת הססמה החדשה שלך במכשירי ה־{ -brand-firefox } הנוספים שלך.
manage-your-account-button = ניהול החשבון שלך
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = כעת ניתן להשתמש ב־{ $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = כעת באפשרותך להשתמש בהגדרות החשבון
# Message shown when the account is ready but the user is not signed in
ready-account-ready = החשבון שלך מוכן!
ready-continue = המשך
sign-in-complete-header = ההתחברות אומתה
sign-up-complete-header = החשבון מאומת
primary-email-verified-header = כתובת הדוא״ל הראשית עברה אימות
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = ההתחברות אומתה
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = החשבון מאומת
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = כתובת הדוא״ל הראשית עברה אימות

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = מקומות לאחסון המפתח שלך:
flow-recovery-key-download-storage-ideas-folder-v2 = תיקייה במכשיר מאובטח
flow-recovery-key-download-storage-ideas-cloud = אחסון ענן מהימן
flow-recovery-key-download-storage-ideas-print-v2 = עותק פיזי מודפס
flow-recovery-key-download-storage-ideas-pwd-manager = מנהל ססמאות

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = הוספת רמז שיעזור למצוא את המפתח שלך
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = רמז זה אמור לעזור לך לזכור היכן שמרת את מפתח שחזור החשבון שלך. נוכל להראות לך אותו במהלך איפוס ססמה כדי לשחזר את הנתונים שלך.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = נא להכיס רמז (אופציונלי)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = סיום
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = הרמז חייב להכיל פחות מ־255 תווים.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = הרמז אינו יכול להכיל תווי יוניקוד שלא בטוחים. רק אותיות, מספרים, סימני פיסוק וסמלים מותרים.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = אזהרה
password-reset-chevron-expanded = צמצום האזהרה
password-reset-chevron-collapsed = הרחבת האזהרה
password-reset-warning-review-sign-in-options = כדאי לסקור את אפשרויות הכניסה כדי לשמור על נתוני הדפדפן
password-reset-warning-have-key = יש לך מפתח לשחזור החשבון?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = ניתן להשתמש בו כדי לאפס את הססמה שלך ולשמור על הנתונים שלך
password-reset-warning-signed-in-device = עדיין מחובר במכשיר אחר?
password-reset-warning-signed-in-device-description = ייתכן שנתוני הדפדפן שלך עדיין זמינים. יש לאפס את הססמה שלך ולאחר מכן להתחבר במכשיר ההוא כדי לשחזר ולסנכרן את הנתונים שלך.
password-reset-warning-restore-data-link = מידע נוסף על אופן שחזור נתוני דפדפן ממכשיר המחובר לחשבון
password-reset-warning-new-device = יש לך מכשיר חדש אבל אין לך גישה לישנים שלך?
password-reset-warning-new-device-description = לאחר איפוס הססמה שלך, נתוני דפדפן מוצפנים שנמצאים בשרתי { -brand-firefox } לא יהיו זמינים במכשיר זה.

## Alert Bar

alert-bar-close-message = סגירת הודעה

## User's avatar

avatar-your-avatar =
    .alt = הדמות המייצגת שלך
avatar-default-avatar =
    .alt = דמות מייצגת ברירת מחדל

##

bento-menu-title-3 = מוצרי { -brand-mozilla }
bento-menu-tagline = מוצרים נוספים מ־{ -brand-mozilla } שמגנים על הפרטיות שלך
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = דפדפן ‏{ -brand-firefox } למחשבים שולחניים
bento-menu-firefox-mobile = דפדפן ‏{ -brand-firefox } לטלפונים ניידים
bento-menu-made-by-mozilla = נוצר על־ידי { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = קבלת { -brand-firefox } לנייד או למחשב לוח
connect-another-find-fx-mobile-2 = ניתן למצוא את { -brand-firefox } ב־{ -google-play } וב־{ -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = הורדת { -brand-firefox } מה־{ -google-play }
connect-another-app-store-image-3 =
    .alt = הורדת { -brand-firefox } מה־{ -app-store }

## Connected services section

cs-heading = שירותים מחוברים
cs-description = כל מה שמשמש אותך והתחברת אליו.
cs-cannot-refresh = הייתה בעיה בריענון רשימת השירותים המחוברים, עמך הסליחה.
cs-cannot-disconnect = הלקוח לא נמצא, לא ניתן להתנתק
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = נותקת מ־{ $service }
cs-refresh-button =
    .title = ריענון שירותים מחוברים
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = חיבור מכשיר
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = פריטים חסרים או כפולים?
cs-disconnect-sync-heading = ניתוק מ־Sync

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = נתוני הגלישה שלך יישארו ב־<span>{ $device }</span>, אך לא יסתנכרנו עוד עם החשבון שלך.
cs-disconnect-sync-reason-3 = מהי הסיבה העיקרית לניתוק <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = מכשיר זה:
cs-disconnect-sync-opt-suspicious = חשוד
cs-disconnect-sync-opt-lost = אבוד או גנוב
cs-disconnect-sync-opt-old = ישן או שהוחלף
cs-disconnect-sync-opt-duplicate = כפול
cs-disconnect-sync-opt-not-say = אעדיף שלא לומר

##

cs-disconnect-advice-confirm = בסדר, הבנתי
cs-disconnect-lost-advice-heading = המכשיר האבוד או הגנוב נותק
cs-disconnect-lost-advice-content-3 = מכיוון שהמכשיר שלך אבד או נגנב, על מנת לשמור על בטיחות המידע שלך, עליך לשנות את ססמת { -product-mozilla-account(case: "the") } שלך בהגדרות החשבון שלך. כדאי גם לחפש מידע מאת יצרן המכשיר שלך לגבי מחיקת הנתונים שלך מרחוק.
cs-disconnect-suspicious-advice-heading = מכשיר חשוד נותק
cs-disconnect-suspicious-advice-content-2 = אם המכשיר המנותק אכן חשוד, כדי לשמור על בטיחות המידע שלך, עליך לשנות את ססמת { -product-mozilla-account(case: "the") } שלך בהגדרות החשבון שלך. יש גם לשנות את כל שאר הססמאות ששמרת ב־{ -brand-firefox } על־ידי הקלדת about:logins בשורת הכתובת.
cs-sign-out-button = התנתקות

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = ה־VPN המובנה של { -brand-firefox }

## Data collection section

dc-heading = איסוף ושימוש בנתונים
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = דפדפן { -brand-firefox }
dc-subheader-content-2 = לאפשר ל{ -product-mozilla-accounts } לשלוח נתונים טכניים אל { -brand-mozilla }.
dc-subheader-ff-content = כדי לסקור או לעדכן את הגדרות הנתונים הטכניים והאינטראקטיביים של דפדפן ה־{ -brand-firefox } שלך, יש לפתוח את הגדרות { -brand-firefox } ולנווט אל פרטיות ואבטחה.
dc-opt-out-success-2 = ביטול ההצטרפות הצליח. { -product-mozilla-accounts } לא ישלחו נתונים טכניים אל { -brand-mozilla }.
dc-opt-in-success-2 = תודה! שיתוף הנתונים האלה עוזר לנו לשפר את { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = הייתה בעיה בשינוי העדפת איסוף הנתונים שלך, עמך הסליחה
dc-learn-more = מידע נוסף

## Synced data row

dc-subheader-synced-data = נתונים מסונכרנים
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = מחיקת נתונים מסונכרנים המאוחסנים בשרתים של { -brand-mozilla }. פעולה זו לא תמחק אוטומטית נתונים במכשירים שלך או תבטל את הסנכרון. כדי לנהל את הפריטים המסונכרנים במכשיר זה, <accountSettingsLink>יש לעבור אל חשבון וסנכרון</accountSettingsLink> בהגדרות של { -brand-firefox }.
dc-synced-data-delete-button = מחיקת נתונים מסונכרנים
drop-down-menu-title-2 = תפריט { -product-mozilla-account(case: "a") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = מחובר בתור
drop-down-menu-sign-out = התנתקות
drop-down-menu-sign-out-error-2 = הייתה בעיה בהתנתקות מהחשבון שלך, עמך הסליחה

## Flow Container

flow-container-back = חזרה

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = שלב 1 מתוך 2
delete-sync-data-confirm-pwd-heading = נא להכניס מחדש את הססמה שלך לצורך אבטחה
delete-sync-data-confirm-pwd-input-label = נא להכניס את הססמה שלך
delete-sync-data-confirm-pwd-submit-button = המשך

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = שלב 2 מתוך 2
delete-sync-data-heading = למחוק את הנתונים המסונכרנים?
delete-sync-data-content = פעולה זו מוחקת את הנתונים המסונכרנים שלך משרתי { -brand-mozilla }, ולא מהמכשירים שלך. אם הסנכרון מופעל, הנתונים שלך יסונכרנו בחזרה לשרתי { -brand-mozilla }. הסנכרון יימשך בכל מקום שבו החשבון שלך מחובר.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = ‏{ $deviceName } (מכשיר זה)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = מכשיר לא ידוע
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = התנתקות להפסקת סנכרון הנתונים
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = התנתקות
delete-sync-data-cancel = ביטול
delete-sync-data-delete = מחיקה
delete-sync-data-delete-and-sign-out = מחיקה והתנתקות

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = נא להכניס מחדש את הססמה שלך לצורך אבטחה
flow-recovery-key-confirm-pwd-input-label = נא להכניס את הססמה שלך
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = יצירת מפתח שחזור חשבון
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = יצירת מפתח שחזור חשבון חדש

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = מפתח שחזור חשבון נוצר — יש להוריד ולאחסן אותו כעת במקום בטוח
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = מפתח זה מאפשר לך לשחזר את הנתונים שלך אם הססמה שלך תישכח. יש להוריד אותו עכשיו ולשמור אותו במקום שקל לזכור — לא תהיה לך אפשרות לחזור לדף זה מאוחר יותר.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = המשך ללא הורדה

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = נוצר מפתח לשחזור החשבון

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = יצירת מפתח לשחזור החשבון למקרה שהססמה שלך תישכח
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = שינוי מפתח שחזור החשבון שלך
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = אנו מצפינים נתוני גלישה – ססמאות, סימניות ועוד. זה נהדר לפרטיות, אבל ייתכן שהנתונים שלך יאבדו אם הססמה שלך תישכח.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = לכן יצירת מפתח שחזור חשבון היא כל כך חשובה - באפשרותך להשתמש בו כדי לשחזר את הנתונים שלך.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = תחילת עבודה
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = ביטול

## FlowSetup2faApp

flow-setup-2fa-qr-heading = חיבור ליישומון המאמת שלך
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>שלב 1:</strong> יש לסרוק את קוד ה־QR הזה באמצעות כל יישומון מאמת, כמו Duo או Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = קוד QR להגדרת אימות דו־שלבי. יש לסרוק אותו, או לבחור באפשרות ״אין לך אפשרות לסרוק קוד QR?״ כדי לקבל מפתח סודי להגדרה במקום זאת.
flow-setup-2fa-cant-scan-qr-button = אין לך אפשרות לסרוק קוד QR?
flow-setup-2fa-manual-key-heading = הזנת הקוד באופן ידני
flow-setup-2fa-manual-key-instruction = <strong>שלב 1:</strong> יש להזין את הקוד הזה ביישומון המאמת המועדף עליך.
flow-setup-2fa-scan-qr-instead-button = האם לסרוק קוד QR במקום?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = מידע נוסף על יישומוני אימות
flow-setup-2fa-button = המשך
flow-setup-2fa-step-2-instruction = <strong>שלב 2:</strong> יש להזין את הקוד מיישומון האימות שלך.
flow-setup-2fa-input-label = נא להזין קוד בן 6 ספרות
flow-setup-2fa-code-error = הקוד לא חוקי או שפג תוקפו. נא לבדוק את היישומון המאמת שלך ולנסות שוב.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = בחירת אמצעי לשחזור
flow-setup-2fa-backup-choice-description = שיטה זו מאפשרת לך להתחבר אם אין באפשרותך לגשת למכשיר הנייד או ליישומון המאמת שלך.
flow-setup-2fa-backup-choice-phone-title = טלפון לשחזור
flow-setup-2fa-backup-choice-phone-badge = הכי קל
flow-setup-2fa-backup-choice-phone-info = קבלת קוד לשחזור באמצעות הודעת טקסט. כרגע זמין בארה״ב ובקנדה.
flow-setup-2fa-backup-choice-code-badge = הכי בטוח
flow-setup-2fa-backup-choice-code-info = יצירה ושמירה של קודי אימות לשימוש חד פעמי.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = מידע על שחזור וסיכון החלפת כרטיס SIM

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = נא לאשר ששמרת את הקודים שלך על־ידי הזנת אחד מהם. ללא קודים אלה, ייתכן שלא יהיה באפשרותך להתחבר אם אין לך את היישומון המאמת שלך.
flow-setup-2fa-backup-code-confirm-code-input = נא להזין קוד בן 10 תווים
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = סיום

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-save-these-codes = יש לשמור אותם במקום שקל לזכור. אם אין לך גישה ליישומון המאמת שלך, יהיה עליך להזין אחד מהם כדי להיכנס.
flow-setup-2fa-backup-code-dl-button-continue = המשך

##

flow-setup-2fa-inline-complete-success-banner = אימות דו־שלבי הופעל
flow-setup-2fa-inline-complete-success-banner-description = כדי להגן על כל המכשירים המחוברים שלך, עליך להתנתק מכל מקום שבו חשבון זה נמצא בשימוש, ולאחר מכן להתחבר שוב באמצעות האימות הדו־שלבי החדש שלך.
flow-setup-2fa-inline-complete-backup-phone = טלפון לשחזור
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] נותר קוד אחד
       *[other] נותרו { $count } קודים
    }
flow-setup-2fa-inline-complete-backup-code-description = זוהי שיטת השחזור הבטוחה ביותר אם אין באפשרותך להתחבר באמצעות המכשיר הנייד או היישומון המאמת שלך.
flow-setup-2fa-inline-complete-backup-phone-description = זוהי שיטת השחזור הקלה ביותר אם אין באפשרותך להתחבר באמצעות היישומון המאמת שלך.
flow-setup-2fa-inline-complete-learn-more-link = כיצד זה מגן על החשבון שלך
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = המשך אל { $serviceName }
flow-setup-2fa-prompt-heading = הגדרת אימות דו־שלבי
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = ‏{ $serviceName } דורש שיוגדר אימות דו־שלבי כדי לשמור על אבטחת החשבון שלך.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = ההתחברות בוצעה בהצלחה באמצעות מפתח גישה
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = ‏{ $serviceName } דורש גם אימות דו־שלבי עבור { -product-mozilla-account(case: "the") } שלך. לאחר ההגדרה, לא יהיה בו צורך יותר בעת כניסה באמצעות מפתח גישה.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = באפשרותך להשתמש בכל אחת מ<authenticationAppsLink>יישומוני האימות האלו</authenticationAppsLink> כדי להמשיך.
flow-setup-2fa-prompt-continue-button = המשך

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = נא להכניס את קוד האימות
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = קוד בן שש ספרות נשלח אל <span>{ $phoneNumber }</span> בהודעת טקסט. קוד זה יפוג לאחר 5 דקות.
flow-setup-phone-confirm-code-input-label = נא להזין קוד בן 6 ספרות
flow-setup-phone-confirm-code-button = אישור
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = פג תוקף הקוד?
flow-setup-phone-confirm-code-resend-code-button = שליחת הקוד מחדש
flow-setup-phone-confirm-code-resend-code-success = הקוד נשלח
flow-setup-phone-confirm-code-success-message-v2 = נוסף טלפון לשחזור
flow-change-phone-confirm-code-success-message = טלפון לשחזור השתנה
flow-setup-phone-submit-number-heading = אימות מספר הטלפון שלך
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = תישלח אליך הודעת טקסט מ־{ -brand-mozilla } עם קוד לאימות המספר שלך. אין לשתף את הקוד הזה עם אף אחד.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = טלפון לשחזור זמין רק בארצות הברית ובקנדה. מספרי VoIP ומסכות טלפון אינם מומלצים.
flow-setup-phone-submit-number-legal = מסירת המספר שלך מהווה הסכמה שנשמור אותו כדי שנוכל לשלוח לך הודעת טקסט לצורך אימות החשבון בלבד. ייתכן שיחולו תעריפי הודעות ונתונים.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = שליחת קוד

## HeaderLockup component, the header in account settings

header-menu-open = סגירת תפריט
header-menu-closed = תפריט ניווט באתר
header-back-to-top-link =
    .title = חזרה למעלה
header-back-to-settings-link =
    .title = חזרה להגדרות של { -product-mozilla-account(case: "a") }
header-title-2 = { -product-mozilla-account(case: "a") }
header-help = עזרה

## Linked Accounts section

la-heading = חשבונות מקושרים
la-description = יש לך גישה מורשית לחשבונות הבאים.
la-set-password-button = הגדרת ססמה
la-unlink-heading = ביטול קישור מחשבון צד שלישי
la-unlink-content-3 = האם ברצונך לבטל את קישור החשבון שלך? ביטול קישור החשבון שלך אינו מנתק אותך אוטומטית מהשירותים המחוברים שלך. כדי לעשות זאת, יהיה עליך להתנתק באופן ידני מאזור 'שירותים מחוברים'.
la-unlink-content-4 = לפני ביטול קישור החשבון שלך, עליך להגדיר ססמה. ללא ססמה, לא יהיה באפשרותך להיכנס לאחר ביטול קישור החשבון שלך.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = סגירה
modal-cancel-button = ביטול

## ModalMfaProtected

modal-mfa-protected-title = נא להכניס את קוד האימות
modal-mfa-protected-subtitle = נא לעזור לנו לוודא ששינוי פרטי החשבון שלך מתבצע על ידך
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך דקה אחת.
       *[other] נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך { $expirationTime } דקות.
    }
modal-mfa-protected-input-label = נא להזין קוד בן 6 ספרות
modal-mfa-protected-cancel-button = ביטול
modal-mfa-protected-confirm-button = אישור
modal-mfa-protected-code-expired = פג תוקף הקוד?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = שליחת קוד חדש בדוא״ל.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = שעון המכשיר שלך שגוי. נא לתקן את התאריך והשעה במכשיר ולנסות שוב.

## Modal Verify Session

mvs-verify-your-email-2 = אימות כתובת הדוא״ל שלך
mvs-enter-verification-code-2 = נא להכניס את קוד האימות שלך
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = נא להכניס את קוד האימות שנשלח אל <email>{ $email }</email> תוך 5 דקות.
msv-cancel-button = ביטול
msv-submit-button-2 = אימות

## Settings Nav

nav-settings = הגדרות
nav-profile = פרופיל
nav-security = אבטחה
nav-connected-services = שירותים מחוברים
nav-data-collection = איסוף ושימוש בנתונים
nav-paid-subs = מינויים בתשלום
nav-email-prefs = העדפות דוא״ל

## Page2faChange

page-2fa-change-title = שינוי אימות דו־שלבי
page-2fa-change-success = האימות הדו־שלבי עודכן
page-2fa-change-success-additional-message = כדי להגן על כל המכשירים המחוברים שלך, עליך להתנתק מכל מקום שבו חשבון זה נמצא בשימוש, ולאחר מכן להתחבר שוב באמצעות האימות הדו־שלבי החדש שלך.
page-2fa-change-totpinfo-error = אירעה שגיאה בהחלפת יישומון האימות הדו־שלבי שלך. נא לנסות שוב מאוחר יותר.
page-2fa-change-qr-instruction = <strong>שלב 1:</strong> יש לסרוק את קוד QR זה באמצעות כל יישומון מאמת, כמו Duo או Google Authenticator. פעולה זו תיצור חיבור חדש, חיבורים ישנים לא יעבדו יותר.

## Two Step Authentication - replace backup authentication code

# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = יש לשמור את הקודים האלו במקום שקל לזכור. הקודים הישנים שלך יוחלפו לאחר שהשלב הבא יושלם.

## Page2faSetup

page-2fa-setup-title = אימות דו־שלבי
page-2fa-setup-totpinfo-error = אירעה שגיאה בהגדרת האימות הדו־שלבי. נא לנסות שוב מאוחר יותר.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = הקוד הזה שגוי. נא לנסות שוב.
page-2fa-setup-success = אימות דו־שלבי הופעל
page-2fa-setup-success-additional-message = כדי להגן על כל המכשירים המחוברים שלך, עליך להתנתק מכל מקום שבו חשבון זה נמצא בשימוש, ולאחר מכן להתחבר שוב באמצעות אימות דו־שלבי.

## Avatar change page

avatar-page-title =
    .title = תמונת פרופיל
avatar-page-add-photo = הוספת תמונה
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = צילום תמונה
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = הסרת תמונה
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = צילום תמונה מחדש
avatar-page-cancel-button = ביטול
avatar-page-save-button = שמירה
avatar-page-saving-button = מתבצעת שמירה…
avatar-page-zoom-out-button =
    .title = התרחקות
avatar-page-zoom-in-button =
    .title = התקרבות
avatar-page-rotate-button =
    .title = סיבוב
avatar-page-camera-error = לא ניתן לאתחל את המצלמה
avatar-page-new-avatar =
    .alt = תמונת פרופיל חדשה
avatar-page-file-upload-error-3 = הייתה בעיה בהעלאת תמונת הפרופיל שלך
avatar-page-delete-error-3 = הייתה בעיה במחיקת תמונת הפרופיל שלך
avatar-page-image-too-large-error-2 = גודל קובץ התמונה גדול מדי להעלאה

## Password change page

pw-change-header =
    .title = שינוי ססמה
pw-8-chars = לפחות 8 תווים
pw-not-email = לא כתובת הדוא״ל שלך
pw-change-must-match = הססמה החדשה צריכה להיות תואמת לשדה אימות הססמה
pw-commonly-used = לא ססמה נפוצה
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = שמרו על עצמכם — אל תשתמשו באותה הססמה במקומות שונים. ניתן לעיין בעצות נוספות <linkExternal>ליצירת ססמאות חזקות</linkExternal>.
pw-change-cancel-button = ביטול
pw-change-save-button = שמירה
pw-change-forgot-password-link = שכחת את הססמה?
pw-change-current-password =
    .label = נא להכניס את הססמה הנוכחית
pw-change-new-password =
    .label = נא להכניס ססמה חדשה
pw-change-confirm-password =
    .label = נא לאמת את הססמה החדשה
pw-change-success-alert-2 = הססמה עודכנה

## Password create page

pw-create-header =
    .title = יצירת ססמה
pw-create-success-alert-2 = הססמה הוגדרה
pw-create-error-2 = הייתה בעיה בהגדרת הססמה שלך, עמך הסליחה

## Delete account page

delete-account-header =
    .title = מחיקת חשבון
delete-account-step-1-2 = שלב 1 מתוך 2
delete-account-step-2-2 = שלב 2 מתוך 2
delete-account-confirm-title-4 = ייתכן שחיברת את { -product-mozilla-account(case: "the") } שלך לאחד או יותר מהמוצרים או השירותים הבאים של { -brand-mozilla } השומרים על הבטיחות והפרודוקטיביות שלך ברשת:
delete-account-product-mozilla-account = { -product-mozilla-account(case: "a") }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = בתהליך סנכרון נתוני { -brand-firefox }
delete-account-product-firefox-addons = תוספות של { -brand-firefox }
delete-account-acknowledge = נא לאשר שבעצם מחיקת החשבון שלך:
delete-account-chk-box-1-v4 =
    .label = כל המנויים בתשלום שיש לך יבוטלו
delete-account-chk-box-2 =
    .label = מידע ותכונות שנשמרו במוצרי { -brand-mozilla } עלולים להיאבד
delete-account-chk-box-3 =
    .label = הפעלת החשבון מחדש עם דוא״ל זה לא תשחזר את המידע השמור שלך
delete-account-chk-box-4 =
    .label = כל ההרחבות וערכות הנושא שפרסמת ב־addons.mozilla.org יימחקו
delete-account-continue-button = המשך
delete-account-delete-button-passwordless = מחיקת חשבון
delete-account-password-input =
    .label = נא להכניס ססמה
delete-account-cancel-button = ביטול
delete-account-delete-button-2 = מחיקה

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = מחיקת נתונים מסונכרנים
delete-sync-data-back-button-title = חזרה להגדרות
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = הנתונים המסונכרנים שלך נמחקו משרתי { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = הנתונים המסונכרנים שלך נמחקו משרתי { -brand-mozilla }. הנתונים יסונכרנו בחזרה בכל מקום שבו החשבון שלך עדיין מחובר.
delete-sync-data-error = לא הצלחנו למחוק את הנתונים המסונכרנים שלך משרתי { -brand-mozilla }. נא לנסות שוב מאוחר יותר.
delete-sync-data-sign-out-error = הנתונים המסונכרנים שלך נמחקו משרתי { -brand-mozilla }. לא הצלחנו להתנתק מחלק מהמכשירים. נא לנסות שוב מאוחר יותר.

## Display name page

display-name-page-title =
    .title = שם תצוגה
display-name-input =
    .label = נא להכניס שם תצוגה
submit-display-name = שמירה
cancel-display-name = ביטול
display-name-update-error-2 = הייתה בעיה בעדכון שם התצוגה שלך
display-name-success-alert-2 = שם התצוגה עודכן

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = בתהליך יצירת מפתח גישה…
page-passkey-add-follow-prompts = יש לפעול לפי ההנחיות במכשיר שלך.
page-passkey-add-cancel = ביטול

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = מפתח הגישה נוצר
page-passkey-add-error-system-v2 = הייתה בעיה ביצירת מפתח הגישה שלך. נא לנסות שוב מאוחר יותר.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = פעילות אחרונה בחשבון
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = להציג יותר
recent-activity-account-create-v2 = החשבון נוצר
recent-activity-account-disable-v2 = החשבון הושבת
recent-activity-account-enable-v2 = החשבון הופעל
recent-activity-account-two-factor-added = אימות דו־שלבי הופעל
recent-activity-account-two-factor-requested = התבקש אימות דו־שלבי
recent-activity-account-two-factor-failure = אימות דו־שלבי נכשל
recent-activity-account-two-factor-success = אימות דו־שלבי הצליח
recent-activity-account-two-factor-removed = אימות דו־שלבי הוסר
recent-activity-account-password-reset-requested = החשבון ביקש איפוס ססמה
recent-activity-account-password-reset-success = איפוס ססמת החשבון הצליחה
recent-activity-account-recovery-key-added = מפתח לשחזור החשבון הופעל
recent-activity-account-recovery-key-verification-failure = אימות המפתח לשחזור החשבון נכשל
recent-activity-account-recovery-key-verification-success = אימות המפתח לשחזור החשבון הצליח
recent-activity-account-recovery-key-removed = מפתח לשחזור החשבון הוסר
recent-activity-account-password-added = נוספה ססמה חדשה
recent-activity-account-password-changed = הססמה שונתה
recent-activity-account-secondary-email-added = נוספה כתובת דוא״ל משנית
recent-activity-account-secondary-email-removed = הוסרה כתובת דוא״ל משנית
recent-activity-account-emails-swapped = הוחלפה כתובת הדוא״ל הראשית במשנית
recent-activity-session-destroy = התנתקת מההפעלה
recent-activity-account-recovery-phone-send-code = נשלח קוד לטלפון השחזור
recent-activity-account-recovery-phone-setup-complete = הגדרת טלפון השחזור הושלמה
recent-activity-account-recovery-phone-signin-complete = התחברות עם טלפון השחזור הושלמה
recent-activity-account-recovery-phone-signin-failed = התחברות עם טלפון השחזור נכשלה
recent-activity-account-recovery-phone-removed = הוסר טלפון לשחזור
recent-activity-account-recovery-codes-replaced = הוחלפו קודים לשחזור
recent-activity-account-recovery-codes-created = נוצרו קודים לשחזור
recent-activity-account-recovery-codes-signin-complete = התחברות עם קודים לשחזור הושלמה
recent-activity-password-reset-otp-sent = קוד אימות לאיפוס הססמה נשלח
recent-activity-password-reset-otp-verified = קוד האימות לאיפוס הססמה אומת
recent-activity-must-reset-password = נדרש איפוס ססמה
recent-activity-account-recovery-phone-replace-complete = הוחלף הטלפון לשחזור
recent-activity-account-recovery-phone-replace-failure = החלפת הטלפון לשחזור נכשלה
recent-activity-account-two-factor-replace-success = הוחלף האימות הדו־שלבי
recent-activity-account-two-factor-replace-failure = החלפת האימות הדו־שלבי נכשלה
recent-activity-account-recovery-phone-setup-failed = הגדרת הטלפון לשחזור נכשלה
recent-activity-account-recovery-phone-reset-password-complete = איפוס הססמה באמצעות טלפון לשחזור הושלם
recent-activity-account-recovery-phone-reset-password-failed = איפוס הססמה באמצעות טלפון לשחזור נכשל
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = התבקש אישור לשינוי חשבון
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = שינוי חשבון אושר
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = אישור שינוי חשבון נכשל
recent-activity-account-passkey-registration-success = מפתח גישה התווסף
recent-activity-account-passkey-registration-failure = רישום מפתח הגישה נכשל
recent-activity-account-passkey-removed = מפתח הגישה הוסר
recent-activity-account-passkey-authentication-success = כניסה עם מפתח גישה הושלמה
recent-activity-account-passkey-authentication-failure = כניסה באמצעות מפתח גישה נכשלה
recent-activity-account-passwordless-login-otp-sent = נשלח קוד כניסה ללא ססמה
recent-activity-account-passwordless-login-otp-failed = קוד כניסה ללא ססמה נכשל
recent-activity-account-passwordless-login-otp-verified = קוד כניסה ללא ססמה אומת
recent-activity-account-passwordless-registration-complete = רישום חשבון ללא סיסמה הושלם
recent-activity-account-recovery-codes-set = הוגדרו קודים לשחזור
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = מפתח גישה הופעל עבור סנכרון
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = הגדרת הסנכרון באמצעות מפתח גישה נכשלה
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = הגישה של מפתח הגישה לסנכרון הוסרה
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = הסרת הגישה של מפתח הגישה לסנכרון נכשלה
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = הגישה של מפתח הגישה לסנכרון הוסרה לאחר איפוס הססמה
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = פעילות אחרת בחשבון

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = מפתח שחזור חשבון
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = חזרה להגדרות

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = הסרת מספר טלפון לשחזור
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = פעולה זו תסיר את <strong>{ $formattedFullPhoneNumber }</strong> כטלפון השחזור שלך.
settings-recovery-phone-remove-button = הסרת מספר טלפון
settings-recovery-phone-remove-cancel = ביטול
settings-recovery-phone-remove-success = הוסר טלפון לשחזור

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = הוספת טלפון לשחזור
page-change-recovery-phone = שינוי טלפון השחזור
page-setup-recovery-phone-back-button-title = חזרה להגדרות
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = שינוי מספר טלפון

## Add secondary email page

add-secondary-email-step-1 = שלב 1 מתוך 2
add-secondary-email-error-2 = הייתה בעיה ביצירת דוא״ל זה
add-secondary-email-page-title =
    .title = כתובת דוא״ל משנית
add-secondary-email-enter-address =
    .label = נא להכניס כתובת דוא״ל
add-secondary-email-cancel-button = ביטול
add-secondary-email-save-button = שמירה
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = לא ניתן להשתמש במסכות דוא״ל כדוא"ל משני

## Verify secondary email page

add-secondary-email-step-2 = שלב 2 מתוך 2
verify-secondary-email-page-title =
    .title = כתובת דוא״ל משנית
verify-secondary-email-verification-code-2 =
    .label = נא להכניס את קוד האימות שלך
verify-secondary-email-cancel-button = ביטול
verify-secondary-email-verify-button-2 = אימות
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = נא להכניס את קוד האימות שנשלח אל <strong>{ $email }</strong> תוך 5 דקות.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = הכתובת { $email } נוספה בהצלחה
verify-secondary-email-resend-code-button = שליחה חוזרת של קוד האימות

##

# Link to delete account on main Settings page
delete-account-link = מחיקת חשבון
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = התחברת בהצלחה. { -product-mozilla-account(case: "the") } שלך והנתונים שלו יישארו פעילים.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
# Links out to the Monitor site
product-promo-monitor-cta = קבלת סריקה בחינם
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = לגלות שכבה נוספת של גלישה אנונימית והגנה.
# Links out to the VPN site
product-promo-vpn-cta = קבלת { -product-mozilla-vpn-short }

## Profile section

profile-heading = פרופיל
profile-picture =
    .header = תמונה
profile-display-name =
    .header = שם תצוגה
profile-primary-email =
    .header = כתובת דוא״ל ראשית

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = שלב { $currentStep } מתוך { $numberOfSteps }.

## Security section of Setting

security-heading = אבטחה
security-password =
    .header = ססמה
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = נוצר ב־{ $date }
security-not-set = לא מוגדר
security-action-create = יצירה
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = הצגת פעילות אחרונה בחשבון
signout-sync-header = פג תוקף ההפעלה
signout-sync-session-expired = משהו השתמש, עמך הסליחה. נא להתנתק מתפריט הדפדפן ולנסות שוב.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = פג תוקף ההפעלה

## SubRow component

# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = אין קודים זמינים
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] נותר קוד אחד
       *[other] נותרו { $numCodesAvailable } קודים
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = יצירת קודים חדשים
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = הוספה
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = זוהי שיטת השחזור הבטוחה ביותר אם אין באפשרותך להשתמש במכשיר הנייד או ביישומון המאמת שלך.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = טלפון לשחזור
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = לא נוסף מספר טלפון
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = שינוי
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = הוספה
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = הסרה
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = הסרת טלפון לשחזור
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = זוהי שיטת השחזור הקלה ביותר אם אין באפשרותך להשתמש ביישומון המאמת שלך.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = מידע נוסף על סיכון בהחלפת סים
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = תאריך יצירה: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = בשימוש אחרון: { $lastUsedDate }
passkey-sub-row-delete-title = מחיקת מפתח גישה
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = מחיקת { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = הסרה
passkey-delete-modal-heading = למחוק את מפתח הגישה שלך?
passkey-delete-modal-content-v3 = מפתח גישה זה יימחק מהחשבון שלך. יהיה עליך להתחבר באמצעות ססמה, מפתח גישה נוסף או חשבון מקושר.
passkey-delete-modal-cancel-button = ביטול
passkey-delete-modal-confirm-button = מחיקת מפתח גישה
passkey-delete-success = מפתח הגישה נמחק
passkey-delete-error = הייתה בעיה במחיקת מפתח הגישה שלך. נא לנסות שוב בעוד מספר דקות.
passkey-sub-row-rename-title = שינוי שם מפתח גישה
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = שינוי השם של { $nickname }
passkey-rename-modal-heading = שינוי שם מפתח גישה
passkey-rename-modal-description = נא להכניס שם חדש עבור מפתח גישה זה.
passkey-rename-input-label = שם מפתח גישה
passkey-rename-save-button = שמירה
passkey-rename-cancel-button = ביטול
passkey-rename-error-empty = נא להכניס שם עבור מפתח גישה זה
passkey-rename-error-too-long = השם חייב להכיל פחות מ־256 תווים.
passkey-rename-error-invalid = מותר להשתמש רק באותיות, מספרים, סימני פיסוק וסמלים.
passkey-rename-error-duplicate = מפתח גישה עם שם זה כבר קיים.
passkey-rename-success = שונה השם של מפתח גישה
passkey-rename-error = הייתה בעיה בשינוי השם של מפתח הגישה שלך. נא לנסות שוב בעוד מספר דקות.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = כיבוי
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = הפעלה
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = מתבצעת שליחה…
switch-is-on = פעיל
switch-is-off = כבוי

## Sub-section row Defaults

row-defaults-action-add = הוספה
row-defaults-action-change = שינוי
row-defaults-action-disable = השבתה
row-defaults-status = ללא

## UnitRowPasskey

passkey-row-header = מפתחות גישה
passkey-row-enabled = מופעל
passkey-row-not-set = לא מוגדר
passkey-row-action-create = יצירה
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = יצירת מפתח גישה
passkey-row-description = ניתן להפוך את ההתחברות לקלה ובטוחה יותר על־ידי שימוש בטלפון שלך או במכשיר נתמך אחר כדי להיכנס לחשבון שלך.
# External link to a support article about passkeys.
passkey-row-info-link-2 = מידע נוסף
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] השתמשת בכל { $count } מפתחות הגישה. יש למחוק מפתח גישה כדי ליצור אחד חדש.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = הגעת למספר המירבי של מפתחות הגישה.

## Account recovery key sub-section on main Settings page

rk-header-1 = מפתח שחזור חשבון
rk-enabled = מופעל
rk-not-set = לא מוגדר
rk-action-create = יצירה
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = שינוי
rk-action-remove = הסרה
rk-key-removed-2 = מפתח לשחזור החשבון הוסר
rk-cannot-remove-key = לא ניתן היה להסיר את מפתח שחזור החשבון שלך.
rk-refresh-key-1 = ריענון מפתח שחזור חשבון
rk-content-explain = שחזור המידע שלך כאשר הססמה שלך נשכחה.
rk-cannot-verify-session-4 = הייתה בעיה באימות ההפעלה שלך, עמך הסליחה
rk-remove-modal-heading-1 = להסיר את מפתח שחזור החשבון?
rk-remove-modal-content-1 = במקרה שהססמה שלך תאופס, לא תהיה לך אפשרות להשתמש במפתח שחזור החשבון שלך כדי לגשת לנתונים שלך. לא ניתן לבטל פעולה זו.
rk-remove-error-2 = לא ניתן היה להסיר את מפתח שחזור החשבון שלך
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = מחיקת מפתח שחזור חשבון

## Secondary email sub-section on main Settings page

se-heading = כתובת דוא״ל משנית
    .header = כתובת דוא״ל משנית
se-cannot-refresh-email = אירעה שגיאה בריענון דוא״ל זה, עמך הסליחה.
se-cannot-resend-code-3 = הייתה בעיה בשליחת קוד האימות מחדש, עמך הסליחה
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = ‏{ $email } היא כעת כתובת הדוא״ל הראשית שלך
se-set-primary-error-2 = הייתה בעיה בשינוי כתובת הדוא״ל הראשית שלך, עמך הסליחה
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = הכתובת { $email } נמחקה בהצלחה
se-delete-email-error-2 = הייתה בעיה במחיקת דוא״ל זה, עמך הסליחה
se-verify-session-3 = יהיה עליך לאמת את ההפעלה הנוכחית שלך כדי לבצע פעולה זו
se-verify-session-error-3 = הייתה בעיה באימות ההפעלה שלך, עמך הסליחה
# Button to remove the secondary email
se-remove-email =
    .title = הסרת דוא״ל
# Button to refresh secondary email status
se-refresh-email =
    .title = ריענון דוא״ל
se-unverified-2 = לא מאומת
se-resend-code-2 = נדרש אימות. ניתן <button>לשלוח מחדש את קוד האימות</button> אם הוא לא נמצא בתיבת הדואר הנכנס או בתיקיית הספאם שלך.
# Button to make secondary email the primary
se-make-primary = הפיכה לכתובת הראשית
se-default-content = קבלת גישה לחשבון שלך אם אין באפשרותך להתחבר לדוא״ל הראשי שלך.
se-content-note-1 = הערה: דוא"ל משני לא ישחזר את המידע שלך — יש צורך <a>במפתח שחזור חשבון</a> לשם כך.
# Default value for the secondary email
se-secondary-email-none = ללא

## Two Step Auth sub-section on Settings main page

tfa-row-header = אימות דו־שלבי
tfa-row-enabled = מופעל
tfa-row-disabled-status = מושבת
tfa-row-action-add = הוספה
tfa-row-action-disable = השבתה
tfa-row-action-change = שינוי
tfa-row-button-refresh =
    .title = ריענון אימות דו־שלבי
tfa-row-cannot-refresh = אירעה שגיאה בריענון אימות דו־שלבי, עמך הסליחה.
tfa-row-enabled-description = החשבון שלך מוגן על־ידי אימות דו־שלבי. יהיה עליך להכניס קוד גישה חד פעמי מהיישומון המאמת שלך בעת הכניסה ל{ -product-mozilla-account(case: "the") } שלך.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = כיצד זה מגן על החשבון שלך
tfa-row-disabled-description-v2 = כדאי לאבטח את החשבון שלך על־ידי שימוש ביישומון מאמת (גורם צד שלישי) כשלב שני להתחברות.
tfa-row-cannot-verify-session-4 = הייתה בעיה באימות ההפעלה שלך, עמך הסליחה
tfa-row-disable-modal-heading = להשבית אימות דו־שלבי?
tfa-row-disable-modal-confirm = השבתה
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = אימות דו־שלבי הושבת
tfa-row-cannot-disable-2 = לא ניתן היה להשבית את האימות הדו־שלבי
tfa-row-verify-session-info = עליך לאמת את ההפעלה הנוכחית שלך כדי להגדיר אימות דו־שלבי

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = המשך התהליך מהווה הסכמה ל:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = ‏{ $serviceName }: <termsLink>תנאי השירות</termsLink> ו<privacyLink>הצהרת הפרטיות</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts }: <mozillaAccountsTos>תנאי השירות</mozillaAccountsTos> ו<mozillaAccountsPrivacy>הצהרת הפרטיות</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = המשך התהליך מהווה הסכמה ל<mozillaAccountsTos>תנאי השירות</mozillaAccountsTos> ו<mozillaAccountsPrivacy>הצהרת הפרטיות</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = או
continue-with-google-button = המשך באמצעות { -brand-google }
continue-with-apple-button = המשך באמצעות { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = חשבון לא ידוע
auth-error-103 = ססמה שגויה
auth-error-105-2 = קוד אימות שגוי
auth-error-110 = אסימון לא חוקי
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = ניסית  יותר מידי פעמים. נא לנסות שוב מאוחר יותר.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = ניסית להתחבר יותר מידי פעמים. נא לנסות שוב { $retryAfter }.
auth-error-125 = הבקשה נחסמה מסיבות אבטחה
auth-error-129-2 = הכנסת מספר טלפון לא חוקי. נא לבדוק אותו ולנסות שוב.
auth-error-138-2 = הפעלה בלתי מאומתת
auth-error-139 = כתובת הדוא״ל המשנית חייבת להיות שונה מכתובת הדוא״ל של החשבון שלך
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = כתובת דוא״ל זו שמורה על־ידי חשבון אחר. נא לנסות שוב מאוחר יותר או להשתמש בכתובת דוא״ל אחרת.
auth-error-155 = אסימון TOTP לא נמצא
auth-error-159 = מפתח שחזור חשבון שגוי
auth-error-183-2 = קוד אימות לא חוקי או שפג תוקפו
auth-error-202 = התכונה אינה מופעלת
auth-error-203 = המערכת אינה זמינה, נא לנסות שוב במועד מאוחר יותר
auth-error-206 = לא ניתן ליצור ססמה, הססמה כבר הוגדרה
auth-error-214 = מספר טלפון לשחזור כבר קיים
auth-error-215 = מספר טלפון לשחזור לא קיים
auth-error-216 = הושגה מכסת הודעות הטקסט
auth-error-219 = מספר טלפון זה נרשם עם יותר מדי חשבונות. נא לנסות מספר אחר.
auth-error-224 = מפתח הגישה לא נמצא
auth-error-225 = מפתח הגישה כבר רשום
auth-error-226 = הגעת למכסת מפתחות הגישה
auth-error-227 = אימות מפתח הגישה נכשל
auth-error-228 = רישום מפתח הגישה נכשל
auth-error-233 = כדי ליצור מפתח גישה, יש להגדיר נעילת מסך, קוד סודי, טביעת אצבע או זיהוי פנים במכשיר או במפתח האבטחה שלך, ולאחר מכן לנסות שוב.
auth-error-238 = אתגר מפתח הגישה נכשל
auth-error-239 = לא הצלחנו למחוק את החשבון שלך, עמך הסליחה. נא לנסות שוב, או ליצור קשר עם התמיכה אם הבעיה נמשכת.
auth-error-240 = חשבון זה הושבת
auth-error-999 = שגיאה בלתי צפויה
auth-error-1001 = ניסיון ההתחברות בוטל
auth-error-1002 = פג תוקף ההפעלה. יש להתחבר כדי להמשיך.
auth-error-1003 = אחסון מקומי או עוגיות עדיין מושבתים
auth-error-1008 = הססמה החדשה שלך חייבת להיות שונה
auth-error-1010 = נדרשת ססמה חוקית
auth-error-1011 = נדרשת כתובת דוא״ל חוקית
auth-error-1018 = הודעת האימות שלך לא הגיעה ליעדה. האם כתובת הדוא״ל הוקלדה בצורה שגויה?
auth-error-1020 = האם כתובת הדוא״ל הוקלדה בצורה שגויה? firefox.com אינו שירות דוא״ל חוקי
auth-error-1031 = עליך להכניס את גילך כדי להשלים את ההרשמה
auth-error-1032 = עליך להקליד גיל תקני כדי להירשם
auth-error-1054 = קוד אימות דו־שלבי לא תקין
auth-error-1062 = הפניה לא חוקית
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = האם כתובת הדוא״ל הוקלדה בצורה שגויה? { $domain } אינו שירות דוא״ל חוקי
auth-error-1066 = לא ניתן להשתמש במסכות דוא״ל ליצירת חשבון.
auth-error-1067 = טעות בהקלדת כתובת הדוא״ל?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = מספר המסתיים ב־{ $lastFourPhoneNumber }
oauth-error-1000 = משהו השתבש. נא לסגור לשונית זו ולנסות שוב.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = הגדרת מפתח הגישה נכשלה או שאינה זמינה. נא לנסות שוב או לבחור בשיטה אחרת.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = הגדרת מפתחות גישה אינה זמינה במכשיר זה. ייתכן שהמכשיר כבר נרשם או שתהליך ההגדרה בוטל.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = הגדרת מפתח הגישה בוטלה. נא לנסות שוב.
passkey-registration-canceled-v2 = זמן ההמתנה להגדרת מפתח הגישה פג או שהתהליך בוטל.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = מידע נוסף
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = הדפדפן או המכשיר שלך אינם תומכים במפתחות גישה (passkeys).
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = מידע נוסף
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = לא ניתן היה להשלים את הגדרת מפתח הגישה. נא לנסות שיטה או מכשיר אחרים.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = מידע נוסף
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = לא ניתן להגדיר מפתחות גישה בדף זה. יש להשתמש באתר המאובטח ולנסות שוב.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = מפתח גישה זה כבר רשום. יש להשתמש בו כדי להיכנס, או להוסיף מפתח גישה אחר.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = לא הצלחנו לגשת ליישומון המאמת. נא לנסות שוב או לבחור בשיטה אחרת.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = הגדרת מפתח הגישה אינה זמינה עם מכשיר זה. נא לנסות שיטה או מכשיר אחרים.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = הגדרת מפתח הגישה נכשלה. נא לנסות שוב או לבחור בשיטה אחרת.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = לא ניתן היה להיכנס עם מפתח גישה
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = נא לנסות שוב או להשתמש באפשרות כניסה אחרת.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = כיצד להשתמש במפתחות גישה
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = הכניסה באמצעות מפתח הגישה נכשלה או שאינה זמינה. נא לנסות שוב או לבחור בשיטה אחרת.
# User already registered a device
passkey-authentication-error-not-allowed-existing = הגדרת מפתח הגישה אינה זמינה עם מכשיר זה. נא לנסות שוב או לבחור בשיטה אחרת.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = תם הזמן שהוקצב לבקשת מפתח הגישה. נא לנסות שוב.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = תם הזמן שהוקצב לכניסה עם מפתח גישה. נא לנסות שוב.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = הדפדפן או המכשיר שלך אינם תומכים במפתחות גישה (passkeys).
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = לא ניתן להשתמש במפתחות גישה בדף זה. יש לוודא שהינך באתר המאובטח הנכון ולנסות שוב.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = משהו השתבש עם מפתח הגישה שלך. נא לנסות שוב או להשתמש בשיטת כניסה אחרת.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = לא הצלחנו לגשת ליישומון המאמת. נא לנסות שוב או להשתמש בשיטת כניסה אחרת.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = משהו השתבש. נא לנסות שוב או לבחור בשיטת כניסה אחרת.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = מפתח הגישה לא מזוהה. נא להשתמש בשיטת כניסה אחרת.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = התחברת ל־{ -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = כתובת הדוא״ל אומתה
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = ההתחברות אומתה
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = יש להיכנס ל־{ -brand-firefox } זה כדי להשלים את ההתקנה
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = כניסה
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = עוד לא הוספת את כל המכשירים שלך? יש להיכנס ל־{ -brand-firefox } במכשיר נוסף כדי להשלים את ההתקנה
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = יש להיכנס ל־{ -brand-firefox } במכשיר נוסף כדי להשלים את ההתקנה
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = רוצה לקבל את הלשוניות, הסימניות והססמאות שלך במכשיר נוסף?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = חיבור מכשיר נוסף
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = לא כעת
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = יש להיכנס ל־{ -brand-firefox } עבור Android כדי להשלים את ההתקנה
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = יש להיכנס ל־{ -brand-firefox } עבור iOS כדי להשלים את ההתקנה
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = חיבור מכשיר נוסף

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = אחסון מקומי ועוגיות נדרשים
cookies-disabled-enable-prompt-2 = נא להפעיל עוגיות ואחסון מקומי בדפדפן שלך על מנת לגשת ל{ -product-mozilla-account(case: "the") } שלך. הפעלתם תאפשר, לדוגמה, לזכור אותך בין הפעלות שונות.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = לנסות שוב
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = מידע נוסף
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = עוגיות ואחסון מקומי נדרשים

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = כניסה או יצירת חשבון
index-header = נא להכניס את כתובת הדוא״ל שלך
index-sync-header = המשך אל { -product-mozilla-account(case: "the") } שלך
index-sync-subheader = סנכרון הססמאות, הלשוניות פתוחות והסימניות שלך בכל מקום בו יש לך את { -brand-firefox }.
index-relay-header = יצירת מסכת דוא״ל
index-relay-subheader = נא לספק את כתובת הדוא״ל שאליה ברצונך להעביר הודעות דוא״ל מהדוא״ל המסוכה שלך.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = המשך אל { $serviceName }
index-subheader-default = המשך אל הגדרות החשבון
index-cta = הרשמה או התחברות
index-account-info = { -product-mozilla-account(case: "a") } גם פותח גישה למוצרים נוספים המגנים על הפרטיות, מבית { -brand-mozilla }.
index-email-input =
    .label = נא להכניס את כתובת הדוא״ל שלך
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = החשבון נמחק בהצלחה
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = הנתונים המסונכרנים שלך נמחקו משרתי { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = הנתונים המסונכרנים שלך נמחקו משרתי { -brand-mozilla }. הנתונים יסונכרנו בחזרה בכל מקום שבו החשבון שלך עדיין מחובר.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = הודעת האימות שלך לא הגיעה ליעדה. האם כתובת הדוא״ל הוקלדה בצורה שגויה?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = לדלג על הססמה בפעם הבאה?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = אתה מחובר, והסנכרון פעיל
inline-passwordless-sync-setup-heading = לדלג על הססמה בפעם הבאה?
inline-passwordless-sync-setup-description = ניתן להשתמש במפתח גישה זה כדי להתחבר מהר יותר.
inline-passwordless-sync-setup-enable-button = הפעלת מפתח גישה
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = בתהליך הפעלה…
inline-passwordless-sync-setup-not-now-button = לא כעת
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = מפתח גישה זה מופעל לכניסה לסנכרון
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = אישור מפתח הגישה לא הסתיים
inline-passwordless-sync-setup-error-cancelled-description = ניתן לאמת באמצעות מפתח הגישה שלך כדי לדלג על הססמה בפעם הבאה.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = לא הצלחנו להפעיל את מפתח הגישה הזה עבור כניסה לסנכרון. יהיה לך צורך בססמה שלך בפעם הבאה.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = אופס! לא הצלחנו ליצור מפתח לשחזור החשבון שלך. נא לנסות שוב מאוחר יותר.
inline-recovery-key-setup-recovery-created = נוצר מפתח לשחזור החשבון
inline-recovery-key-setup-download-header = אבטחת החשבון שלך
inline-recovery-key-setup-download-subheader = להוריד ולאחסן אותו כעת
inline-recovery-key-setup-download-info = יש לשמור את המפתח הזה במקום שקל לזכור — לא תהיה לך אפשרות לחזור לדף זה מאוחר יותר.
inline-recovery-key-setup-hint-header = המלצת אבטחה
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = יצירת מפתח שחזור חשבון
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = הורדת מפתח שחזור החשבון שלך
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = הוספת רמז למפתח השחזור
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = בחירת אמצעי לשחזור
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = שמירת קודי הגיבוי שלך
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = אימות קוד גיבוי
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = הוספת טלפון לשחזור
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = אימות מספר השחזור שלך
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = אימות דו־שלבי מופעל

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = ביטול ההגדרה
inline-totp-setup-continue-button = המשך
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = ניתן להוסיף שכבת אבטחה לחשבון שלך על־ידי דרישת קודים של אימות מאחד <authenticationAppsLink>מיישומוני האימות האלו</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = נא להפעיל אימות דו־שלבי <span>כדי להמשיך להגדרות החשבון</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = נא להפעיל אימות דו־שלבי <span>כדי להמשיך אל { $serviceName }</span>
inline-totp-setup-ready-button = מוכן
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = נא לסרוק קוד אימות <span>כדי להמשיך אל { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = נא להכניס את הקוד באופן ידני <span>כדי להמשיך אל { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = נא לסרוק קוד אימות <span>כדי להמשיך להגדרות החשבון</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = נא לסרוק את הקוד באופן ידני <span>כדי להמשיך להגדרות החשבון</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = יש להקליד את המפתח הסודי הזה ביישומון האימות שלך. <toggleToQRButton>לסרוק במקום זאת קוד QR?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = יש לסרוק את קוד ה־QR ביישומון האימות שלך ולאחר מכן להכניס את קוד האימות שהוא מספק. <toggleToManualModeButton>אין באפשרותך לסרוק את הקוד?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = לאחר סיום התהליך, היישומון יתחיל לייצר עבורך קודי אימות שיהיו באפשרותך להזין.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = קוד אימות
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = נדרש קוד אימות
tfa-qr-code-alt = ניתן להשתמש בקוד { $code } כדי להגדיר אימות דו־שלבי ביישומים נתמכים.
inline-totp-setup-page-title = אימות דו־שלבי
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = הגדרת אימות דו־שלבי
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = חיבור ליישומון המאמת שלך

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = הדף לא נמצא
page-not-found-description = העמוד המבוקש לא נמצא. קיבלנו את המידע הדרוש ונתקן את הקישורים שייתכן שנשברו.
page-not-found-home-button = בית
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = הדף לא נמצא

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = האם זה עתה התחברת ל־{ -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = כן, לאשר את המכשיר
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = אם לא ביצעת פעולה זו, <a>יש לשנות את הססמה שלך</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = אישור כניסה ל־{ -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = המכשיר מחובר
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = כעת בסנכרון עם { $deviceFamily } ב־{ $deviceOS }
pair-auth-complete-sync-benefits-text = כעת באפשרותך לגשת ללשוניות הפתוחות, הססמאות והסימניות שלך בכל המכשירים שלך.
pair-auth-complete-see-tabs-button = הצגת לשוניות ממכשירים מסונכרנים
pair-auth-complete-manage-devices-link = ניהול מכשירים

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = ניתן לשלוח כמה לשוניות
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = ‏{ $deviceFamily } עבור { $deviceOS } מחובר.
pair-auth-complete-send-tab-benefits = באפשרותך לשלוח לשוניות פתוחות, ססמאות וסימניות בין מכשירים, באופן מיידי.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = המכשיר מחובר
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = מוכן לשלוח לשוניות

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = נא להכניס קוד אימות <span>כדי להמשיך להגדרות החשבון</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = נא להכניס קוד אימות <span>כדי להמשיך אל { $serviceName }</span>
auth-totp-instruction = נא לפתוח את יישומון האימות שלך ולהקליד את קוד האימות שמופיע בו.
auth-totp-input-label = נא להכניס קוד בן 6 ספרות
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = אישור
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = נדרש קוד אימות
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = צימוד עם אימות דו־שלבי

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = נדרש אישור <span>מהמכשיר האחר שלך</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = אישור במכשיר השני שלך

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = צימוד המכשיר נכשל
pair-failure-message-v2 = לא ניתן היה להשלים את ההגדרה. נא להתחבר עם הדוא״ל שלך.
pair-failure-try-again-link = ניסיון חוזר
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = צימוד המכשיר נכשל

## Pair index page

pair-sync-header = סנכרון { -brand-firefox } עם הטלפון או מחשב הלוח שלך
pair-cad-header-v2 = חיבור מכשיר נוסף
pair-already-have-firefox-paragraph = ‏{ -brand-firefox } כבר מותקן בטלפון או במחשב הלוח שלך?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = סנכרון המכשיר שלך
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = או הורדה
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = ניתן לסרוק כדי להוריד את { -brand-firefox } לנייד, או לשלוח לעצמך <linkExternal>קישור להורדה</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = לא כעת
pair-take-your-data-message = לקחת את הלשוניות, הסימניות והססמאות שלך לכל מקום בו יש לך את { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = תחילת עבודה
# This is the aria label on the QR code image
pair-qr-code-aria-label = קוד QR

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = סנכרון חווית המשתמש שלך ב־{ -brand-firefox }
# Description shown on the choice screen
pair-choice-description = צפייה בססמאות השמורות, הלשוניות, היסטוריית הגלישה שלך ועוד - בכל המכשירים שלך.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = יש להוריד או לפתוח את { -brand-firefox } במכשיר שאליו ברצונך לשלוח לשוניות
# Legend for the radio button fieldset
pair-choice-legend = נא לבחור באפשרות כדי להמשיך:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = כבר יש לי { -brand-firefox } בנייד
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = ניתן להתחיל בסנכרון עכשיו אם כבר יש לך { -brand-firefox } במכשיר הנייד שלך.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = אין לי { -brand-firefox } בנייד
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = יש להוריד את { -brand-firefox } למכשיר הנייד שלך, ואז להתחיל לסנכרן.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = המשך
# Success banner shown after signing in
pair-signed-in-successfully = התחברת בהצלחה!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = החשבון נוצר. כעת הינך במצב סנכרון.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = הססמה נוצרה. כעת הינך במצב סנכרון.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = הורדת { -brand-firefox } לנייד
# Description for the download screen
pair-download-description = כדי לסנכרן את { -brand-firefox } בטלפון או במחשב הלוח שלך, תחילה יהיה עליך להוריד את { -brand-firefox } לנייד באופן הבא:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>שלב { $stepNumber }</b>: יש להוריד את { -brand-firefox } על־ידי סריקת קוד QR זה עם המצלמה במכשיר הנייד שלך:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>שלב { $stepNumber }</b>: יש לבחור באפשרות ״המשך לסנכרון״ כדי לסנכרן את חוויית המשתמש שלך ב־{ -brand-firefox } למכשיר הנייד שלך.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = המשך לסנכרון
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = חיבור מכשיר נוסף
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = שליחת לשוניות למכשיר אחר
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = הורדת { -brand-firefox } לנייד

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = המכשיר מחובר
pair-success-message-2 = הצימוד בוצע בהצלחה.
pair-success-tab-close-message = לשונית זו תיסגר באופן אוטומטי על־ידי { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = המכשיר מחובר

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = אישור צימוד<span>עבור { $email }</span>
pair-supp-allow-confirm-button = אישור צימוד
pair-supp-allow-cancel-link = ביטול
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = אישור צימוד

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = נדרש אישור <span>מהמכשיר האחר שלך</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = אישור במכשיר השני שלך

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = ביצוע צימוד באמצעות יישומון
pair-unsupported-message = האם השתמשת במצלמת המערכת? יש לבצע צימוד מתוך היישומון של { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = אופס! נראה שאינכם משתמשים ב־{ -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = יש לעבור ל־{ -brand-firefox } ולפתוח את דף זה כדי לחבר מכשיר נוסף.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = אופס! נראה שאינכם משתמשים ב־{ -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = חיבור המכשיר הנייד שלך עם חשבון ה־{ -product-mozilla-account } שלך
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = יש לפתוח את { -brand-firefox } במחשב שלך, לבקר ב־<b>firefox.com/pair</b>, ולעקוב אחרי ההנחיות שמופיעות על המסך כדי לחבר את המכשיר הנייד.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = מידע נוסף
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = אופס! משהו השתבש.
pair-unsupported-desktop-firefox-fallback-message-v2 = נא לסגור לשונית זו ולנסות שוב.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = נדרש { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = ביצוע צימוד באמצעות יישומון
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = חיבור המכשיר הנייד שלך
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = משהו השתבש

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = לאשר את הכניסה?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = כן, לאשר את הכניסה
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = פעולה זו לא בוצעה על ידך? <changePassword>יש לשנות את הססמה שלך</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = אישור כניסה

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = המשך במכשיר הנייד שלך
pair2-authority-continue-on-mobile-description = יש לבצע את השלבים בטלפון או במחשב הלוח שלך.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = ביטול
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = המשך במכשיר הנייד שלך

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = יש לפתוח את { -brand-firefox } כדי לסנכרן
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = כדי להגדיר סנכרון בין מכשירים, יש לפתוח את { -brand-firefox } במכשיר זה ולבקר באתר <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = הורדת { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = יש לפתוח את { -brand-firefox } כדי לסנכרן

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = יש לסרוק כדי לחבר את המכשיר הנייד שלך
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = יש לסרוק את קוד ה־QR באמצעות הטלפון או מחשב הלוח שלך כדי לסנכרן את הסימניות, הלשוניות שלך ועוד ב־{ -brand-firefox }.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = קוד QR לחיבור המכשיר הנייד שלך
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = דרכים נוספות להיכנס
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = דילוג לבינתיים
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = יש לסרוק כדי לחבר את המכשיר הנייד שלך

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = המכשיר שלך מחובר
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = הסנכרון בתהליך. ייתכן שייקח זמן מה עד שהנתונים המסונכרנים שלך יופיעו. לבינתיים אפשר להרגיש חופשי להמשיך לגלוש.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = ניהול הגדרות סנכרון
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = המכשיר מחובר

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = עדיין רוצה לחבר מכשיר?
pair2-authority-timeout-and-cancel-timeout-description = נראה שזמן הפעולה פג. יש לנסות שוב אם עדיין ברצונך לחבר את המכשיר הנייד שלך ולסנכרן את נתוני ה־{ -brand-firefox } שלך.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = בוטל
pair2-authority-timeout-and-cancel-canceled-description = אם תשנה את דעתך או שתרצה לחבר מכשיר אחר, ניתן לנסות שוב.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = ניסיון חוזר
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = הגדרות סנכרון
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = תם הזמן המוקצב לחיבור
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = הצימוד נכשל

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = שלב אחרון לסנכרון
pair2-supplicant-approve-sign-in-instruction = אישור הכניסה במחשב שלך.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = ביטול
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = שלב אחרון לסנכרון

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = לחבר את המכשיר הזה לחשבון שלך?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = חיבור
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = ביטול
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = חיבור מכשיר זה

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = יש לפתוח את { -brand-firefox } במכשיר זה
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = יש להוריד את { -brand-firefox } כדי לסנכרן סימניות, היסטוריה ועוד בין מכשירים.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = המשך ב־{ -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = בתהליך פתיחת { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = הורדת { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = כבר יש לי את { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = מידע נוסף
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = יש לפתוח את { -brand-firefox } במכשיר זה

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = סיום הצימוד ביישומון

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = כדי לחבר מכשיר
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = במחשב שלך, יש לפתוח את { -brand-firefox } ולבקר ב־<b>firefox.com/pair</b>, ולעקוב אחרי ההנחיות שמופיעות על המסך כדי לחבר את המכשיר הנייד הזה.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = מידע נוסף
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = מוכן לסריקה

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = המכשיר שלך מחובר
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = הסנכרון בתהליך. ייתכן שייקח זמן מה עד שהנתונים המסונכרנים שלך יופיעו. לבינתיים אפשר להרגיש חופשי להמשיך לגלוש.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = המכשיר מחובר

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = נראה שזמן הפעולה פג
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = כדי לחבר את המכשיר הנייד שלך ולסנכרן את נתוני ה־{ -brand-firefox } שלך, יש לבקר באתר <b>firefox.com/pair</b> במחשב שלך.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = בוטל
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = כדי לחבר מכשיר בכל עת, יש לבקר באתר <b>firefox.com/pair</b> במחשב שלך.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = מכשיר זה כבר מחובר לחשבון
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = כדי להתחבר לחשבון שלך במחשב, יש להתנתק מ־{ -brand-firefox } במכשיר זה, ולאחר מכן לבקר באתר <b>firefox.com/pair</b> במחשב שלך כדי להשלים את ההתחברות.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = תם הזמן המוקצב לחיבור
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = הצימוד נכשל
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = המכשיר כבר מחובר

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = ‏{ $serviceName } מבקש גישה ל:
permissions-label-email = כתובת דוא״ל
permissions-label-display-name = שם תצוגה
permissions-label-avatar = תמונת חשבון
permissions-continue-button = המשך
permissions-cancel-button = ביטול
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = סקירת הרשאות

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = נא לשנות את הססמה שלך
force-password-change-info = איתרנו התנהגות חשודה ב{ -product-mozilla-account(case: "the") } שלך. כדי להגן על החשבון שלך, נא ליצור ססמה חדשה. יהיה עליך להשתמש בסיסמה זו כדי להיכנס שוב לכל שירותי { -product-mozilla-account(case: "the") } שלך.
force-password-change-data-info = ההיסטוריה, הססמאות, הכניסות ושאר הנתונים האישיים שלך לא יאבדו.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = שינוי הססמה שלך

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account(case: "the") } אומת
service-welcome-signin-success-banner = התחברת בהצלחה!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = השלב הבא: הפעלת ה־VPN
service-welcome-vpn-description = עוד צעד אחד בלבד לשיפור פרטיות הדפדפן שלך. יש לעבור לחלונית הפתוחה ולהפעיל אותו.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = הפעלת VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = יצירת ססמה לסנכרון
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = ססמה זו מצפינה את הנתונים שלך. היא צריכה להיות שונה מססמת החשבון שלך ב־{ -brand-google } או ב־{ -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = ססמה זו מצפינה את הנתונים המסונכרנים שלך ומאבטחת אותם.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = יצירת ססמה לסנכרון

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = נא להכניס את המפתח לשחזור החשבון שלך
account-recovery-confirm-key-instruction = מפתח זה משחזר את נתוני הגלישה המוצפנים שלך, כגון ססמאות וסימניות, משרתי { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = נא להכניס את המפתח לשחזור החשבון שלך בן 32 תווים
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = רמז האחסון שלך הוא:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = המשך
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = לא הצלחת למצוא את מפתח שחזור החשבון שלך?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = איפוס ססמה עם מפתח שחזור

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = יצירת ססמה חדשה
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = הססמה הוגדרה
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = הייתה בעיה בהגדרת הססמה שלך, עמך הסליחה
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = שימוש במפתח לשחזור החשבון
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = הססמה שלך אופסה.
reset-password-complete-banner-message = מומלץ ליצור מפתח שחזור חשבון חדש מהגדרות { -product-mozilla-account(case: "the") } שלך כדי למנוע בעיות התחברות עתידיות.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = יצירת ססמה חדשה
confirm-backup-code-reset-password-input-label = נא להזין קוד בן 10 תווים
confirm-backup-code-reset-password-confirm-button = אישור
confirm-backup-code-reset-password-instruction = נא להכניס את אחד מהקודים החד־פעמיים ששמרת כשהגדרת את האימות הדו־שלבי.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = ננעלת מחוץ לחשבון?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = איפוס סיסמה באמצעות קוד גיבוי

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = נא לבדוק את הדוא״ל שלך
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = שלחנו קוד אימות אל <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = נא להכניס קוד בן 8 ספרות תוך 10 דקות
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = המשך
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = שליחת הקוד מחדש
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = שימוש בחשבון אחר
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = יש לבדוק את הדוא״ל שלך כדי לאפס את הססמה שלך

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = איפוס הססמה שלך
confirm-totp-reset-password-subheader-v2 = נא להכניס קוד אימות דו־שלבי
confirm-totp-reset-password-instruction-v2 = נא לפתוח את <strong>היישומון המאמת</strong> שלך כדי לאפס את הססמה שלך.
confirm-totp-reset-password-trouble-code = מתקשה בהזנת הקוד?
confirm-totp-reset-password-confirm-button = אישור
confirm-totp-reset-password-input-label-v2 = נא להזין קוד בן 6 ספרות
confirm-totp-reset-password-use-different-account = שימוש בחשבון אחר
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = איפוס ססמה באמצעות אימות דו־שלבי

## ResetPassword start page

password-reset-flow-heading = איפוס הססמה שלך
password-reset-forgot-heading = שכחת את הססמה שלך?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>ניתן לנסות להיכנס במקום זאת באמצעות { -brand-google }, ‏{ -brand-apple } או מפתח גישה.</signInLink> אפשר גם להכניס את כתובת הדוא״ל שלך ונשלח לך קוד לאיפוס הססמה שלך.
password-reset-email-input =
    .label = נא להכניס את כתובת הדוא״ל שלך
password-reset-submit-button-2 = המשך
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = איפוס הססמה שלך עשוי להשפיע על האפשרות לשחזר נתוני דפדפן מסונכרנים. <learnMoreLink>מידע נוסף</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = איפוס הססמה שלך

## ResetPasswordConfirmed

reset-password-complete-header = הססמה שלך אופסה
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = המשך אל { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = איפוס הססמה הושלם

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = איפוס הססמה שלך
password-reset-recovery-method-subheader = בחירת אמצעי לשחזור
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = בואו נוודא שזה אתה המשתמש בשיטות השחזור שלך.
password-reset-recovery-method-phone = טלפון לשחזור
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] נשאר קוד אחד
       *[other] נשארו { $numBackupCodes } קודים
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = הייתה בעיה בשליחת קוד לטלפון השחזור שלך
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = איפוס ססמה באמצעות מפתח שחזור

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = איפוס הססמה שלך
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = נא להכניס קוד לשחזור
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = קוד בן 6 ספרות נשלח אל מספר הטלפון שמסתיים ב־<span>{ $lastFourPhoneDigits }</span> בהודעת טקסט. קוד זה יפוג לאחר 5 דקות. אין לשתף את הקוד הזה עם אף אחד.
reset-password-recovery-phone-input-label = נא להזין קוד בן 6 ספרות
reset-password-recovery-phone-code-submit-button = אישור
reset-password-recovery-phone-resend-code-button = שליחת הקוד מחדש
reset-password-recovery-phone-resend-success = הקוד נשלח
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = ננעלת מחוץ לחשבון?
reset-password-recovery-phone-send-code-error-heading = הייתה בעיה בשליחת קוד
reset-password-recovery-phone-code-verification-error-heading = הייתה בעיה באימות הקוד שלך
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = נא לנסות שוב מאוחר יותר.
reset-password-recovery-phone-invalid-code-error-description = הקוד לא חוקי או שפג תוקפו.
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = איפוס ססמה באמצעות טלפון לשחזור
reset-password-with-recovery-key-verified-page-title = הססמה אופסה בהצלחה
reset-password-complete-new-password-saved = הססמה החדשה נשמרה!
reset-password-complete-recovery-key-created = מפתח חדש לשחזור החשבון נוצר. יש להוריד ולאחסן אותו כעת במקום בטוח.
reset-password-complete-recovery-key-download-info = מפתח זה חיוני עבור שחזור נתונים אם הססמה שלך תישכח. <b>יש להוריד ולאחסן אותו במקום בטוח כעת, מכיוון שלא יהיה באפשרותך לגשת לדף זה שוב מאוחר יותר.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = הוספת רמז למפתח השחזור

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = שגיאה 500
server-error-description = שוד ושבר, משהו השתבש. אנו מודעים לבעיה ופועלים לתיקונה.
server-error-home-button = בית
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = שגיאת שרת

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = שגיאה:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = בתהליך אימות התחברות…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = שגיאת אימות
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = פג תוקף קישור האימות
signin-link-expired-message-2 = פג תוקף הקישור עליו לחצת, או שכבר נעשה בו שימוש.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = שגיאות אישור כניסה
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = אישור התחברות

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = נא להכניס את הססמה שלך
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = כניסה
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = בחירת שיטת כניסה
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = נא להכניס את הססמה שלך <span>עבור { -product-mozilla-account(case: "the") } שלך</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = התחלה בסנכרון
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = המשך אל { $serviceName }
signin-subheader-without-logo-default = המשך אל הגדרות החשבון
signin-button = כניסה
signin-header = כניסה
signin-use-a-different-account-link = שימוש בחשבון אחר
signin-forgot-password-link = שכחת את הססמה?
signin-password-button-label = ססמה
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.
signin-code-expired-error = פג תוקף הקוד. נא להתחבר שוב.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = משהו השתבש. נא להתחבר שוב.
signin-account-locked-banner-heading = איפוס הססמה שלך
signin-account-locked-banner-description = נעלנו את החשבון שלך כדי להגן עליו מפני פעילות חשודה.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = איפוס הססמה שלך כדי להיכנס

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = לקישור שלחצת חסרים תווים, ויתכן שנפגם על־ידי לקוח הדואר האלקטרוני שלך. יש להעתיק את כתובת הקישור בזהירות, ולנסות שוב.
report-signin-header = לדווח על התחברות בלתי מורשית?
report-signin-body = קיבלת הודעת דוא״ל על ניסיון התחברות לחשבון שלך. האם ברצונך לדווח על פעילות זו כחשודה?
report-signin-submit-button = דיווח פעילות
report-signin-support-link = מדוע זה קורה?
report-signin-error = אירעה שגיאה בשליחת הדיווח, עמך הסליחה.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = דיווח על כניסה בלתי מורשית
signin-bounced-header = מצטערים. חסמנו את החשבון שלך.
# $email (string) - The user's email.
signin-bounced-message = הודעת האימות ששלחנו לכתובת { $email } חזרה וחסמנו את החשבון שלך כדי להגן על נתוני ה־{ -brand-firefox } שלך.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = אם זוהי כתובת דוא״ל תקנית, <linkExternal>נא ליצור איתנו קשר</linkExternal> ונעזור לשחרר את הנעילה מהחשבון שלך.
signin-bounced-create-new-account = כתובת דוא״ל זו כבר לא בבעלותך? יצירת חשבון חדש
back = חזרה
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = החשבון נעול

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = סיום הכניסה
signin-passkey-fallback-heading = נא להכניס את הססמה שלך כדי לסנכרן
signin-passkey-fallback-body = כדי לשמור על בטיחות הנתונים שלך, עליך להכניס את הססמה שלך בעת שימוש במפתח גישה זה.
signin-passkey-fallback-password-label = ססמה
signin-passkey-fallback-continue = המשך
signin-passkey-fallback-forgot-password-link = שכחת את הססמה?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = נדרשת ססמה במכשיר זה
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = דפדפן או מכשיר זה אינם יכולים להשתמש במפתח הגישה שלך כדי להיכנס ולסנכרן בעצמם.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = מפתח הגישה שלך אינו יכול לשחרר את הנעילה של הסנכרון
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = משהו השתבש, אז יהיה לך צורך בססמה שלך הפעם.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = מידע נוסף
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = נא להכניס את הססמה שלך כדי לסנכרן

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = נא להכניס את קוד האימות
signin-passwordless-code-subheading = בעת שימוש בקוד הזה, תהליך ההתחברות מתבצע בצעד אחד בלבד.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך דקה אחת.
       *[other] נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך { $expirationMinutes } דקות.
    }
signin-passwordless-code-input-label-v2 = נא להזין קוד בן 6 ספרות
signin-passwordless-code-confirm-button = אישור
signin-passwordless-code-required-error = נדרש קוד אימות
signin-passwordless-code-expired = פג תוקף הקוד?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] שליחת קוד חדש בדוא״ל בעוד שנייה אחת
       *[other] שליחת קוד חדש בדוא״ל בעוד { $seconds } שניות
    }
signin-passwordless-code-resend-link = שליחת קוד חדש בדוא״ל.
signin-passwordless-code-resend-error = משהו השתבש. לא ניתן היה לשלוח קוד חדש.
signin-passwordless-code-other-account-link = שימוש בחשבון אחר

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = בעת שימוש בקוד הזה, תהליך ההרשמה מתבצע בצעד אחד בלבד.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = אימות דו־שלבי מופעל בחשבון שלך. נא להתחבר באמצעות הססמה שלך.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = כניסה באמצעות קוד מהדוא״ל
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = הרשמה באמצעות קוד מהדוא״ל

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = כניסה
signin-recovery-method-subheader = בחירת אמצעי לשחזור
signin-recovery-method-details = בואו נוודא שזה אתה המשתמש בשיטות השחזור שלך.
signin-recovery-method-phone = טלפון לשחזור
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] נותר קוד אחד
       *[other] נותרו { $numBackupCodes } קודים
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = הייתה בעיה בשליחת קוד לטלפון השחזור שלך
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = כניסה באמצעות שיטת שחזור

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = כניסה
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = נא להכניס את אחד מהקודים החד־פעמיים ששמרת כשהגדרת את האימות הדו־שלבי.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = נא להזין קוד בן 10 תווים
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = אישור
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = שימוש בטלפון לשחזור
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = ננעלת מחוץ לחשבון?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = הייתה בעיה בשליחת קוד לטלפון השחזור שלך
signin-recovery-code-use-phone-failure-description = נא לנסות שוב מאוחר יותר.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = כניסה באמצעות קוד גיבוי

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = כניסה
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = נא להכניס קוד לשחזור
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = קוד בן שש ספרות נשלח אל מספר הטלפון שמסתיים ב־<span>{ $lastFourPhoneDigits }</span> בהודעת טקסט. קוד זה יפוג לאחר 5 דקות. אין לשתף את הקוד הזה עם אף אחד.
signin-recovery-phone-input-label = נא להזין קוד בן 6 ספרות
signin-recovery-phone-code-submit-button = אישור
signin-recovery-phone-resend-code-button = שליחת הקוד מחדש
signin-recovery-phone-resend-success = הקוד נשלח
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = ננעלת מחוץ לחשבון?
signin-recovery-phone-send-code-error-heading = הייתה בעיה בשליחת קוד
signin-recovery-phone-code-verification-error-heading = הייתה בעיה באימות הקוד שלך
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = נא לנסות שוב מאוחר יותר.
signin-recovery-phone-invalid-code-error-description = הקוד לא חוקי או שפג תוקפו.
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = התחברת בהצלחה. עשויות לחול הגבלות אם ייעשה שימוש בטלפון השחזור שלך שוב.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = כניסה באמצעות טלפון שחזור

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = תודה על הערנות שלך
signin-reported-message = נשלחה הודעה לצוות שלנו. דיווחים כאלה מסייעים לנו להישמר מתוקפים.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = דווח על ניסיון כניסה

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = נא להכניס קוד אימות <span>עבור { -product-mozilla-account(case: "the") } שלך</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך 5 דקות.
signin-token-code-input-label-v2 = נא להזין קוד בן 6 ספרות
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = אישור
signin-token-code-code-expired = פג תוקף הקוד?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = שליחת קוד חדש בדוא״ל.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] שליחת קוד חדש בדוא״ל בעוד שנייה אחת
       *[other] שליחת קוד חדש בדוא״ל בעוד { $seconds } שניות
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = נדרש קוד אימות
signin-token-code-resend-error = משהו השתבש. לא ניתן היה לשלוח קוד חדש.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = אימות כניסה באמצעות קוד מהדוא״ל

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = כניסה
signin-totp-code-subheader-v2 = נא להכניס קוד אימות דו־שלבי
signin-totp-code-instruction-v4 = נא לפתוח את <strong>היישומון המאמת</strong> שלך ולאמת את ההתחברות שלך.
signin-totp-code-input-label-v4 = נא להזין קוד בן 6 ספרות
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = למה מבקשים ממך לבצע אימות?
signin-totp-code-aal-banner-content = הגדרת אימות דו־שלבי בחשבון שלך, אך עדיין לא התחברת באמצעות קוד במכשיר זה.
signin-totp-code-aal-sign-out = התנתקות במכשיר זה
signin-totp-code-aal-sign-out-error = הייתה בעיה בהתנתקות מהחשבון שלך, עמך הסליחה
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = אישור
signin-totp-code-other-account-link = שימוש בחשבון אחר
signin-totp-code-recovery-code-link = מתקשה בהזנת הקוד?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = נדרש קוד אימות
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = כניסה באמצעות אימות דו־שלבי

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = אישור התחברות זו
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = נא לבדוק מהו קוד ההרשאה שנשלח לכתובת { $email } בהודעת דוא״ל.
signin-unblock-code-input = נא להכניס את קוד ההרשאה
signin-unblock-submit-button = המשך
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = נדרש קוד הרשאה
signin-unblock-code-incorrect-length = קוד ההרשאה חייב להכיל 8 תווים
signin-unblock-code-incorrect-format-2 = קוד ההרשאה יכול להכיל רק אותיות ו/או מספרים
signin-unblock-resend-code-button = לא בתיקיית הדואר הנכנס או הספאם? שליחה חוזרת
signin-unblock-support-link = מדוע זה קורה?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = אישור כניסה זו

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = אימות כתובת הדוא״ל שלך
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = נא להכניס קוד אימות <span>עבור { -product-mozilla-account(case: "the") } שלך</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = נא להכניס את הקוד שנשלח אל <email>{ $email }</email> תוך 5 דקות.
confirm-signup-code-input-label = נא להזין קוד בן 6 ספרות
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = אישור
confirm-signup-code-sync-button = התחלה בסנכרון
confirm-signup-code-code-expired = פג תוקף הקוד?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = שליחת קוד חדש בדוא״ל.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] שליחת קוד חדש בדוא״ל בעוד שנייה אחת
       *[other] שליחת קוד חדש בדוא״ל בעוד { $seconds } שניות
    }
confirm-signup-code-success-alert = החשבון אומת בהצלחה
# Error displayed in tooltip.
confirm-signup-code-is-required-error = נדרש קוד אימות
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = ‏{ -brand-firefox } ינסה לשלוח אותך בחזרה להשתמש במסכת דוא״ל לאחר ההתחברות.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = יצירת ססמה
signup-relay-info = יש צורך בססמה כדי לנהל בצורה מאובטחת את חשבונות הדוא״ל המסוכות שלך ולגשת לכלי האבטחה של { -brand-mozilla }.
signup-sync-info = סנכרון הססמאות, הסימניות ועוד, בכל מקום בו יש לך את { -brand-firefox }.
signup-sync-info-with-payment = סנכרון הססמאות, אמצעי התשלום, הסימניות ועוד, בכל מקום בו יש לך את { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = שינוי כתובת דוא״ל
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = יצירת החשבון שלך

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = הסנכרון מופעל
signup-confirmed-sync-success-banner = { -product-mozilla-account(case: "the") } אומת
signup-confirmed-sync-button = התחלת גלישה
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = ניתן לסנכרן את הססמאות, אמצעי התשלום, הכתובות, הסימניות, ההיסטוריה ועוד בכל מקום שבו משתמשים ב־{ -brand-firefox }.
signup-confirmed-sync-description-v2 = ניתן לסנכרן את הססמאות, הכתובות, הסימניות, ההיסטוריה ועוד בכל מקום שבו משתמשים ב־{ -brand-firefox }.
signup-confirmed-sync-add-device-link = הוספת מכשיר נוסף
signup-confirmed-sync-manage-sync-button = ניהול סנכרון
signup-confirmed-sync-set-password-success-banner = ססמת הסנכרון נוצרה
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = הסנכרון מופעל

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = נדרש עדכון ל־{ -brand-firefox }
update-firefox-description =
    { -product-mozilla-account(case: "the") } שלך עושה שימוש בתכונות שאינן נתמכות בגרסת ה־{ -brand-firefox } שלך. נא
    להוריד ולהתקין את הגרסה האחרונה של { -brand-firefox } כדי להמשיך.
update-firefox-download-button = הורדת העדכני ביותר
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = נדרש עדכון ל־{ -brand-firefox }
