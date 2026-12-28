# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Badge component
## A small inline label for a short status or descriptor.

# Label of a badge that marks a feature as in beta
badge-beta = بتا
# Label of a badge that marks a feature as new
badge-new = یئنی

## Banner component

resend-code-success-banner-heading = ایمیلینیزه یئنی بیر کوْد گؤندریلدی.
resend-link-success-banner-heading = ایمیلینیزه یئنی بیر باغلانتیْ گؤندریلدی.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = راحت چاتدیرماق اۆچون { $accountsEmail } آدرسینی کیتابچانیزا آرتیرین.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = قاباخ
button-back-title = قاباخ

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = ایندیریب ادامه وئرین
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = باغیشلایین، حساب قئیترمک آچاریْنی ایندیرمکده بیر خطا وئردی.

## ButtonPasskeySignin

button-passkey-signin = رمز آچار ایله گیرین
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = گوونلی حالتده گیریش ائدیر…

## Dark mode toggle

dark-mode-toggle-light = آچیق
dark-mode-toggle-dark = قارانلیق
dark-mode-toggle-system = سیستم
dark-mode-toggle-label = تئمی دَییشدیرین

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = ایندیرلدی
datablock-copy =
    .message = کوْپی اوْلدو
datablock-print =
    .message = چاپ اوْلدو

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] کوْد کوْپیلندی
       *[other] کوْدلار کوْپیلندی
    }
datablock-download-success =
    { $count ->
        [one] کوْد ایندیرلدی
       *[other] کوْدلار ایندیرلدی
    }
datablock-print-success =
    { $count ->
        [one] کوْد چاپ اوْلدو
       *[other] کوْدلار چاپ اوْلدو
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = کوْپیۆلدۆ

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }، { $region }، { $country } (تخمیني)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }، { $country } (تخمیني)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }، { $country } (تخمیني)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (تخمیني)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = یئر بیلینمیر
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $genericOSName } اۆزرینده { $browserName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $deviceName } اۆزرینده { $browserName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP آدرسی: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = هارادا اولورسان اول { -brand-firefox } آلین
firefox-promo-banner-mobile-description = تاغ‌لارینیزی، بوکمارک‌لاریْنیزی و رمزلرینیزی دستگاه‌لارینیز آراسیندا دؤنگل‌لشدیرین. اۆسته‌لیک، هر شئی گوونلی حالتده رمز‌لی قالیر.
firefox-promo-banner-mobile-cta = بیر دستگاه باغلایین
firefox-promo-banner-switch-heading = کئچمک تئز، یئرلشمک آسان.
firefox-promo-banner-switch-description = { -brand-firefox }-ا کئچدیگینیزده، بوکمارک‌لاریْنیزی، رمزلرینیزی، کئچمیشینیزی و داها چوْخونو گتیره بیلرسینیز کی هئچ بیر شئیی ایتیرمه‌دن گزه‌سینیز.
firefox-promo-banner-switch-cta = { -brand-firefox }-ا کئچین

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = آلت‌بیلگی
# Link to the Mozilla accounts help site
footer-help-link = کؤمک
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = دیل و تئم
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = دیل
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = تئم
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = تئم

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = رمز
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = رمزینیزی تَکرارلایین
form-password-with-inline-criteria-signup-submit-button = حساب آچین
form-password-with-inline-criteria-reset-new-password =
    .label = یئنی رمز
form-password-with-inline-criteria-confirm-password =
    .label = رمزینیزی دوْغرولايین
form-password-with-inline-criteria-reset-submit-button = یئنی رمز دوزلدین
form-password-with-inline-criteria-old-password-label =
    .label = قدیم رمز
form-password-with-inline-criteria-change-password-submit-button = رمزینیزی دَییشدیرین
form-password-with-inline-criteria-set-password-new-password-label =
    .label = رمز
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = رمزینیزی تَکرارلایین
form-password-with-inline-criteria-set-password-submit-button = دؤنگل‌لشدیرمه‌یه باشلایین
form-password-with-inline-criteria-match-error = رمزلر اویغون دئییل
form-password-with-inline-criteria-sr-too-short-message = رمز لاپ آزیْ ۸ کاراکتر اوْلمالیْ‌دیر.
form-password-with-inline-criteria-sr-not-email-message = رمز ایمیل آدرسینیزی اؤزۆنده ساخلامامالی‌دیر.
form-password-with-inline-criteria-sr-not-common-message = رمز چوْخ ایشله‌نن بیر رمز اوْلمامالیْ‌دیر.
form-password-with-inline-criteria-sr-requirements-met = گیره‌لن رمز بوتۆن رمز شرط‌لرینه اویغوندور.
form-password-with-inline-criteria-sr-passwords-match = گیره‌لن رمزلر اویغوندور.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = بو ساحه لازم

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = ادامه وئرمک اۆچون { $codeLength } عدد کوْدو گیرین
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = ادامه وئرمک اۆچون { $codeLength } کاراکترلی کوْدو گیرین
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } حساب قئیترمک آچاریْ
get-data-trio-title-backup-verification-codes = یدک دوْغرولاما کوْدلاری
get-data-trio-download-2 =
    .aria-label = ایندیر
    .title = ایندیر
get-data-trio-copy-2 =
    .aria-label = کوْپی
    .title = کوْپی
get-data-trio-print-2 =
    .aria-label = پرینت
    .title = پرینت

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = خبردارلیق
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = دقت
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = اویاری
authenticator-app-aria-label =
    .aria-label = دوْغرولاما برنامه‌سی
backup-codes-icon-aria-label-v2 =
    .aria-label = یدک دوْغرولاما کوْدلاری گوجلندی
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = یدک دوْغرولاما کوْدلارگوجدن سالیندیْ
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = قئیترمک SMS-ی گوجلندی
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = قئیترمک گوجدن سالیندیْ
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = کانادا بایراغی
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = سئچیم علامتی
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = باشاریلیْ
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = گوجلنمیش
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = ساغ اوْخ
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = ساوی باغلا
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = کوْد
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = دوزه‌لیش
error-icon-aria-label =
    .aria-label = خطا
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = بیلگی
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = آمریکا بایراغی
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = یۆکلنیر
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = رمز آچار
hearts-broken-image-aria-label =
    .aria-label = بیر بیلگی‌سایار و بیر جیب تلفنو، هر ایکیسینده سینمیش اۆرک عکسی
hearts-verified-image-aria-label =
    .aria-label = بیر بیلگی‌سایار، بیر جیب تلفنو و بیر تبلئت، هامیسیندا دؤیه‌ن اۆرک عکسی
signin-recovery-code-image-description =
    .aria-label = گیزلی متنی اوْلان سند.
signin-totp-code-image-label =
    .aria-label = گیزلی ۶ عدد کوْدو اوْلان دستگاه.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = حساب قئیترمک آچاریْنی گؤرسدن تصویر.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = حساب قئیترمک آچاریْنی گؤرسدن تصویر.
password-image-aria-label =
    .aria-label = رمز یازماغی گؤرسدن بیر تصویر.
lightbulb-aria-label =
    .aria-label = ساخلاما ایپوجو یاراتماغی گؤرسدن تصویر.
email-code-image-aria-label =
    .aria-label = کوْدو اوْلان ایمیلی گؤرسدن تصویر.
recovery-phone-image-description =
    .aria-label = متنی ساوْلا کوْد آلان موبایل دستگاه.
recovery-phone-code-image-description =
    .aria-label = موبایلدا آلینان کوْد.
backup-recovery-phone-image-aria-label =
    .aria-label = متنی ساو امکانی اوْلان موبایل
backup-authentication-codes-image-aria-label =
    .aria-label = کوْدلاری اوْلان دستگاه صفحه‌سی
sync-clouds-image-aria-label =
    .aria-label = دؤنگل‌لشدیرمه ایکونو اوْلان بولودلار
confetti-falling-image-aria-label =
    .aria-label = دۆشن آنیمیشن‌لی کونفئتی
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = یاشیل سئچیم علامتی و «VPN» گؤرسدن دایره‌وی نیشانی اوْلان { -brand-firefox } پنجره‌سی، وی‌پی‌ان-ین گوجلنمیش اوْلدوغونو گؤرسدیر.
sync-devices-image-aria-label =
    .aria-label = بیر دسکتاپ مرورگر و بیر موبایل، هر ایکیسی دؤنگل‌لشدیریر، یانلاریندا { -brand-firefox } ماسکوتو ایله
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } لوگوسو
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = باشاریلیْ رمز دَییشیکلینی گؤرسدن تصویر.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = { -brand-firefox }-ا گیرمیسینیز.
inline-recovery-key-setup-create-header = حسابینیزی قوْرویون
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = دیتالارینیزیْ قوْروماق اۆچون بیر دقیقه‌نیز وار؟
inline-recovery-key-setup-info = رمزینیزی اونوتسانیز دؤنگل ائدیلمیش گزمه‌ دیتالارینیزیْ قایتارا بیلمه‌ک اۆچون حساب قئیترمک آچاریْ دوزلدین.
inline-recovery-key-setup-start-button = حساب قئیترمک آچاریْ دوزلدین
inline-recovery-key-setup-later-button = سوْنرا ائلیه‌ر‌م

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = رمزینیزی گیزلت
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = رمزینیزی گؤرست
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = رمزینیز حاضردا صفحه‌ده گؤرونور.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = رمزینیز حاضردا گیزلی‌دیر.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = رمزینیز ایندی صفحه‌ده گؤرونور.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = رمزینیز ایندی گیزلی‌دیر.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = اؤلکه‌نی سئچ
input-phone-number-enter-number = تلفن شماره‌سینی گیرین
input-phone-number-country-united-states = آمریکا
input-phone-number-country-canada = کانادا

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = رمز گئنه‌تنظیم باغلانتیسیْ قیرلیپ
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = دوْغرولاما باغلانتیسیْ قیرلیپ
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = باغلانتیْ قیرلیپ
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = بیلدیری باغلانتیسیْ قیرلیپ
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = باسدیغینیز باغلانتیْدا کاراکترلر اَکسیک‌دیر و ایمیل ایستمچینیز طرفیندن پوْزولموش اوْلا بیلر. آدرسی دقتله کوْپی ائلیپ گئنه چالیشین.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = یئنی باغلانتیْ آل

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = رمزینیزی خاطیرلاییرسینیز؟
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = رمز آچارینیز وار یوخسا رمزینیزی خاطیرلاییرسینیز؟
# link navigates to the sign in page
remember-password-signin-link = گیر

## Locale Toggle Component

locale-toggle-select-label = دیلی سئچین
locale-toggle-browser-default = مرورگر وارساییانی
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = پوزوق ایستک
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = پوزوق ایستک

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = جۆتلشمه‌نی برنامه‌ده بیتیرین
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = بو صفحه‌یی باغلایین
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = <b>اویغولاما منوسونا</b> ویرین
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>گیرین</b>، سوْنرا کوْدو اسکن ائله‌یین
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = داها چوْخ اؤیره‌نین

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = باشقا سایتلاردا ایشله‌تمه‌دیگینیز گوجلو بیر رمز سئچین. گوونلیک شرط‌لرینه اویغون اوْلدوغوندان آرخایین اوْلون:
password-strength-short-instruction = گوجلو بیر رمز سئچین:
password-strength-inline-min-length = لاپ آزیْ ۸ کاراکتر
password-strength-inline-not-email = ایمیل آدرسینیز دئییل
password-strength-inline-not-common = چوْخ ایشله‌نن بیر رمز دئییل
password-strength-inline-confirmed-must-match = دوْغرولاما یئنی رمزا اویغوندور
password-strength-inline-passwords-match = رمزلر اویغوندور

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = تلفنونوز. قایدالارینیز.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = هارادا قالدیسانیز اورادان ادامه وئرین، هارادا گئدیرسینیز گئدین
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = تاغ‌لارینیز و داها چوْخو، تلفنونوزدا حاضر
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = گۆوه‌ندیگینیز مرورگر، تلفنونوزدا
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = عئینی { -brand-firefox }. فرقلی صفحه.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = گیزلیلینیز بورادا دایانمامالی‌دیر
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = گزمه‌لرینیزین چوْخونو اؤزونوزده ساخلایین
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = تلفنونوزون بیر آز داها آز سس-کۆیه احتیاجی اوْلا بیلر
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = اؤزۆنۆزله داها ساکت بیر گزمه‌ یوْلو‌ آپارین
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = موبایل اپی ایندیرمک اۆچون اسکن ائله‌یین
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = { -brand-firefox } موبایل برنامه‌سینی ایندیرمک اۆچون QR کوْدو. اسکن ائله‌یین اۆچون تلفنونوزون دوربینینی صفحه‌نین آلت-سول گوشه‌سینده یئرلشدیرین.

## Notification Promo Banner component

account-recovery-notification-cta = یارات
account-recovery-notification-header-value = رمزینیزی اونوتسانیز دیتالارینیزیْ ایتیرمه‌یین
account-recovery-notification-header-description = رمزینیزی اونوتسانیز دؤنگل ائدیلمیش گزمه‌ دیتالارینیزیْ قئیترمک اۆچون حساب قئیترمک آچاریْ دوزلدین.
recovery-phone-promo-cta = قئیترمک تلفنو آرتیر
recovery-phone-promo-heading = قئیترمک تلفنو ایله حسابینیزا آرتیق قوروما آرتیرین
recovery-phone-promo-description = ایکی آددیملیْ دوْغرولاما برنامه‌سینی ایشله‌ده بیلمه‌سه‌نیز، ایندی ساو ایله بیر-دفعه‌لیک رمزدن گیریش ائده بیلرسینیز.
recovery-phone-promo-info-link = قئیترمک و SIM دَییشدیرمه‌ ریسکی حاقیندا داها چوْخ اؤیره‌نین
promo-banner-dismiss-button =
    .aria-label = بنری باغلا

## Ready component

ready-complete-set-up-instruction = باشقا { -brand-firefox } دستگاه‌لارینیزدا یئنی رمزینیزی گیره‌رک قورماغیْ تماملایین.
manage-your-account-button = حسابینیزی اداره ائله‌یین
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = ایندی { $serviceName } سرویسینی ایشلتمه‌یه حاضرسینیز
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = ایندی حساب تنظیم‌لرینی ایشلتمه‌یه حاضرسینیز
# Message shown when the account is ready but the user is not signed in
ready-account-ready = حسابینیز حاضردیر!
ready-continue = ادامه وئر
sign-in-complete-header = گیریش دوْغرولاندیْ
sign-up-complete-header = حساب دوْغرولاندیْ
primary-email-verified-header = اصلی ایمیل دوْغرولاندیْ
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = گیریش دوْغرولاندیْ
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = حساب دوْغرولاندیْ
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = اصلی ایمیل دوْغرولاندیْ

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = آچارینیزی ساخلاماق اۆچون یئرلر:
flow-recovery-key-download-storage-ideas-folder-v2 = گوونلی دستگاهدا پوشه
flow-recovery-key-download-storage-ideas-cloud = اعتمادلیْ یئغما مخزنی
flow-recovery-key-download-storage-ideas-print-v2 = پرینت اوْلونموش فیزیکی نسخه
flow-recovery-key-download-storage-ideas-pwd-manager = رمز اداره ائدنی

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = آچارینیزی تاپماغا الینیزدن توتاجاق بیر ایپوجو آرتیرین
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = بو ایپوجو حساب قئیترمک آچارینیزی هارادا ساخلایینزینی خاطیرلاماغا الینیزدن توتاجاق. دیتالارینیزیْ قئیترمک اۆچون رمز گئنه‌تنظیم زمانی اونو سیزه گؤرسه‌ده بیلریک.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = بیر ایپوجو گیرین (ایختیاری)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = بیتیر
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = ایپوجو ۲۵۵ کاراکتر‌دن آز اوْلمالیْ‌دیر.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = ایپوجو گۆوه‌نسیز یۆنیکوْد کاراکترلر اؤزۆنده ساخلایا بیلمز. یالنیز حرفلر، رقملر، دورغو ایشاره‌لری و نمادلارا اجازه وئریلیر.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = اویاریْ
password-reset-chevron-expanded = اویارینیْ ییغ
password-reset-chevron-collapsed = اویارینیْ آچ
password-reset-warning-review-sign-in-options = مرورگر دیتالارینیزیْ ساخلاماق اۆچون گیریش سئچیملرینی گؤزدن کئچیرین
password-reset-warning-have-key = حساب قئیترمک آچارینیز وار؟
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = رمزینیزی گئنه‌تنظیم و مرورگر دیتالارینیزیْ ساخلاماق اۆچون اونو ایشله‌دین
password-reset-warning-signed-in-device = هله ده باشقا بیر دستگاهدا گیرمیسینیز؟
password-reset-warning-signed-in-device-description = مرورگر دیتالاریْنیز ممکن اوْلا بیلر. رمزینیزی سئفرلایین، سوْنرا دیتالارینیزیْ قئیترمک و دؤنگل‌لشدیرمک اۆچون او دستگاهدا گیرین.
password-reset-warning-restore-data-link = گیریش اوْلونموش بیر دستگاهدان مرورگر دیتالاریْنی قئیترمگی اؤیره‌نین
password-reset-warning-new-device = یئنی بیر دستگاه ایشله‌دیرسینیز، آنجاق قدیم‌لرینه چاتا بیلمیرسینیز؟
password-reset-warning-new-device-description = رمزینیزی سئفرلادیقدان سوْنرا، { -brand-firefox } سرورلرینده‌کی رمز‌لی مرورگر دیتالار بو دستگاهدا ممکن اوْلمیاجاق.

## Alert Bar

alert-bar-close-message = ساوی باغلا

## User's avatar

avatar-your-avatar =
    .alt = آواتارینیز
avatar-default-avatar =
    .alt = وارسایی آواتار

##

bento-menu-title-3 = { -brand-mozilla } محصول‌لاریْ
bento-menu-tagline = گیزلیلینیزی قوْرویان داها چوْخ { -brand-mozilla } اؤزونو
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = دسکتاپ اۆچون { -brand-firefox } مرورگر
bento-menu-firefox-mobile = موبایل اۆچون { -brand-firefox } مرورگر
bento-menu-made-by-mozilla = { -brand-mozilla } طرفیندن حاضرلانیب

## Connect another device promo

connect-another-fx-mobile = موبایل و یا تبلتده { -brand-firefox } آلین
connect-another-find-fx-mobile-2 = { -google-play } و { -app-store }-دا { -brand-firefox }-و تاپین.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = { -google-play }-ده { -brand-firefox }-و ایندیرین
connect-another-app-store-image-3 =
    .alt = { -app-store }-دا { -brand-firefox }-و ایندیرین

## Connected services section

cs-heading = باغلیْ سرویسلر
cs-description = ایشلتدیگینیز و گیردیگینیز هر شئی.
cs-cannot-refresh = باغیشلایین، باغلیْ سرویسلرین لیستینی یئنیله‌مکده بیر سورون اوْلدو.
cs-cannot-disconnect = ایستمچی تاپیلمادی، باغلانتینیْ کسماق اولمور
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = { $service }-دن چیخیلدیْ
cs-refresh-button =
    .title = باغلیْ سرویسلری یئنیله
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = بیر دستگاه باغلایین
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = اَکسیک و یا تَکرارلانمیش موردلر؟
cs-disconnect-sync-heading = دؤنگل‌لشدیرمه‌دن باغلانتینیْ کس

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    گزمه‌ دیتالاریْنیز <span>{ $device }</span> اۆزرینده قالاجاق،
    آنجاق داها حسابینیزلا دؤنگل‌لشمیه‌جک.
cs-disconnect-sync-reason-3 = <span>{ $device }</span>-ین باغلانتیسینیْ کسمه‌گین اصلی سببی نه‌دیر؟

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = دستگاه:
cs-disconnect-sync-opt-suspicious = شبهه‌لی‌دیر
cs-disconnect-sync-opt-lost = ایتیب و یا اوْغورلانیب
cs-disconnect-sync-opt-old = قدیم و یا دَییشدیریلیب
cs-disconnect-sync-opt-duplicate = تَکرارلانمیش‌دیر
cs-disconnect-sync-opt-not-say = دئمه‌مک داها یاخچیْ‌دیر

##

cs-disconnect-advice-confirm = یاخچیْ، باشا دۆشدۆم
cs-disconnect-lost-advice-heading = ایتمیش و یا اوْغورلانمیش دستگاهین باغلانتیسیْ کسیلدی
cs-disconnect-lost-advice-content-3 = دستگاهینیز ایتدیگینه و یا اوْغورلاندیغینا گؤره، بیلگیلرینیزی گوونلی ساخلاماق اۆچون حساب تنظیم‌لرینیزده { -product-mozilla-account } رمزینیزی دَییشدیرمه‌لیسینیز. همیده دیتالارینیزیْ اوزاقدان سیلمک حاقیندا دستگاه ایستئحصالچیسیندان بیلگی آختارمالیسینیز.
cs-disconnect-suspicious-advice-heading = شبهه‌لی دستگاهین باغلانتیسیْ کسیلدی
cs-disconnect-suspicious-advice-content-2 = باغلانتیسیْ کسیلن دستگاه حقیقتاً شبهه‌لی‌دیر بیلگیلرینیزی گوونلی ساخلاماق اۆچون حساب تنظیم‌لرینیزده { -product-mozilla-account } رمزینیزی دَییشدیرمه‌لیسینیز. همیده آدرس چوبوغونا about:logins یازاراق { -brand-firefox }-دا ساخلایینزینیز باشقا رمزلری دا دَییشدیرمه‌لیسینیز.
cs-sign-out-button = چیخ

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox }-ین داخیلی VPN-ی

## Data collection section

dc-heading = دیتا توپلاما و ایشله‌تمه
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } مرورگر
dc-subheader-content-2 = { -product-mozilla-accounts }-ا تکنیکی و قارشیلیقلیْ علاقه دیتالاریْنی { -brand-mozilla }-یا گؤندرمه‌یه اجازه وئر.
dc-subheader-ff-content = { -brand-firefox } مرورگر تکنیکی و قارشیلیقلیْ علاقه دیتا تنظیم‌لرینی گؤزدن کئچیرمک و یا یئنیله‌مک اۆچون، { -brand-firefox } تنظیم‌لرینی آچین و گیزلیلیک و گوونلیک بؤلمه‌سینه کئچین.
dc-opt-out-success-2 = ایمتییاز باشاریلیْ اوْلدو. { -product-mozilla-accounts } { -brand-mozilla }-یا تکنیکی و یا قارشیلیقلیْ علاقه دیتالاریْ گؤندرمه‌یه‌جک.
dc-opt-in-success-2 = تشککۆرلر! بو دیتالاریْ پایلاشماق { -product-mozilla-accounts }-و یاخچیْلاشدیرماغا الینیزدن توتور.
dc-opt-in-out-error-2 = باغیشلایین، دیتا توپلاما سئچیمینیزی دَییشدیرمکده بیر سورون اوْلدو
dc-learn-more = داها چوْخ اؤیره‌نین

## Synced data row

dc-subheader-synced-data = دؤنگل ائدیلمیش دیتا
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = { -brand-mozilla } سرورلرینده ساخلایینزینیز دؤنگل ائدیلمیش دیتالاریْ سیلین. بو، دستگاه‌لارینیزداکی دیتالاریْ اؤزباشینا سیلن و یا دؤنگل‌لشدیرمه‌نی سؤندۆرمه‌جک. بو دستگاهدا نه‌لرین دؤنگل‌لشدیگینی اداره ائتمک اۆچون، { -brand-firefox } تنظیم‌لرینده <accountSettingsLink>حساب و دؤنگل‌لشدیرمه‌یه گئدین</accountSettingsLink>.
dc-synced-data-delete-button = دؤنگل ائدیلمیش دیتالاریْ سیلین
drop-down-menu-title-2 = { -product-mozilla-account } منوسو
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = گیریش اوْلونان حساب:
drop-down-menu-sign-out = چیخ
drop-down-menu-sign-out-error-2 = باغیشلایین، سیزی چیخاردماقدا بیر سورون اوْلدو

## Flow Container

flow-container-back = قاباخ

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = آددیم ۱ / ۲
delete-sync-data-confirm-pwd-heading = گوونلیک اۆچون رمزینیزی یئنیدن گیرین
delete-sync-data-confirm-pwd-input-label = رمزینیزی گیرین
delete-sync-data-confirm-pwd-submit-button = ادامه وئر

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = آددیم ۲ / ۲
delete-sync-data-heading = دؤنگل ائدیلمیش دیتالار سیلینسین؟
delete-sync-data-content = بو، دؤنگل ائدیلمیش دیتالارینیزیْ دستگاه‌لارینیزدان دئییل، { -brand-mozilla } سرورلریندن سیلر. دؤنگل‌لشدیرمه آچیق‌دیرسا، دیتالاریْنیز یئنیدن { -brand-mozilla } سرورلرینه دؤنگل‌لشه‌جک. هارادا گیرمیسینیزسه دؤنگل‌لشدیرمه دوام ائده‌جک.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (بو دستگاه)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = بیلینمه‌ین دستگاه
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = دیتا دؤنگل‌لشدیرمه‌سینی دایاندیرماق اۆچون چیخیش ائله‌یین
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = چیخ
delete-sync-data-cancel = لغو
delete-sync-data-delete = سیل
delete-sync-data-delete-and-sign-out = سیل و چیخ

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = گوونلیک اۆچون رمزینیزی یئنیدن گیرین
flow-recovery-key-confirm-pwd-input-label = رمزینیزی گیرین
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = حساب قئیترمک آچاریْ دوزلدین
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = یئنی حساب قئیترمک آچاریْ دوزلدین

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = حساب قئیترمک آچاریْ دوزدیلدی — ایندی ایندیریب ساخلایین
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = بو آچار رمزینیزی اونوتسانیز دیتالارینیزیْ قئیترمه‌یه امکان وئریر. ایندی ایندیریب خاطرلایاجاغینیز بیر یئرده ساخلایین — سوْنرا بو صفحه‌یه قاییدا بیلمیه‌جکسینیز.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = ایندیرمه‌دن ادامه وئر

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = حساب قئیترمک آچاریْ دوزدیلدی

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = رمزینیزی اونوتماق احتمالینا قارشیْ حساب قئیترمک آچاریْ دوزلدین
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = حساب قئیترمک آچارینیزی دَییشدیرین
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = بیز گزمه‌ دیتالارینیزیْ — رمزلر، بوکمارک‌لاریْ و داها چوْخونو — رمز‌له‌ییریک. گیزلیلیک اۆچون چوْخ یاخچیْ‌دیر، آنجاق رمزینیزی اونوتسانیز دیتالارینیزیْ ایتیره بیلرسینیز.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = بو سببدن حساب قئیترمک آچاریْ دوزتمک چوْخ لازم — دیتالارینیزیْ قئیترمک اۆچون اونو ایشلده بیلرسینیز.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = باشلایین
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = لغو

## FlowSetup2faApp

flow-setup-2fa-qr-heading = دوْغرولاما برنامه‌نیزه باغلایین
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>آددیم ۱:</strong> Duo و یا Google Authenticator کیمی هر هانسیْ بیر دوْغرولاما برنامه‌سی ایله بو QR کوْدو اسکن ائله‌یین.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = ایکی آددیملیْ دوْغرولامانی قورماق اۆچون QR کوْدو. اسکن ائله‌یین و یا یئرینه قورما گیزلی آچاریْ آلماق اۆچون «QR کوْدو تارایا بیلمیرم؟» سئچیمینی سئچین.
flow-setup-2fa-cant-scan-qr-button = QR کوْدو تارایا بیلمیرم؟
flow-setup-2fa-manual-key-heading = کوْدو اَل ایله گیرین
flow-setup-2fa-manual-key-instruction = <strong>آددیم ۱:</strong> بو کوْدو سئچدیگینیز دوْغرولاما برنامه‌سینا گیرین.
flow-setup-2fa-scan-qr-instead-button = یئرینه QR کوْدو اسکن ائله‌یین؟
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = دوْغرولاما اویغولامالاری حاقیندا داها چوْخ اؤیره‌نین
flow-setup-2fa-button = ادامه وئر
flow-setup-2fa-step-2-instruction = <strong>آددیم ۲:</strong> دوْغرولاما اپيزدان کوْدو گیرین.
flow-setup-2fa-input-label = ۶ عدد کوْدو گیرین
flow-setup-2fa-code-error = کئچه‌رسیز و یا مدتی دوْلموش کوْد. دوْغرولاما اپizi یوخلاییب گئنه چالیشین.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = قئیترمک یوْلو‌ سئچین
flow-setup-2fa-backup-choice-description = موبایل دستگاهینیزا و یا دوْغرولاما برنامه‌نیزه چاتا بیلمه‌سه‌نیز، بو گیرمه‌یه امکان وئریر.
flow-setup-2fa-backup-choice-phone-title = قئیترمک تلفنو
flow-setup-2fa-backup-choice-phone-badge = ان آسان
flow-setup-2fa-backup-choice-phone-info = متنی ساوْلا قئیترمک کوْدو آلین. حاضردا آمریکا و کانادادا ممکن‌دۆر.
flow-setup-2fa-backup-choice-code-title = یدک دوْغرولاما کوْدلاری
flow-setup-2fa-backup-choice-code-badge = ان گوونلی
flow-setup-2fa-backup-choice-code-info = بیر-دفعه‌لیک دوْغرولاما کوْدلاری دوزلدیب ساخلایین.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = قئیترمک و SIM دَییشدیرمه‌ ریسکی حاقیندا اؤیره‌نین

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = یدک دوْغرولاما کوْدو گیرین
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = بیرینی گیره‌رک کوْدلارینیزی ساخلایینزینی دوْغرولايین. بو کوْدلار اولمادان، دوْغرولاما اپيز یوْخدورسا گیریش ائده بیلمیه‌جکسینیز.
flow-setup-2fa-backup-code-confirm-code-input = ۱۰ کاراکترلی کوْدو گیرین
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = بیتیر

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = یدک دوْغرولاما کوْدلارینی ساخلایین
flow-setup-2fa-backup-code-dl-save-these-codes = بونلاری خاطیرلایاجاغینیز بیر یئرده ساخلایین. دوْغرولاما برنامه‌نیزه گیریشینیز یوْخدورسا، گیرمک اۆچون بیرینی گیرمه‌لی اوْلاجاقسینیز.
flow-setup-2fa-backup-code-dl-button-continue = ادامه وئر

##

flow-setup-2fa-inline-complete-success-banner = ایکی آددیملیْ دوْغرولاما گوجلندی
flow-setup-2fa-inline-complete-success-banner-description = باغلیْ دستگاه‌لارینیزین هامیسینی قوْروماق اۆچون، بو حسابی ایشلتدیگینیز هر یئردن چیخمالیْ و سوْنرا یئنی ایکی آددیملیْ دوْغرولامانiz ایله یئنیدن گیرمه‌لیسینیز.
flow-setup-2fa-inline-complete-backup-code = یدک دوْغرولاما کوْدلاری
flow-setup-2fa-inline-complete-backup-phone = قئیترمک تلفنو
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } کوْد قالیب
       *[other] { $count } کوْد قالیب
    }
flow-setup-2fa-inline-complete-backup-code-description = موبایل دستگاهینیز و یا دوْغرولاما اپيز ایله گیریش ائده بیلمه‌سه‌نیز، بو ان گوونلی قئیترمک یوْلو‌دور.
flow-setup-2fa-inline-complete-backup-phone-description = دوْغرولاما اپيز ایله گیریش ائده بیلمه‌سه‌نیز، بو ان آسان قئیترمک یوْلو‌دور.
flow-setup-2fa-inline-complete-learn-more-link = بو، حسابینیزی نئجه قوْرویور
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = { $serviceName }-ا ادامه وئر
flow-setup-2fa-prompt-heading = ایکی آددیملیْ دوْغرولامانی قوراشدیرین
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } حسابینیزی گوونلی ساخلاماق اۆچون ایکی آددیملیْ دوْغرولامانیْ قورماغینیزی ایستییر.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = رمز آچار ایله باشاریلیْ گیریش ائدیلدی
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } همیده { -product-mozilla-account } حسابینیز اۆچون ایکی آددیملیْ دوْغرولاما ایستییر. قورمادان سوْنرا، رمز آچار ایله گیردیکده داها اونا احتیاجینیز اوْلمیاجاق.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = ادامه وئرمک اۆچون <authenticationAppsLink>بو دوْغرولاما اویغولامالاریندان</authenticationAppsLink> هر هانسیْ بیرینی ایشلده بیلرسینیز.
flow-setup-2fa-prompt-continue-button = ادامه وئر

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = دوْغرولاما کوْدو گیرین
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = <span>{ $phoneNumber }</span> نؤمره‌سینه متنی ساوْلا ۶ عدد کوْد گؤندریلدی. بو کوْد ۵ دقیقه‌دن سوْنرا ایتیبرینی ایتیریر.
flow-setup-phone-confirm-code-input-label = ۶ عدد کوْدو گیرین
flow-setup-phone-confirm-code-button = دوْغرولا
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = کوْدون مدتی دولوب؟
flow-setup-phone-confirm-code-resend-code-button = کوْدو یئنیدن گؤندر
flow-setup-phone-confirm-code-resend-code-success = کوْد گؤندریلدی
flow-setup-phone-confirm-code-success-message-v2 = قئیترمک تلفنو آرتیریلدی
flow-change-phone-confirm-code-success-message = قئیترمک تلفنو دَییشدیریلدی
flow-setup-phone-submit-number-heading = تلفن نؤمره‌نیزی دوْغرولايین
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = نؤمره‌نیزی دوْغرولاماق اۆچون { -brand-mozilla }-دان کوْدو اوْلان بیر متنی ساو آلاجاقسینیز. بو کوْدو هئچ کیمله پایلاشمایین.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = قئیترمک تلفنو یالنیز آمریکا و کانادادا ممکن‌دۆر. VoIP نؤمره‌لری و تلفن ماسکالاری مصلحت گؤرۆلمۆر.
flow-setup-phone-submit-number-legal = نؤمره‌نیزی وئرمکله، یالنیز حساب دوْغرولاماسی اۆچون سیزه ساو گؤندرمک مقصدیله ساخلاماغیمیزا راضیلیق وئریرسینیز. ساو و دیتا هزینه‌لری تطبیق اوْلونا بیلر.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = کوْد گؤنده‌ر

## HeaderLockup component, the header in account settings

header-menu-open = منونی باغلا
header-menu-closed = سایت گزینمه منوسو
header-back-to-top-link =
    .title = یوقاری قاییت
header-back-to-settings-link =
    .title = { -product-mozilla-account } تنظیم‌لرینه قاییت
header-title-2 = { -product-mozilla-account }
header-help = کؤمک

## Linked Accounts section

la-heading = باغلیْ حسابلار
la-description = آشاغیداکیْ حسابلارا گیریش اجازه‌سی وئرمیسینیز.
la-unlink-button = باغلانتینیْ کس
la-unlink-account-button = باغلانتینیْ کس
la-set-password-button = رمز قوراشدیر
la-unlink-heading = اۆچۆنجۆ طرف حسابیندان باغلانتینیْ کس
la-unlink-content-3 = حسابینيزین باغلانتیسینیْ کسمک ایسته‌دیگینیزدن آرخایینسینیز؟ حسابینيزین باغلانتیسینیْ کسمک سیزی اؤزباشینا باغلیْ سرویسلردن چیخاردماز. بونو ائتمک اۆچون باغلیْ سرویسلر بؤلمه‌سیندن اَل ایله چیخمالیْ اوْلاجاقسینیز.
la-unlink-content-4 = حسابینيزین باغلانتیسینیْ کسمزدن اؤنجه بیر رمز قورمالیسینیز. رمز اولمادان، حسابینيزین باغلانتیسینیْ کسدیکدن سوْنرا گیرمه‌گین هئچ بیر یوْلو‌ یوْخدور.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = باغلا
modal-cancel-button = لغو
modal-default-confirm-button = دوْغرولا

## ModalMfaProtected

modal-mfa-protected-title = دوْغرولاما کوْدو گیرین
modal-mfa-protected-subtitle = حساب بیلگیلرینیزی دَییشدیره‌نین اؤزۆنۆز اوْلدوغوندان آرخایین اولماغا بیزه کؤمک ائله‌یین
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] <email>{ $email }</email> آدرسینه گؤندریلن کوْدو { $expirationTime } دقیقه ایچینده گیرین.
       *[other] <email>{ $email }</email> آدرسینه گؤندریلن کوْدو { $expirationTime } دقیقه ایچینده گیرین.
    }
modal-mfa-protected-input-label = ۶ عدد کوْدو گیرین
modal-mfa-protected-cancel-button = لغو
modal-mfa-protected-confirm-button = دوْغرولا
modal-mfa-protected-code-expired = کوْدون مدتی دولوب؟
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = یئنی کوْد ایمیلله.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = دستگاهینيزین ساعتی اشتباه‌دیر. دستگاهینيزین تاریخ و ساعتنی دۆزه‌لدیب گئنه چالیشین.

## Modal Verify Session

mvs-verify-your-email-2 = ایمیلینیزی دوْغرولايین
mvs-enter-verification-code-2 = دوْغرولاما کوْدونوزو گیرین
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = لطفاً <email>{ $email }</email> آدرسینه گؤندریلن دوْغرولاما کوْدونوزو ۵ دقیقه ایچینده گیرین.
msv-cancel-button = لغو
msv-submit-button-2 = دوْغرولا

## Settings Nav

nav-settings = تنظیم‌لر
nav-profile = پروفایل
nav-security = گوونلیک
nav-connected-services = باغلیْ سرویسلر
nav-data-collection = دیتا توپلاما و ایشله‌تمه
nav-paid-subs = اؤدنمیش آبونه‌لیکلر
nav-email-prefs = ایمیل سئچیملری

## Page2faChange

page-2fa-change-title = ایکی آددیملیْ دوْغرولامانی دَییشدیرین
page-2fa-change-success = ایکی آددیملیْ دوْغرولاما یئنیلندی
page-2fa-change-success-additional-message = باغلیْ دستگاه‌لارینیزین هامیسینی قوْروماق اۆچون، بو حسابی ایشلتدیگینیز هر یئردن چیخمالیْ و سوْنرا یئنی ایکی آددیملیْ دوْغرولامانiz ایله یئنیدن گیرمه‌لیسینیز.
page-2fa-change-totpinfo-error = ایکی آددیملیْ دوْغرولاما اپizi دَییشدیرمکده بیر خطا اوْلدو. سوْنرا گئنه چالیشین.
page-2fa-change-qr-instruction = <strong>آددیم ۱:</strong> Duo و یا Google Authenticator کیمی هر هانسیْ بیر دوْغرولاما برنامه‌سی ایله بو QR کوْدو اسکن ائله‌یین. بو یئنی بیر باغلانتیْ یارادیر، هئچ بیر قدیم باغلانتیْ داها ایشله‌مه‌یه‌جک.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = یدک دوْغرولاما کوْدلاری
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = یدک دوْغرولاما کوْدلارینیزی دَییشدیرمکده بیر سورون اوْلدو
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = یدک دوْغرولاما کوْدلارینیزی دوزتمکدا بیر سورون اوْلدو
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = یدک دوْغرولاما کوْدلاری یئنیلندی
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = یدک دوْغرولاما کوْدلاری دوزدیلدی
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = بونلاری خاطیرلایاجاغینیز بیر یئرده ساخلایین. نوبتی آددیمی بیتیره‌ندن سوْنرا قدیم کوْدلارینیز دَییشدیریله‌جک.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = بیرینی گیره‌رک کوْدلارینیزی ساخلایینزینی دوْغرولايین. بو آددیم کامل اوْلدوقدا قدیم یدک دوْغرولاما کوْدلارینیز دئ‌گوجلنمیش ائدیله‌جک.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = اشتباه یدک دوْغرولاما کوْدو

## Page2faSetup

page-2fa-setup-title = ایکی آددیملیْ دوْغرولاما
page-2fa-setup-totpinfo-error = ایکی آددیملیْ دوْغرولامانی قورماقدا بیر خطا اوْلدو. سوْنرا گئنه چالیشین.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = او کوْد دۆزگۆن دئییل. گئنه چالیشین.
page-2fa-setup-success = ایکی آددیملیْ دوْغرولاما گوجلندی
page-2fa-setup-success-additional-message = باغلیْ دستگاه‌لارینیزین هامیسینی قوْروماق اۆچون، بو حسابی ایشلتدیگینیز هر یئردن چیخمالیْ و سوْنرا ایکی آددیملیْ دوْغرولاما ایله یئنیدن گیرمه‌لیسینیز.

## Avatar change page

avatar-page-title =
    .title = پروفایل عکسی
avatar-page-add-photo = عکس آرتیر
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = عکس چک
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = عکسی سیل
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = عکسی یئنیدن چک
avatar-page-cancel-button = لغو
avatar-page-save-button = ساخلا
avatar-page-saving-button = ساخلایییر…
avatar-page-zoom-out-button =
    .title = کیچیلت
avatar-page-zoom-in-button =
    .title = بؤیۆت
avatar-page-rotate-button =
    .title = دؤنده‌ر
avatar-page-camera-error = کامئرا ایشه‌ سالینا بیلمه‌دی
avatar-page-new-avatar =
    .alt = یئنی پروفایل عکسی
avatar-page-file-upload-error-3 = پروفایل عکسینیزی یۆکله‌مکده بیر سورون اوْلدو
avatar-page-delete-error-3 = پروفایل عکسینیزی سیلمکده بیر سورون اوْلدو
avatar-page-image-too-large-error-2 = عکس فایلی‌نین هه‌جمی یۆکله‌نمک اۆچون چوْخ بؤیۆک‌دۆر

## Password change page

pw-change-header =
    .title = رمزینیزی دَییشدیرین
pw-8-chars = لاپ آزیْ ۸ کاراکتر
pw-not-email = ایمیل آدرسینیز دئییل
pw-change-must-match = یئنی رمز دوْغرولامایا اویغوندور
pw-commonly-used = چوْخ ایشله‌نن بیر رمز دئییل
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = گوونلی قالین — رمزلری یئنیدن ایشلت‌مه‌یین. <linkExternal>گوجلو رمزلر دوزتمک</linkExternal> اۆچون داها چوْخ مصلحته باخین.
pw-change-cancel-button = لغو
pw-change-save-button = ساخلا
pw-change-forgot-password-link = رمزینیزی اونوتموسونوز؟
pw-change-current-password =
    .label = ایندیکی رمزینیزی گیرین
pw-change-new-password =
    .label = یئنی رمزینیزی گیرین
pw-change-confirm-password =
    .label = یئنی رمزینیزی دوْغرولايین
pw-change-success-alert-2 = رمز یئنیلندی

## Password create page

pw-create-header =
    .title = رمز دوزلدین
pw-create-success-alert-2 = رمز دوزدیلدی
pw-create-error-2 = باغیشلایین، رمزینیزی قورماقدا بیر سورون اوْلدو

## Delete account page

delete-account-header =
    .title = حسابی سیل
delete-account-step-1-2 = آددیم ۱ / ۲
delete-account-step-2-2 = آددیم ۲ / ۲
delete-account-confirm-title-4 = { -product-mozilla-account } حسابینیزی وب‌ده گوونلی و وه‌ریملی ساخلایان آشاغیداکیْ { -brand-mozilla } محصول‌لاریْندن و یا سرویسلریندن بیرینه و یا نئچه‌سینه باغلامیش اوْلا بیلرسینیز:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox } دیتالاریْنی دؤنگل‌لشدیرمه‌
delete-account-product-firefox-addons = { -brand-firefox } علاوه‌لری
delete-account-acknowledge = لطفاً قبول ائله‌یین کی حسابینیزی سیلمکله:
delete-account-chk-box-1-v4 =
    .label = اوْلان هر هانسیْ اؤدنمیش آبونه‌لیک لَغو ائدیله‌جک
delete-account-chk-box-2 =
    .label = { -brand-mozilla } محصول‌لاریْ ایچینده‌کی ساخلایینزینیز بیلگیلری و اؤزللیکلری ایتیره بیلرسینیز
delete-account-chk-box-3 =
    .label = بو ایمیلله یئنیدن گوجلنمیش ائتمک ساخلایینزینیز بیلگیلری قئیترمکیا بیلر
delete-account-chk-box-4 =
    .label = addons.mozilla.org-دا یاییملایینزینیز هر هانسیْ اوزانتی و تئم سیلینه‌جک
delete-account-continue-button = ادامه وئر
delete-account-delete-button-passwordless = حسابی سیل
delete-account-password-input =
    .label = رمزینیزی گیرین
delete-account-cancel-button = لغو
delete-account-delete-button-2 = سیل

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = دؤنگل ائدیلمیش دیتالاریْ سیلین
delete-sync-data-back-button-title = تنظیم‌لره قاییت
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = دؤنگل ائدیلمیش دیتالاریْنیز { -brand-mozilla } سرورلریندن سیلیندی.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = دؤنگل ائدیلمیش دیتالاریْنیز { -brand-mozilla } سرورلریندن سیلیندی. هله ده گیردیگینیز هر یئرده دیتالار یئنیدن دؤنگل‌لشه‌جک.
delete-sync-data-error = دؤنگل ائدیلمیش دیتالارینیزیْ { -brand-mozilla } سرورلریندن سیله بیلمه‌دیک. سوْنرا گئنه چالیشین.
delete-sync-data-sign-out-error = دؤنگل ائدیلمیش دیتالاریْنیز { -brand-mozilla } سرورلریندن سیلیندی. بعضی‌ دستگاه‌لاردان چیخیش ائده بیلمه‌دیک. سوْنرا گئنه چالیشین.

## Display name page

display-name-page-title =
    .title = گؤرونن آدی
display-name-input =
    .label = گؤرونن آدینی گیرین
submit-display-name = ساخلا
cancel-display-name = لغو
display-name-update-error-2 = گؤرونن آدینیزی یئنیله‌مکده بیر سورون اوْلدو
display-name-success-alert-2 = گؤرونن آدی یئنیلندی

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = رمز آچار یارادیلير…
page-passkey-add-follow-prompts = دستگاهینيزداکی گؤستریشلری ایزله‌یین.
page-passkey-add-cancel = لغو

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = رمز آچار دوزدیلدی
page-passkey-add-error-system-v3 = رمز آچار قورماسیْ تماملانا بیلمه‌دی. سوْنرا گئنه چالیشین.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = سون حساب فعالیتلری
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = داها چوْخ گؤرست
recent-activity-account-create-v2 = حساب دوزدیلدی
recent-activity-account-disable-v2 = حساب دئ‌گوجلندی
recent-activity-account-enable-v2 = حساب گوجلندی
recent-activity-account-login-v2 = حسابا گیریش باشلادیلدی
recent-activity-account-reset-v2 = رمز گئنه‌تنظیمی باشلادیلدی
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = قاییدان ایمیل‌لر تمیزله‌ندی
recent-activity-account-login-failure = حسابا گیریش جهدی باشاریسیز اوْلدو
recent-activity-account-two-factor-added = ایکی آددیملیْ دوْغرولاما گوجلندی
recent-activity-account-two-factor-requested = ایکی آددیملیْ دوْغرولاما ایسته‌نیلدی
recent-activity-account-two-factor-failure = ایکی آددیملیْ دوْغرولاما باشاریسیز اوْلدو
recent-activity-account-two-factor-success = ایکی آددیملیْ دوْغرولاما باشاریلیْ اوْلدو
recent-activity-account-two-factor-removed = ایکی آددیملیْ دوْغرولاما قالدیرلدیْ
recent-activity-account-password-reset-requested = حساب رمز گئنه‌تنظیمی ایسته‌دی
recent-activity-account-password-reset-success = حساب رمز گئنه‌تنظیمی باشاریلیْ اوْلدو
recent-activity-account-recovery-key-added = حساب قئیترمک آچاریْ گوجلندی
recent-activity-account-recovery-key-verification-failure = حساب قئیترمک آچاریْ دوْغرولاماسی باشاریسیز اوْلدو
recent-activity-account-recovery-key-verification-success = حساب قئیترمک آچاریْ دوْغرولاماسی باشاریلیْ اوْلدو
recent-activity-account-recovery-key-removed = حساب قئیترمک آچاریْ قالدیرلدیْ
recent-activity-account-password-added = یئنی رمز آرتیریلدی
recent-activity-account-password-changed = رمز دَییشدیریلدی
recent-activity-account-secondary-email-added = ایکینجی ایمیل آدرسی آرتیریلدی
recent-activity-account-secondary-email-removed = ایکینجی ایمیل آدرسی قالدیرلدیْ
recent-activity-account-emails-swapped = اصلی و ایکینجی ایمیل‌لر یئر دَییشدی
recent-activity-session-destroy = اوتورومدان چیخیلدیْ
recent-activity-account-recovery-phone-send-code = قئیترمک تلفن کوْدو گؤندریلدی
recent-activity-account-recovery-phone-setup-complete = قئیترمک تلفنو قورماسیْ کامل اوْلدو
recent-activity-account-recovery-phone-signin-complete = قئیترمک تلفنو ایله گیریش کامل اوْلدو
recent-activity-account-recovery-phone-signin-failed = قئیترمک تلفنو ایله گیریش باشاریسیز اوْلدو
recent-activity-account-recovery-phone-removed = قئیترمک تلفنو قالدیرلدیْ
recent-activity-account-recovery-codes-replaced = قئیترمک کوْدلاری دَییشدیریلدی
recent-activity-account-recovery-codes-created = قئیترمک کوْدلاری دوزدیلدی
recent-activity-account-recovery-codes-signin-complete = قئیترمک کوْدلاری ایله گیریش کامل اوْلدو
recent-activity-password-reset-otp-sent = رمز گئنه‌تنظیم دوْغرولاما کوْدو گؤندریلدی
recent-activity-password-reset-otp-verified = رمز گئنه‌تنظیم دوْغرولاما کوْدو دوْغرولاندیْ
recent-activity-must-reset-password = رمز گئنه‌تنظیمی لازم
recent-activity-account-recovery-phone-replace-complete = قئیترمک تلفنو دَییشدیریلدی
recent-activity-account-recovery-phone-replace-failure = قئیترمک تلفنو دَییشدیرمه‌سی باشاریسیز اوْلدو
recent-activity-account-two-factor-replace-success = ایکی آددیملیْ دوْغرولاما دَییشدیریلدی
recent-activity-account-two-factor-replace-failure = ایکی آددیملیْ دوْغرولاما دَییشدیرمه‌سی باشاریسیز اوْلدو
recent-activity-account-recovery-phone-setup-failed = قئیترمک تلفنو قورماسیْ باشاریسیز اوْلدو
recent-activity-account-recovery-phone-reset-password-complete = قئیترمک تلفنو ایله رمز گئنه‌تنظیمی کامل اوْلدو
recent-activity-account-recovery-phone-reset-password-failed = قئیترمک تلفنو ایله رمز گئنه‌تنظیمی باشاریسیز اوْلدو
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = حساب دَییشیکلیگی اجازه‌سی ایسته‌نیلدی
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = حساب دَییشیکلیگینه اجازه وئریلدی
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = حساب دَییشیکلیگی اجازه‌سی باشاریسیز اوْلدو
recent-activity-account-passkey-registration-success = رمز آچار آرتیریلدی
recent-activity-account-passkey-registration-failure = رمز آچارن گیرمه‌سی باشاریسیز اوْلدو
recent-activity-account-passkey-removed = رمز آچار قالدیرلدیْ
recent-activity-account-passkey-authentication-success = رمز آچار ایله گیریش کامل اوْلدو
recent-activity-account-passkey-authentication-failure = رمز آچار ایله گیریش باشاریسیز اوْلدو
recent-activity-account-passwordless-login-otp-sent = رمزسیز گیریش کوْدو گؤندریلدی
recent-activity-account-passwordless-login-otp-failed = رمزسیز گیریش کوْدو باشاریسیز اوْلدو
recent-activity-account-passwordless-login-otp-verified = رمزسیز گیریش کوْدو دوْغرولاندیْ
recent-activity-account-passwordless-registration-complete = رمزسیز حساب آدیازما کامل اوْلدو
