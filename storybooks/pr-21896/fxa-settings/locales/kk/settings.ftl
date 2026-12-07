# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Электрондық поштаңызға жаңа код жіберілді.
resend-link-success-banner-heading = Электрондық поштаңызға жаңа сілтеме жіберілді.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Дұрыс жеткізуді қамтамасыз ету үшін контактілеріңізге { $accountsEmail } қосыңыз.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Артқа
button-back-title = Артқа

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Жүктеп алу және жалғастыру
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Кешіріңіз, тіркелгіні қалпына келтіру кілтін жүктеп алу кезінде мәселе орын алды.

## ButtonPasskeySignin

button-passkey-signin = Рұқсат кілтімен кіру
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Қауіпсіз кіру…

## Dark mode toggle

dark-mode-toggle-light = Ашық түсті
dark-mode-toggle-dark = Күңгірт
dark-mode-toggle-system = Жүйелік
dark-mode-toggle-label = Теманы ауыстыру

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Жүктеп алынған
datablock-copy =
    .message = Көшірілді
datablock-print =
    .message = Басып шығарылды

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Код көшіріліп алынды
       *[other] Кодтар көшіріліп алынды
    }
datablock-download-success =
    { $count ->
        [one] Код жүктеліп алынды
       *[other] Кодтар жүктеліп алынды
    }
datablock-print-success =
    { $count ->
        [one] Код басып шығарылды
       *[other] Кодтар басып шығарылды
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Көшірілді

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (шамамен)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (шамамен)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (шамамен)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (шамамен)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Орналасқан жері белгісіз
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $genericOSName } жүйесінде { $browserName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } ({ $deviceName })
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP адресі: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Қай жерде болсаңыз да, { -brand-firefox } алыңыз
firefox-promo-banner-mobile-description = Беттер, бетбелгілер және парольдерді құрылғыларыңыз арасында синхрондаңыз. Сонымен қатар, барлығы қауіпсіз шифрленген күйде қалады.
firefox-promo-banner-mobile-cta = Құрылғыны байланыстыру
firefox-promo-banner-switch-heading = Жылдам ауысу. Оңай орналасу.
firefox-promo-banner-switch-description = { -brand-firefox } ішіне ауысқан кезде, бетбелгілер, парольдер, шолу тарихы және т.б. алып жүре аласыз, осылайша сіз еш кедергісіз шолуды бастай аласыз.
firefox-promo-banner-switch-cta = { -brand-firefox } ішіне ауысу

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Төменгі колонтитул
# Link to the Mozilla accounts help site
footer-help-link = Көмек
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Тіл және тема
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Тіл
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Тема
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Тема

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Пароль
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Парольді қайталау
form-password-with-inline-criteria-signup-submit-button = Тіркелгіні жасау
form-password-with-inline-criteria-reset-new-password =
    .label = Жаңа пароль
form-password-with-inline-criteria-confirm-password =
    .label = Парольді растау
form-password-with-inline-criteria-reset-submit-button = Жаңа парольді жасау
form-password-with-inline-criteria-old-password-label =
    .label = Ескі пароль
form-password-with-inline-criteria-change-password-submit-button = Парольді өзгерту
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Пароль
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Парольді қайталау
form-password-with-inline-criteria-set-password-submit-button = Синхрондауды бастау
form-password-with-inline-criteria-match-error = Парольдер өзара сәйкес келмейді!
form-password-with-inline-criteria-sr-too-short-message = Пароль кемінде 8 таңбадан тұруы керек.
form-password-with-inline-criteria-sr-not-email-message = Пароль ішінде сіздің эл. пошта адресіңіз болмауы керек.
form-password-with-inline-criteria-sr-not-common-message = Пароль жиі қолданылатын пароль болмауы керек.
form-password-with-inline-criteria-sr-requirements-met = Енгізілген пароль парольдерге қойылатын барлық шарттарға сай келеді.
form-password-with-inline-criteria-sr-passwords-match = Енгізілген парольдер өзара сәйкес келеді.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Бұл өріс міндетті түрде керек

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Жалғастыру үшін { $codeLength } цифрдан тұратын кодты енгізіңіз
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Жалғастыру үшін { $codeLength } таңбадан тұратын кодты енгізіңіз
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } тіркелгіні қалпына келтіру кілті
get-data-trio-title-backup-verification-codes = Сақтық аутентификация кодтары
get-data-trio-download-2 =
    .aria-label = Жүктеп алу
    .title = Жүктеп алу
get-data-trio-copy-2 =
    .aria-label = Көшіріп алу
    .title = Көшіріп алу
get-data-trio-print-2 =
    .aria-label = Баспаға шығару
    .title = Баспаға шығару

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Ескерту
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Назар аударыңыз
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Ескерту
authenticator-app-aria-label =
    .aria-label = Аутентификация қолданбасы
backup-codes-icon-aria-label-v2 =
    .aria-label = Сақтық аутентификация кодтары іске қосылған
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Сақтық аутентификация кодтары сөндірілген
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Қалпына келтіру SMS іске қосылған
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Қалпына келтіру SMS сөндірілген
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Канада туы
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Жалауша
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Сәтті
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Іске қосылған
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Оң жаққа шеврон
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Хабарламаны жабу
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Код
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Түзету
error-icon-aria-label =
    .aria-label = Қате
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Ақпарат
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = АҚШ туы
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Жүктелу
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Рұқсат кілті
hearts-broken-image-aria-label =
    .aria-label = Компьютер мен ұялы телефон және әрқайсысында жаралы жүректің суреті
hearts-verified-image-aria-label =
    .aria-label = Компьютер, ұялы телефон және планшет және әрқайсысында жаралы жүректің суреті
signin-recovery-code-image-description =
    .aria-label = Жасырын мәтіні бар құжат.
signin-totp-code-image-label =
    .aria-label = Жасырын 6 цифрлық коды бар құрылғы.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Тіркелгіні қалпына келтіру кілтін бейнелейтін сурет.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Тіркелгіні қалпына келтіру кілтін бейнелейтін сурет.
password-image-aria-label =
    .aria-label = Парольді теруді көрсететін сурет.
lightbulb-aria-label =
    .aria-label = Сақтау туралы кеңес жасауды бейнелейтін сурет.
email-code-image-aria-label =
    .aria-label = Коды бар электрондық поштаны көрсетуге арналған иллюстрация.
recovery-phone-image-description =
    .aria-label = Мәтіндік хабарлама арқылы кодты қабылдайтын мобильді құрылғы.
recovery-phone-code-image-description =
    .aria-label = Мобильді құрылғыда алынған код.
backup-recovery-phone-image-aria-label =
    .aria-label = SMS мәтіндік хабарлама мүмкіндіктері бар мобильді құрылғы
backup-authentication-codes-image-aria-label =
    .aria-label = Кодтары бар құрылғы экраны
sync-clouds-image-aria-label =
    .aria-label = Синхрондау белгішесі бар бұлттар
confetti-falling-image-aria-label =
    .aria-label = Анимациялық құлап жатқан конфетти
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } терезесінде VPN белсенді екенін білдіретін жасыл құсбелгісі бар дөңгелек белгіше және «VPN» жазуы көрсетілген.
sync-devices-image-aria-label =
    .aria-label = Жұмыс үстелінің браузер терезесі және ұялы телефон, екеуі де синхрондалған, жанында { -brand-firefox } тұмары бар
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } логотипі
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Парольдің сәтті өзгертілгенін көрсететін иллюстрация.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Сіз { -brand-firefox } ішіне кірдіңіз.
inline-recovery-key-setup-create-header = Тіркелгіңізді қорғаңыз
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Деректеріңізді қорғауға бір минутыңыз бар ма?
inline-recovery-key-setup-info = Парольді ұмытып қалсаңыз, синхрондалған шолу деректерін қалпына келтіру мүмкіндігін беретін тіркелгіні қалпына келтіру кілтін жасаңыз.
inline-recovery-key-setup-start-button = Тіркелгіні қалпына келтіру кілтін жасау
inline-recovery-key-setup-later-button = Кейінірек жасау

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Парольді жасыру
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Парольді көрсету
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Сіздің пароліңіз ағымдағы уақытта экранда көрініп тұр.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Сіздің пароліңіз ағымдағы уақытта жасырын болып тұр.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Сіздің пароліңіз енді экранда көрініп тұр.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Сіздің пароліңіз енді жасырын болып тұр.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Елді таңдаңыз
input-phone-number-enter-number = Телефон нөмірін енгізіңіз
input-phone-number-country-united-states = АҚШ
input-phone-number-country-canada = Канада

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Парольді тастау сілтемесі зақымдалған
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Растау сілтемесі зақымдалған
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Сілтеме зақымдалған
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Сілтеме зақымдалғандығы туралы хабарлау
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Сіз шерткен сілтемеде бірнеше таңба жоқ, және оны сіздің эл. пошта клиентіңіз зақымдаған мүмкін. Адресті тиянақты көшіріп алып, қайталап көріңіз.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Жаңа сілтемені алу

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Пароліңіз есіңізде ме?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Қол жеткізу кілтіңіз бар ма немесе пароліңіз есіңізде ме?
# link navigates to the sign in page
remember-password-signin-link = Кіру

## Locale Toggle Component

locale-toggle-select-label = Тілді таңдау
locale-toggle-browser-default = Үнсіз келісім бойынша браузер
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Жарамсыз сұраным
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Қате сұрау

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Жұптауды қолданбада аяқтаңыз
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Бұл бетті жабу
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = <b>Қолданба мәзірін</b> шертіңіз
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Кіріңіз</b>, содан кейін кодты сканерлеңіз
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Көбірек білу

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Басқа сайттарда пайдаланбаған күшті парольдң таңдаңыз. Оның қауіпсіздік талаптарына сәйкес келетініне көз жеткізіңіз:
password-strength-short-instruction = Қатаң парольді таңдаңыз:
password-strength-inline-min-length = Кемінде 8 таңба
password-strength-inline-not-email = Сіздің эл. пошта адресіңіз емес
password-strength-inline-not-common = Жиі қолданылатын пароль емес
password-strength-inline-confirmed-must-match = Растау жаңа парольге сәйкес келеді
password-strength-inline-passwords-match = Парольдер өзара сәйкес келеді

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Сіздің телефоныңыз. Сіздің ережелеріңіз.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Қайда барсаңыз да, тоқтаған жеріңізден жалғастырыңыз
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Сіздің браузер беттеріңіз және т.б., телефоныңызда қолжетімді
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Сіз сенетін браузер, телефоныңызда
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Дәл сол { -brand-firefox }. Басқа экранда.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Сіздің жекелігіңіз осында тоқтап қалмауы керек
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Шолуыңыздың көбірек бөлігін өзіңізге қалдырыңыз
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Телефоныңыз азырақ шу қолдануы мүмкін
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Шолудың тыныш жолы өзіңізбен бірге
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Мобильді қосымшаны жүктеп алу үшін сканерлеңіз
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = { -brand-firefox } мобильді қолданбасын жүктеу үшін QR коды. Телефоныңыздың камерасын сканерлеу үшін экранның төменгі оң жақ бұрышына бағыттаңыз.

## Notification Promo Banner component

account-recovery-notification-cta = Жасау
account-recovery-notification-header-value = Пароліңізді ұмытып қалсаңыз, деректеріңізді жоғалтпаңыз
account-recovery-notification-header-description = Парольді ұмытып қалсаңыз, синхрондалған шолу деректерін қалпына келтіру үшін тіркелгіні қалпына келтіру кілтін жасаңыз.
recovery-phone-promo-cta = Қалпына келтіру телефонын қосу
recovery-phone-promo-heading = Қалпына келтіру телефон нөмірімен тіркелгіңізге қосымша қорғаныс қосыңыз
recovery-phone-promo-description = Енді екі сатылы аутентификация қолданбасын пайдалана алмасаңыз, SMS арқылы бір реттік парольмен кіре аласыз.
recovery-phone-promo-info-link = Қалпына келтіру және SIM картаны ауыстыру қаупі туралы көбірек біліңіз
promo-banner-dismiss-button =
    .aria-label = Баннерді жабу

## Ready component

ready-complete-set-up-instruction = Баптауды аяқтау үшін басқа { -brand-firefox } құрылғыларыңызда жаңа парольді енгізіңіз.
manage-your-account-button = Тіркелгіні басқару
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Сіз енді { $serviceName } қолдануға дайынсыз
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Сіз енді тіркелгі параметрлерін пайдалануға дайынсыз
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Сіздің тіркелгіңіз дайын!
ready-continue = Жалғастыру
sign-in-complete-header = Кіру расталды
sign-up-complete-header = Тіркелгі расталды
primary-email-verified-header = Біріншілік эл. пошта адресі расталды
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Кіру расталды
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Тіркелгі расталды
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Біріншілік эл. пошта адресі расталды

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Кілтіңізді сақтайтын орындар:
flow-recovery-key-download-storage-ideas-folder-v2 = Қауіпсіз құрылғыдағы бума
flow-recovery-key-download-storage-ideas-cloud = Сенімді бұлттық қойма
flow-recovery-key-download-storage-ideas-print-v2 = Басылған физикалық көшірме
flow-recovery-key-download-storage-ideas-pwd-manager = Парольдер басқарушысы

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Кілтті табуға көмектесу үшін кеңес қосу
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Бұл кеңес тіркелгіңізді қалпына келтіру кілтін қайда сақтағаныңызды есте сақтауға көмектеседі. Біз оны деректерді қалпына келтіру үшін парольді қалпына келтіру кезінде көрсете аламыз.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Кеңес енгізіңіз (міндетті емес)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Аяқтау
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Кеңес 255 таңбадан аз болуы тиіс.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Кеңесте қауіпті юникод таңбалары болмауы керек. Тек әріптерге, сандарға, тыныс белгілеріне және белгілерге рұқсат етіледі.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Ескерту
password-reset-chevron-expanded = Ескертуді бүктеу
password-reset-chevron-collapsed = Ескертуді ашу
password-reset-warning-review-sign-in-options = Браузер деректерін сақтау үшін кіру опцияларын қарап шығу
password-reset-warning-have-key = Тіркелгіні қалпына келтіру кілтіңіз бар ма?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Оны пароліңізді қалпына келтіру және деректеріңізді сақтау үшін пайдаланыңыз
password-reset-warning-signed-in-device = Басқа құрылғыда әлі де кіріп тұрсыз ба?
password-reset-warning-signed-in-device-description = Сіздің браузер деректеріңіз қолжетімді болуы мүмкін. Пароліңізді қалпына келтіріп, деректеріңізді қалпына келтіру және синхрондау үшін сол құрылғыда жүйеге кіріңіз.
password-reset-warning-restore-data-link = Жүйеге кірген құрылғыдан браузер деректерін қалай қалпына келтіру керектігін білу
password-reset-warning-new-device = Жаңа құрылғыны пайдаланып жатырсыз, бірақ ескі құрылғыңызға қол жеткізе алмайсыз ба?
password-reset-warning-new-device-description = Пароліңзіді қалпына келтіргеннен кейін, { -brand-firefox } серверлеріндегі шифрленген браузер деректері бұл құрылғыда қолжетімді болмайды.

## Alert Bar

alert-bar-close-message = Хабарламаны жабу

## User's avatar

avatar-your-avatar =
    .alt = Сіздің аватарыңыз
avatar-default-avatar =
    .alt = Әдепкі аватар

##

bento-menu-title-3 = { -brand-mozilla } өнімдері
bento-menu-tagline = Жекелігіңізді қорғайтын басқа да { -brand-mozilla } өнімдері
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Компьютер үшін { -brand-firefox } браузері
bento-menu-firefox-mobile = Мобильді { -brand-firefox } браузері
bento-menu-made-by-mozilla = { -brand-mozilla } жасаған

## Connect another device promo

connect-another-fx-mobile = { -brand-firefox } өнімін телефон немесе планшетіңізге алыңыз
connect-another-find-fx-mobile-2 = { -brand-firefox } өнімін { -google-play } және { -app-store } ішінен табыңыз.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = { -brand-firefox } қолданбасын { -google-play } ішінен жүктеп алыңыз
connect-another-app-store-image-3 =
    .alt = { -brand-firefox } қолданбасын { -app-store } ішінен жүктеп алыңыз

## Connected services section

cs-heading = Байланыстырылған қызметтер
cs-description = Сіз пайдаланып жатқан және кірген барлық нәрсе.
cs-cannot-refresh =
    Кешіріңіз, байланысқан қызметтер тізімін жаңарту кезінде
    мәселе туындады.
cs-cannot-disconnect = Клиент табылмады, ажырату мүмкін емес
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = { $service } жүйесінен шықтыңыз
cs-refresh-button =
    .title = Байланыстырылған қызметтерді жаңарту
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Құрылғыны байланыстыру
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Жоқ немесе қайталанған элемент?
cs-disconnect-sync-heading = Синхрондаумен байланысты үзу

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Сіздің шолу деректеріңіз <span>{ $device }</span> ішінде қала береді,
    бірақ, енді тіркелгіңізбен синхрондалмайтын болады.
cs-disconnect-sync-reason-3 = <span>{ $device }</span> құрылғысын ажыратудың негізгі себебі неде?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Бұл құрылғы:
cs-disconnect-sync-opt-suspicious = Күмәнді
cs-disconnect-sync-opt-lost = Жоғалған немесе ұрланған
cs-disconnect-sync-opt-old = Ескі немесе ауыстырылды
cs-disconnect-sync-opt-duplicate = Көшірме
cs-disconnect-sync-opt-not-say = Айтпауды қалаймын

##

cs-disconnect-advice-confirm = Жақсы, түсіндім
cs-disconnect-lost-advice-heading = Жоғалған немесе ұрланған құрылғы ажыратылған
cs-disconnect-lost-advice-content-3 = Құрылғы жоғалған немесе ұрланғандықтан, ақпаратыңызды қауіпсіз сақтау үшін тіркелгі параметрлерінде { -product-mozilla-account } паролін өзгертуіңіз керек. Сондай-ақ, деректеріңізді қашықтан өшіру туралы құрылғы өндірушісінен ақпаратты іздеуіңіз керек.
cs-disconnect-suspicious-advice-heading = Күмәнді құрылғы ажыратылды
cs-disconnect-suspicious-advice-content-2 =
    Егер ажыратылған құрылғы шынымен де күмәнді болса, ақпаратыңызды қауіпсіз сақтау үшін тіркелгі параметрлерінде { -product-mozilla-account }
    паролін өзгертуіңіз керек. Сондай-ақ адрес жолағына about:logins деп теру арқылы { -brand-firefox } ішінде сақталған кез келген басқа парольдерді де өзгертуіңіз керек.
cs-sign-out-button = Шығу

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox } құрамындағы VPN

## Data collection section

dc-heading = Деректерді жинау және қолдану
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } браузері
dc-subheader-content-2 = { -product-mozilla-accounts } үшін техникалық және өзара әрекеттесу деректерін { -brand-mozilla } адресіне жіберуге рұқсат беру.
dc-subheader-ff-content = { -brand-firefox } браузерінің техникалық және өзара әрекеттесу деректерінің параметрлерін қарап шығу немесе жаңарту үшін { -brand-firefox } баптауларын ашып, Жекелік және қауіпсіздік бөліміне өтіңіз.
dc-opt-out-success-2 = Бас тарту сәтті болды. { -product-mozilla-accounts } техникалық немесе өзара әрекеттесу деректерін { -brand-mozilla } адресіне жібермейтін болады.
dc-opt-in-success-2 = Рахмет! Бұл деректермен бөлісу { -product-mozilla-accounts } қызметін жақсартуға көмектеседі.
dc-opt-in-out-error-2 = Кешіріңіз, деректерді жинау параметрін өзгерту кезінде мәселе орын алды
dc-learn-more = Көбірек білу

## Synced data row

dc-subheader-synced-data = Синхрондалған деректер
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = { -brand-mozilla } серверлерінде сақталған синхрондалған деректерді өшіру. Бұл құрылғыларыңыздағы деректерді автоматты түрде өшірмейді немесе синхрондауды сөндірмейді. Бұл құрылғыда синхрондалатын деректерді басқару үшін, { -brand-firefox } баптауларындағы <accountSettingsLink>Тіркелгі және синхрондау</accountSettingsLink> бөліміне өтіңіз.
dc-synced-data-delete-button = Синхрондалған деректерді өшіру
drop-down-menu-title-2 = { -product-mozilla-account } мәзірі
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Кім ретінде кірген
drop-down-menu-sign-out = Шығу
drop-down-menu-sign-out-error-2 = Кешіріңіз, жүйеден шығу кезінде мәселе туындады

## Flow Container

flow-container-back = Артқа

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Қадам 1, барлығы 2
delete-sync-data-confirm-pwd-heading = Қауіпсіздік үшін пароліңізді қайта енгізіңіз
delete-sync-data-confirm-pwd-input-label = Пароліңізді енгізіңіз
delete-sync-data-confirm-pwd-submit-button = Жалғастыру

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Қадам 2, барлығы 2
delete-sync-data-heading = Синхрондалған деректерді өшіру керек пе?
delete-sync-data-content = Бұл синхрондалған деректеріңізді құрылғыларыңыздан емес, { -brand-mozilla } серверлерінен өшіреді. Егер синхрондау іске қосулы болса, деректеріңіз { -brand-mozilla } серверлеріне қайта синхрондалады. Синхрондау сіз кірген кез келген жерде жалғасады.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (осы құрылғы)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Белгісіз құрылғы
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Синхрондауды тоқтату үшін жүйеден шығыңыз
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Шығу
delete-sync-data-cancel = Бас тарту
delete-sync-data-delete = Өшіру
delete-sync-data-delete-and-sign-out = Өшіру және шығу

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Қауіпсіздік үшін пароліңізді қайта енгізіңіз
flow-recovery-key-confirm-pwd-input-label = Пароліңізді енгізіңіз
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Тіркелгіні қалпына келтіру кілтін жасау
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Тіркелгіні қалпына келтірудің жаңа кілтін жасау

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Тіркелгіні қалпына келтіру кілті жасалды — Қазір жүктеп алыңыз және сақтаңыз
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Бұл кілт парольді ұмытып қалсаңыз, деректерді қалпына келтіруге мүмкіндік береді. Оны қазір жүктеп алып, есіңізде қалатын жерде сақтаңыз — бұл бетке кейінірек орала алмайсыз.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Жүктеп алмай жалғастыру

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Тіркелгіні қалпына келтіру кілті жасалды

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Парольді ұмытып қалған жағдайы үшін тіркелгіні қалпына келтіру кілтін жасаңыз
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Тіркелгіңізді қалпына келтіру кілтін өзгерту
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Біз шолу деректерін шифрлейміз –– парольдер, бетбелгілер және т.б. Бұл жекелік үшін тамаша, бірақ, парольді ұмытып қалсаңыз, деректеріңізді жоғалтуыңыз мүмкін.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Сондықтан тіркелгіні қалпына келтіру кілтін жасау өте маңызды –– оны деректеріңізді қалпына келтіру үшін пайдалануға болады.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Бастау
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Бас тарту

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Аутентификатор қолданбаңызға қосылу
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>1-қадам:</strong> Duo немесе Google Authenticator сияқты кез келген аутентификация қолданбасын пайдаланып, осы QR кодын сканерлеңіз.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Екі сатылы аутентификацияны орнатуға арналған QR коды. Оны сканерлеңіз немесе құпия кілтті орнату үшін «QR кодын сканерлеу мүмкін емес пе?» таңдаңыз.
flow-setup-2fa-cant-scan-qr-button = QR кодын сканерлеу мүмкін емес пе?
flow-setup-2fa-manual-key-heading = Кодты қолмен енгізу
flow-setup-2fa-manual-key-instruction = <strong>1-қадам:</strong> Бұл кодты қалаған аутентификация қолданбаңызға енгізіңіз.
flow-setup-2fa-scan-qr-instead-button = Оның орнына QR кодын сканерлеу керек пе?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Аутентификатор қолданбалары туралы көбірек білу
flow-setup-2fa-button = Жалғастыру
flow-setup-2fa-step-2-instruction = <strong>2-қадам:</strong> Аутентификация қолданбасынан кодты енгізіңіз.
flow-setup-2fa-input-label = 6-цифрлық кодты енгізіңіз
flow-setup-2fa-code-error = Жарамсыз немесе мерзімі өткен код. Аутентификация қолданбасын тексеріп, қайталап көріңіз.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Қалпына келтіру тәсілін таңдаңыз
flow-setup-2fa-backup-choice-description = Бұл мобильді құрылғыңызға немесе аутентификация қолданбасына қол жеткізу мүмкін емес кезде жүйеге кіруге мүмкіндік береді.
flow-setup-2fa-backup-choice-phone-title = Қалпына келтіру телефоны
flow-setup-2fa-backup-choice-phone-badge = Ең оңай
flow-setup-2fa-backup-choice-phone-info = Қалпына келтіру кодын SMS арқылы алу. Қазіргі уақытта АҚШ пен Канадада қолжетімді.
flow-setup-2fa-backup-choice-code-title = Сақтық аутентификация кодтары
flow-setup-2fa-backup-choice-code-badge = Ең қауіпсіз
flow-setup-2fa-backup-choice-code-info = Бір рет қолданылатын аутентификация кодтарын жасауз және сақтау.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Қалпына келтіру және SIM картаны ауыстыру қаупі туралы біліңіз

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Сақтық көшірме аутентификация кодын енгізіңіз
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Кодтарды сақтағаныңызды растау үшін біреуін енгізіңіз. Бұл кодтарсыз аутентификация қолданбасы болмаса, жүйеге кіре алмауыңыз мүмкін.
flow-setup-2fa-backup-code-confirm-code-input = 10-таңбалы кодты енгізіңіз
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Дайын

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Сақтық аутентификация кодтарын сақтау
flow-setup-2fa-backup-code-dl-save-these-codes = Оларды есте сақтайтын жерде сақтаңыз. Егер сізде аутентификация қолданбасына кіру мүмкіндігі болмаса, кіру үшін біреуін енгізу қажет болады.
flow-setup-2fa-backup-code-dl-button-continue = Жалғастыру

##

flow-setup-2fa-inline-complete-success-banner = Екі қадамды аутентификация іске қосылды
flow-setup-2fa-inline-complete-success-banner-description = Барлық қосылған құрылғыларыңызды қорғау үшін, осы тіркелгіні пайдаланып жатқан барлық жерде жүйеден шығып, жаңа екі сатылы аутентификацияны пайдаланып қайта кіруіңіз керек.
flow-setup-2fa-inline-complete-backup-code = Сақтық көшірме аутентификация кодтары
flow-setup-2fa-inline-complete-backup-phone = Қалпына келтіру телефоны
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } код қалды
       *[other] { $count } код қалды
    }
flow-setup-2fa-inline-complete-backup-code-description = Мобильді құрылғыны немесе аутентификация қолданбасымен кіре алмасаңыз, бұл - қалпына келтірудің ең қауіпсіз әдісі.
flow-setup-2fa-inline-complete-backup-phone-description = Аутентификация қолданбасымен кіре алмасаңыз, бұл - қалпына келтірудің ең қауіпсіз әдісі.
flow-setup-2fa-inline-complete-learn-more-link = Бұл сіздің тіркелгіңізді қалай қорғайды
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = { $serviceName } қызметіне жалғастыру
flow-setup-2fa-prompt-heading = Екі қадамды аутентификацияны орнату
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } тіркелгіңіздің қауіпсіздігін қамтамасыз ету үшін екі сатылы аутентификацияны орнатуды талап етеді.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Рұқсат кілтімен кіру сәтті орындалды
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } сонымен қатар { -product-mozilla-account } үшін екі сатылы аутентификацияны қажет етеді. Баптағаннан кейін, рұқсат кілтімен кірген кезде ол енді қажет болмайды.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Жалғастыру үшін <authenticationAppsLink>осы аутентификация қолданбаларының</authenticationAppsLink> кез келгенін пайдалана аласыз.
flow-setup-2fa-prompt-continue-button = Жалғастыру

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Растау кодын енгізіңіз
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = <span>{ $phoneNumber }</span> нөміріне 6-таңбалы код SMS арқылы жіберілді. Бұл кодтың жарамдылық мерзімі 5 минуттан кейін аяқталады.
flow-setup-phone-confirm-code-input-label = 6-цифрлық кодты енгізіңіз
flow-setup-phone-confirm-code-button = Растау
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Кодтың мерзімі бітті ме?
flow-setup-phone-confirm-code-resend-code-button = Кодты қайта жіберу
flow-setup-phone-confirm-code-resend-code-success = Код жіберілді
flow-setup-phone-confirm-code-success-message-v2 = Қалпына келтіру телефоны қосылды
flow-change-phone-confirm-code-success-message = Қалпына келтіру телефоны өзгертілді
flow-setup-phone-submit-number-heading = Телефон нөміріңізді растаңыз
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Нөміріңізді растау үшін керек кодты { -brand-mozilla } нөмірінен жіберілген SMS хабарламамен аласыз. Бұл кодты ешкіммен бөліспеңіз.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Қалпына келтіру телефоны тек АҚШ пен Канадада қолжетімді. VoIP нөмірлері мен телефон маскаларын пайдалану ұсынылмайды.
flow-setup-phone-submit-number-legal = Нөміріңізді беру арқылы сіз оны тек тіркелгіңізді растау үшін SMS арқылы жібере алуымыз үшін сақтауға келісесіз. Хабарлама және деректер тарифтері қолданылуы мүмкін.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Код жіберу

## HeaderLockup component, the header in account settings

header-menu-open = Мәзірді жабу
header-menu-closed = Сайттың навигация мәзірі
header-back-to-top-link =
    .title = Жоғарыға оралу
header-back-to-settings-link =
    .title = { -product-mozilla-account } баптауларына оралу
header-title-2 = { -product-mozilla-account }
header-help = Көмек

## Linked Accounts section

la-heading = Байланыстырылған тіркелгілер
la-description = Сіз келесі тіркелгілерге рұқсат бердіңіз.
la-unlink-button = Байланысты үзу
la-unlink-account-button = Байланысты үзу
la-set-password-button = Парольді орнату
la-unlink-heading = Үшінші жақ тіркелгісімен байланысты үзу
la-unlink-content-3 = Тіркелгі байланысын шынымен үзгіңіз келе ме? Тіркелгіні өшіру сізді қосылған қызметтерден автоматты түрде шығармайды. Ол үшін "Байланыстырылған қызметтер" бөлімінен қолмен шығу керек.
la-unlink-content-4 = Тіркелгі байланысын ажырату алдында парольді орнату керек. Тіркелгіңізді ажыратқаннан кейін жүйеге парольсіз кіру мүмкін болмайды.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Жабу
modal-cancel-button = Бас тарту
modal-default-confirm-button = Растау

## ModalMfaProtected

modal-mfa-protected-title = Растау кодын енгізіңіз
modal-mfa-protected-subtitle = Тіркелгі ақпаратыңызды өзгертіп жатқан адам өзіңіз екеніңізге көз жеткізуге көмектесіңіз
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] <email>{ $email }</email> адресіне жіберілген кодты { $expirationTime } минут ішінде енгізіңіз.
       *[other] <email>{ $email }</email> адресіне жіберілген кодты { $expirationTime } минут ішінде енгізіңіз.
    }
modal-mfa-protected-input-label = 6-цифрлық кодты енгізіңіз
modal-mfa-protected-cancel-button = Бас тарту
modal-mfa-protected-confirm-button = Растау
modal-mfa-protected-code-expired = Кодтың мерзімі бітті ме?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Жаңа кодты эл. поштамен жіберу.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Құрылғыңыздың сағаты қате. Құрылғының күні мен уақытын түзетіп, қайта көріңіз.

## Modal Verify Session

mvs-verify-your-email-2 = Эл. пошта адресіңізді растаңыз
mvs-enter-verification-code-2 = Растау кодын енгізіңіз
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = <email>{ $email }</email> адресіне жіберілген растау кодын 5 минут ішінде енгізіңіз.
msv-cancel-button = Бас тарту
msv-submit-button-2 = Растау

## Settings Nav

nav-settings = Баптаулар
nav-profile = Профиль
nav-security = Қауіпсіздік
nav-connected-services = Байланыстырылған қызметтер
nav-data-collection = Деректерді жинау және қолдану
nav-paid-subs = Ақылы жазылулар
nav-email-prefs = Эл. пошта баптаулары

## Page2faChange

page-2fa-change-title = Екі қадамды аутентификацияны өзгерту
page-2fa-change-success = Екі қадамды аутентификация жаңартылды
page-2fa-change-success-additional-message = Барлық қосылған құрылғыларыңызды қорғау үшін, осы тіркелгіні пайдаланып жатқан барлық жерде жүйеден шығып, жаңа екі сатылы аутентификацияны пайдаланып қайта кіруіңіз керек.
page-2fa-change-totpinfo-error = Екі сатылы аутентификация қолданбасын ауыстыру кезінде қате орын алды. Кейінірек қайталап көріңіз.
page-2fa-change-qr-instruction = <strong>1-қадам:</strong> Duo немесе Google Authenticator сияқты кез келген аутентификация қолданбасын пайдаланып, осы QR кодын сканерлеңіз. Бұл жаңа қосылым жасайды, ескі қосылымдар енді жұмыс істемейді.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Сақтық көшірме аутентификация кодтары
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Сақтық көшірме аутентификация кодтарын ауыстыру кезінде мәселе орын алды
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Сақтық көшірме аутентификация кодтарын жасау кезінде мәселе орын алды
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Сақтық аутентификация кодтары жаңартылды
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Сақтық көшірме аутентификация кодтары жасалды
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Оларды есте сақтайтын жерде сақтаңыз. Келесі қадамды аяқтағаннан кейін ескі кодтарыңыз алмастырылады.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Кодтардың бірін енгізіп, оларды сақтағаныңызды растаңыз. Бұл қадамды аяқтаған соң, бұрынғы сақтық көшірме аутентификация кодтарыңыз сөндіріледі.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Жарамсыз сақтық көшірме аутентификация коды

## Page2faSetup

page-2fa-setup-title = Екі қадамды аутентификация
page-2fa-setup-totpinfo-error = Екі сатылы аутентификацияны орнату кезінде қате пайда болды. Кейінірек қайталап көріңіз.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Бұл код дұрыс емес. Қайталап көріңіз.
page-2fa-setup-success = Екі қадамды аутентификация іске қосылды
page-2fa-setup-success-additional-message = Барлық қосылған құрылғыларыңызды қорғау үшін, осы тіркелгіні пайдаланып жатқан барлық жерде жүйеден шығып, екі сатылы аутентификацияны пайдаланып қайта кіруіңіз керек.

## Avatar change page

avatar-page-title =
    .title = Профиль суреті
avatar-page-add-photo = Фото қосу
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Фото түсіру
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Фото өшіру
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Фото қайта түсіру
avatar-page-cancel-button = Бас тарту
avatar-page-save-button = Сақтау
avatar-page-saving-button = Сақтау…
avatar-page-zoom-out-button =
    .title = Кішірейту
avatar-page-zoom-in-button =
    .title = Үлкейту
avatar-page-rotate-button =
    .title = Бұру
avatar-page-camera-error = Камераны іске қосу мүмкін емес
avatar-page-new-avatar =
    .alt = жаңа профиль суреті
avatar-page-file-upload-error-3 = Профиль суретіңізді жүктеп салу кезінде мәселе орын алды
avatar-page-delete-error-3 = Профиль суретіңізді өшіру кезінде мәселе орын алды
avatar-page-image-too-large-error-2 = Сурет файлының өлшемі жүктеп жіберу үшін тым үлкен.

## Password change page

pw-change-header =
    .title = Парольді өзгерту
pw-8-chars = Кемінде 8 таңба
pw-not-email = Сіздің эл. пошта адресіңіз емес
pw-change-must-match = Жаңа пароль растауға сәйкес келеді
pw-commonly-used = Жиі қолданылатын пароль емес
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Қауіпсіз болыңыз — парольдерді қайта қолданбаңыз. <linkExternal>Мықты парольдерді жасау</linkExternal> бойынша қосымша кеңестерді қараңыз.
pw-change-cancel-button = Бас тарту
pw-change-save-button = Сақтау
pw-change-forgot-password-link = Пароліңізді ұмыттыңыз ба?
pw-change-current-password =
    .label = Ағымдағы парольді енгізіңіз
pw-change-new-password =
    .label = Жаңа парольді енгізіңіз
pw-change-confirm-password =
    .label = Жаңа парольді растау
pw-change-success-alert-2 = Пароль жаңартылды

## Password create page

pw-create-header =
    .title = Парольді жасау
pw-create-success-alert-2 = Пароль орнатылды
pw-create-error-2 = Кешіріңіз, пароліңізді орнату кезінде мәселе туындады

## Delete account page

delete-account-header =
    .title = Тіркелгіні өшіру
delete-account-step-1-2 = Қадам 1, барлығы 2
delete-account-step-2-2 = Қадам 2, барлығы 2
delete-account-confirm-title-4 = Сіз өзіңіздің { -product-mozilla-account } тіркелгіңізді интернетте қауіпсіздік пен өнімділікті қамтамасыз ететін келесі { -brand-mozilla } өнімдерінің немесе қызметтерінің біріне немесе бірнешеуіне қосқан болуыңыз мүмкін:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox } деректерін синхрондау
delete-account-product-firefox-addons = { -brand-firefox } қосымшалары
delete-account-acknowledge = Тіркелгіңізді өшіру кезінде мынаны растаңыз:
delete-account-chk-box-1-v4 =
    .label = Сіздегі барлық ақылы жазылымдар тоқтатылады
delete-account-chk-box-2 =
    .label = { -brand-mozilla }өнімдерінде сақталған ақпаратты және мүмкіндіктерді жоғалтуыңыз мүмкін
delete-account-chk-box-3 =
    .label = Осы электрондық пошта арқылы қайта белсендіру сақталған ақпаратты қалпына келтірмеуі мүмкін
delete-account-chk-box-4 =
    .label = Сіз addons.mozilla.org сайтына жарияланған кез келген кеңейтулер мен темалар өшіріледі
delete-account-continue-button = Жалғастыру
delete-account-delete-button-passwordless = Тіркелгіні өшіру
delete-account-password-input =
    .label = Парольді енгізіңіз
delete-account-cancel-button = Бас тарту
delete-account-delete-button-2 = Өшіру

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Синхрондалған деректерді өшіру
delete-sync-data-back-button-title = Баптауларға оралу
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Сіздің синхрондалған деректеріңіз { -brand-mozilla } серверлерінен өшірілді.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Сіздің синхрондалған деректеріңіз { -brand-mozilla } серверлерінен өшірілді. Деректер сіз әлі кірген кез келген жерде синхрондалады.
delete-sync-data-error = Сіздің синхрондалған деректеріңізді { -brand-mozilla } серверлерінен өшіре алмадық. Кейінірек қайталап көріңіз.
delete-sync-data-sign-out-error = Сіздің синхрондалған деректеріңіз { -brand-mozilla } серверлерінен өшірілді. Кейбір құрылғылардан шыға алмадық. Кейінірек қайталап көріңіз.

## Display name page

display-name-page-title =
    .title = Көрсетілетін аты
display-name-input =
    .label = Көрсетілетін атыңызды енгізіңіз
submit-display-name = Сақтау
cancel-display-name = Бас тарту
display-name-update-error-2 = Көрсетілетін атыңызды жаңарту кезінде мәселе туындады
display-name-success-alert-2 = Көрсетілетін атыңыз жаңартылды

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Рұқсат кілті жасалуда…
page-passkey-add-follow-prompts = Құрылғыңыздағы нұсқауларды орындаңыз.
page-passkey-add-cancel = Бас тарту

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Рұқсат кілті жасалды
page-passkey-add-error-system-v2 = Рұқсат кілтіңізді жасау кезінде қате орын алды. Кейінірек қайталап көріңіз.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Тіркелгінің жуырдағы белсенділігі
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Көбірек көрсету
recent-activity-account-create-v2 = Тіркелгі жасалды
recent-activity-account-disable-v2 = Тіркелгі сөндірілді
recent-activity-account-enable-v2 = Тіркелгі іске қосылды
recent-activity-account-login-v2 = Тіркелгіге кіру басталды
recent-activity-account-reset-v2 = Парольді тастау басталды
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Эл. поштаның кері қайтарылуы өшірілді
recent-activity-account-login-failure = Тіркелгіге кіру әрекеті сәтсіз аяқталды
recent-activity-account-two-factor-added = Екі қадамды аутентификация іске қосылды
recent-activity-account-two-factor-requested = Екі қадамды аутентификация сұралды
recent-activity-account-two-factor-failure = Екі қадамды аутентификация сәтсіз аяқталды
recent-activity-account-two-factor-success = Екі қадамды аутентификация сәтті аяқталды
recent-activity-account-two-factor-removed = Екі қадамды аутентификация өшірілді
recent-activity-account-password-reset-requested = Тіркелгі парольді тастауды сұрады
recent-activity-account-password-reset-success = Тіркелгі паролін тастау сәтті аяқталды
recent-activity-account-recovery-key-added = Тіркелгіні қалпына келтіру кілті іске қосылды
recent-activity-account-recovery-key-verification-failure = Тіркелгіні қалпына келтіру кілтін растау сәтсіз аяқталды
recent-activity-account-recovery-key-verification-success = Тіркелгіні қалпына келтіру кілтін растау сәтті аяқталды
recent-activity-account-recovery-key-removed = Тіркелгіні қалпына келтіру кілті өшірілді
recent-activity-account-password-added = Жаңа пароль қосылды
recent-activity-account-password-changed = Пароль өзгертілді
recent-activity-account-secondary-email-added = Екіншілік эл. пошта адресі қосылды
recent-activity-account-secondary-email-removed = Екіншілік эл. пошта адресі өшірілді
recent-activity-account-emails-swapped = Негізгі және екіншілік эл. пошталар өзара ауыстырылды
recent-activity-session-destroy = Сессиядан шықтыңыз
recent-activity-account-recovery-phone-send-code = Қалпына келтіру телефон коды жіберілді
recent-activity-account-recovery-phone-setup-complete = Қалпына келтіру телефонын орнату аяқталды
recent-activity-account-recovery-phone-signin-complete = Қалпына келтіру телефон нөмірімен кіру аяқталды
recent-activity-account-recovery-phone-signin-failed = Қалпына келтіру телефон нөмірімен кіру сәтсіз аяқталды
recent-activity-account-recovery-phone-removed = Қалпына келтіру телефоны өшірілді
recent-activity-account-recovery-codes-replaced = Қалпына келтіру кодтары алмастырылды
recent-activity-account-recovery-codes-created = Қалпына келтіру кодтары жасалды
recent-activity-account-recovery-codes-signin-complete = Қалпына келтіру кодтарымен кіру аяқталды
recent-activity-password-reset-otp-sent = Парольді қалпына келтіруді растау коды жіберілді
recent-activity-password-reset-otp-verified = Парольді қалпына келтіруді растау коды расталды
recent-activity-must-reset-password = Парольді қалпына келтіру қажет
recent-activity-account-recovery-phone-replace-complete = Қалпына келтіру телефоны алмастырылды
recent-activity-account-recovery-phone-replace-failure = Қалпына келтіру телефонын алмастыру сәтсіз аяқталды
recent-activity-account-two-factor-replace-success = Екі қадамды аутентификация алмастырылды
recent-activity-account-two-factor-replace-failure = Екі қадамды аутентификацияны алмастыру сәтсіз аяқталды
recent-activity-account-recovery-phone-setup-failed = Қалпына келтіру телефонын баптау сәтсіз аяқталды
recent-activity-account-recovery-phone-reset-password-complete = Қалпына келтіру телефоны арқылы парольді қалпына келтіру аяқталды
recent-activity-account-recovery-phone-reset-password-failed = Қалпына келтіру телефоны арқылы парольді қалпына келтіру сәтсіз аяқталды
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Тіркелгіні өзгерту авторизациясы сұралды
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Тіркелгіні өзгерту авторизацияланды
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Тіркелгіні өзгерту авторизациясы сәтсіз аяқталды
recent-activity-account-passkey-registration-success = Рұқсат кілті қосылды
recent-activity-account-passkey-registration-failure = Рұқсат кілтін тіркеу сәтсіз аяқталды
recent-activity-account-passkey-removed = Рұқсат кілті өшірілді
recent-activity-account-passkey-authentication-success = Рұқсат кілтімен кіру аяқталды
recent-activity-account-passkey-authentication-failure = Рұқсат кілтімен кіру сәтсіз аяқталды
recent-activity-account-passwordless-login-otp-sent = Парольсіз кіру коды жіберілді
recent-activity-account-passwordless-login-otp-failed = Парольсіз кіру коды сәтсіз аяқталды
recent-activity-account-passwordless-login-otp-verified = Парольсіз кіру коды расталды
recent-activity-account-passwordless-registration-complete = Парольсіз тіркелгіні тіркеу аяқталды
recent-activity-account-recovery-codes-set = Қалпына келтіру кодтары орнатылды
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Рұқсат кілті синхрондау үшін іске қосылды
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Рұқсат кілтімен синхрондауды баптау сәтсіз аяқталды
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Рұқсат кілтінің синхрондауға қол жеткізу мүмкіндігі өшірілді
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Рұқсат кілтінің синхрондауға қол жеткізу мүмкіндігін өшіру сәтсіз аяқталды
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Парольді қалпына келтіруден кейін рұқсат кілтімен синхрондауға қол жеткізу өшірілген
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Тіркелгінің басқа белсенділігі

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Тіркелгіні қалпына келтіру кілті
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Баптауларға оралу

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Қалпына келтіру телефон нөмірін өшіру
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Бұл <strong>{ $formattedFullPhoneNumber }</strong> нөмірін қалпына келтіру телефон нөміріңіз ретінде алып тастайды.
settings-recovery-phone-remove-recommend = Бұл әдісті сақтауды ұсынамыз, себебі бұл сақтық көшірме аутентификация кодтарын сақтаудан оңайырақ.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Оны өшірсеңіз, сақталған сақтық көшірме аутентификация кодтарыңыздың әлі де бар екеніне көз жеткізіңіз. <linkExternal>Қалпына келтіру әдістерін салыстыру</linkExternal>
settings-recovery-phone-remove-button = Телефон нөмірін өшіру
settings-recovery-phone-remove-cancel = Бас тарту
settings-recovery-phone-remove-success = Қалпына келтіру телефоны өшірілді

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Қалпына келтіру телефонын қосу
page-change-recovery-phone = Қалпына келтіру телефонын ауыстыру
page-setup-recovery-phone-back-button-title = Баптауларға оралу
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Телефон нөмірін өзгерту

## Add secondary email page

add-secondary-email-step-1 = Қадам 1, барлығы 2
add-secondary-email-error-2 = Осы эл. поштаны жасау кезінде мәселе орын алды
add-secondary-email-page-title =
    .title = Екіншілік эл. пошта адресі
add-secondary-email-enter-address =
    .label = Эл. пошта адресін енгізіңіз
add-secondary-email-cancel-button = Бас тарту
add-secondary-email-save-button = Сақтау
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Электрондық пошта маскаларын қосымша электрондық пошта ретінде пайдалану мүмкін емес

## Verify secondary email page

add-secondary-email-step-2 = Қадам 2, барлығы 2
verify-secondary-email-page-title =
    .title = Екіншілік эл. пошта адресі
verify-secondary-email-verification-code-2 =
    .label = Растау кодын енгізіңіз
verify-secondary-email-cancel-button = Бас тарту
verify-secondary-email-verify-button-2 = Растау
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = <strong>{ $email }</strong> адресіне жіберілген растау кодын 5 минут ішінде енгізіңіз.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } сәтті қосылды
verify-secondary-email-resend-code-button = Растау кодын қайта жіберу

##

# Link to delete account on main Settings page
delete-account-link = Тіркелгіні өшіру
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Сәтті кірдіңіз. Сіздің { -product-mozilla-account } және деректеріңіз белсенді болып қалады.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Жеке ақпаратыңыздың қай жерде жарияланатынын анықтаңыз және бақылауды қолға алыңыз
# Links out to the Monitor site
product-promo-monitor-cta = Тегін сканерлеуді алу
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Анонимді шолу мен қорғаныстың қосымша қабатын өзіңіз үшін ашыңыз.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short } алу

## Profile section

profile-heading = Профиль
profile-picture =
    .header = Сурет
profile-display-name =
    .header = Көрсетілетін аты
profile-primary-email =
    .header = Біріншілік эл. пошта адресі

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Қадам { $currentStep }/{ $numberOfSteps }.

## Security section of Setting

security-heading = Қауіпсіздік
security-password =
    .header = Пароль
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = { $date } күні жасалған
security-not-set = Орнатылмаған
security-action-create = Жасау
security-set-password = Синхрондау және белгілі бір тіркелгінің қауіпсіздік мүмкіндіктерін пайдалану үшін парольді орнатыңыз.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Тіркелгінің жуырдағы белсенділігін қарау
signout-sync-header = Сессия уақыты аяқталды
signout-sync-session-expired = Кешіріңіз, бірдеңе дұрыс болмады. Браузер мәзірінен шығып, әрекетті қайталаңыз.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Сеанс мерзімі аяқталды

## SubRow component

tfa-row-backup-codes-title = Сақтық аутентификация кодтары
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Қолжетімді кодтар жоқ
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } код қалды
       *[other] { $numCodesAvailable } код қалды
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Жаңа кодтарды жасау
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Қосу
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Мобильді құрылғыны немесе аутентификация қолданбасын пайдалана алмасаңыз, бұл - қалпына келтірудің ең қауіпсіз әдісі.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Қалпына келтіру телефоны
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Телефон нөмірі қосылмаған
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Өзгерту
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Қосу
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Өшіру
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Қалпына келтіру телефонын өшіру
tfa-row-backup-phone-delete-restriction-v2 = Қалпына келтіру телефон нөмірін өшіргіңіз келсе, алдымен сақтық көшірме аутентификация кодтарын қосыңыз немесе тіркелгіңіздің құлыпталуын болдырмау үшін екі сатылы аутентификацияны сөндіріңіз.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Егер сіз аутентификация қолданбасын пайдалана алмасаңыз, бұл ең оңай қалпына келтіру әдісі.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = SIM картасын ауыстыру қаупі туралы біліңіз
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Жасалған: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Соңғы рет қолданылған: { $lastUsedDate }
passkey-sub-row-delete-title = Рұқсат кілтін өшіру
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } өшіру
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Өшіру
passkey-delete-modal-heading = Рұқсат кілтіңізді өшіру керек пе?
passkey-delete-modal-content-v3 = Бұл рұқсат кілті сіздің тіркелгіңізден өшіріледі. Пароль, басқа рұқсат кілті немесе байланыстырылған тіркелгі арқылы кіруіңіз керек.
passkey-delete-modal-cancel-button = Бас тарту
passkey-delete-modal-confirm-button = Рұқсат кілтін өшіру
passkey-delete-success = Рұқсат кілті өшірілді
passkey-delete-error = Рұқсат кілтіңізді өшіру кезінде қате орын алды. Бірнеше минуттан кейін қайталап көріңіз.
passkey-sub-row-rename-title = Рұқсат кілтінің атын өзгерту
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } атын ауыстыру
passkey-rename-modal-heading = Рұқсат кілтінің атын өзгерту
passkey-rename-modal-description = Бұл рұқсат кілті үшін жаңа атын енгізіңіз.
passkey-rename-input-label = Рұқсат кілтінің аты
passkey-rename-save-button = Сақтау
passkey-rename-cancel-button = Бас тарту
passkey-rename-error-empty = Бұл рұқсат кілті үшін атын енгізіңіз
passkey-rename-error-too-long = Атау 256 таңбадан аз болуы керек.
passkey-rename-error-invalid = Тек әріптер, сандар, тыныс белгілері және символдарға рұқсат етіледі.
passkey-rename-error-duplicate = Осылай аталатын рұқсат кілті бар болып тұр.
passkey-rename-success = Рұқсат кілтінің аты өзгертілді
passkey-rename-error = Рұқсат кілтінің атын өзгерту кезінде қате орын алды. Бірнеше минуттан кейін қайталап көріңіз.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Сөндіру
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Іске қосу
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Жіберілуде…
switch-is-on = іске қосылған
switch-is-off = сөндірілген

## Sub-section row Defaults

row-defaults-action-add = Қосу
row-defaults-action-change = Өзгерту
row-defaults-action-disable = Сөндіру
row-defaults-status = Ешнәрсе

## UnitRowPasskey

passkey-row-header = Рұқсат кілттері
passkey-row-enabled = Іске қосылған
passkey-row-not-set = Орнатылмаған
passkey-row-action-create = Жасау
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Рұқсат кілтін жасау
passkey-row-description = Тіркелгіңізге кіру үшін телефоныңызды немесе басқа қолдау көрсетілетін құрылғыны пайдаланыңыз. Бұл жүйеге кіру процесін әрі жеңілірек, әрі қауіпсізірек етеді.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Көбірек білу
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
       *[other] Сіз барлық { $count } рұқсат кілтін пайдаландыңыз. Жаңасын жасау үшін біреуін өшіріңіз.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Сіз рұқсат кілттердің максималды санына жеттіңіз.

## Account recovery key sub-section on main Settings page

rk-header-1 = Тіркелгіні қалпына келтіру кілті
rk-enabled = Іске қосулы
rk-not-set = Орнатылмаған
rk-action-create = Жасау
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Өзгерту
rk-action-remove = Өшіру
rk-key-removed-2 = Тіркелгіні қалпына келтіру кілті өшірілді
rk-cannot-remove-key = Тіркелгіңізді қалпына келтіру кілтін өшіру мүмкін болмады.
rk-refresh-key-1 = Тіркелгіні қалпына келтіру кілтін жаңартыңыз
rk-content-explain = Парольді ұмытқан кезде ақпаратты қалпына келтіріңіз.
rk-cannot-verify-session-4 = Кешіріңіз, сеансыңызды растау кезінде мәселе туындады
rk-remove-modal-heading-1 = Тіркелгіні қалпына келтіру кілтін өшіру керек пе?
rk-remove-modal-content-1 =
    Парольді қалпына келтірген жағдайда, деректерге кіру үшін тіркелгіні
    қалпына келтіру кілтін пайдалана алмайсыз. Бұл әрекетті кері қайтара алмайсыз.
rk-remove-error-2 = Тіркелгіңізді қалпына келтіру кілтін өшіру мүмкін болмады.
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Тіркелгіні қалпына келтіру кілтін өшіру

## Secondary email sub-section on main Settings page

se-heading = Екіншілік эл. пошта адресі
    .header = Екіншілік эл. пошта адресі
se-cannot-refresh-email = Кешіріңіз, электрондық поштаны жаңарту кезінде мәселе орын алды.
se-cannot-resend-code-3 = Кешіріңіз, растау кодын қайта жіберу кезінде мәселе орын алды
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } енді сіздің негізгі электрондық поштаңыз
se-set-primary-error-2 = Кешіріңіз, біріншілік электрондық поштаңызды өзгерту кезінде мәселе орын алды
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } сәтті өшірілді
se-delete-email-error-2 = Осы эл. поштаны өшіру кезінде мәселе орын алды
se-verify-session-3 = Бұл әрекетті орындау үшін сізге ағымдағы сеансты растау қажет
se-verify-session-error-3 = Кешіріңіз, сеансыңызды растау кезінде мәселе туындады
# Button to remove the secondary email
se-remove-email =
    .title = Эл. поштаны өшіру
# Button to refresh secondary email status
se-refresh-email =
    .title = Эл. поштаны жаңарту
se-unverified-2 = расталмаған
se-resend-code-2 =
    Растау қажет. Кіріс немесе спам бумасында болмаса,
    <button>Растау кодын қайта жіберіңіз</button>.
# Button to make secondary email the primary
se-make-primary = Біріншілік ету
se-default-content = Негізгі электрондық поштаңызға кіре алмасаңыз, тіркелгіңізге қол жеткізіңіз.
se-content-note-1 =
    Ескерту: қосымша эл. пошта ақпаратыңызды қалпына келтірмейді — ол үшін
    сізге <a>тіркелгіні қалпына келтіру кілті</a> қажет.
# Default value for the secondary email
se-secondary-email-none = Ешнәрсе

## Two Step Auth sub-section on Settings main page

tfa-row-header = Екі қадамды аутентификация
tfa-row-enabled = Іске қосулы
tfa-row-disabled-status = Сөндірілген
tfa-row-action-add = Қосу
tfa-row-action-disable = Сөндіру
tfa-row-action-change = Өзгерту
tfa-row-button-refresh =
    .title = Екі қадамды аутентификацияны жаңарту
tfa-row-cannot-refresh =
    Кешіріңіз, екі қадамды аутентификацияны жаңарту кезінде
    мәселе орын алды.
tfa-row-enabled-description = Сіздің тіркелгіңіз екі сатылы аутентификациямен қорғалған. { -product-mozilla-account } тіркелгіңізге кірген кезде аутентификация қолданбасынан бір реттік парольді енгізу қажет болады.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Бұл сіздің тіркелгіңізді қалай қорғайды
tfa-row-disabled-description-v2 = Кірудің екінші қадамы ретінде үшінші тарап аутентификация қолданбасын пайдалану арқылы тіркелгіңізді қорғауға көмектесіңіз.
tfa-row-cannot-verify-session-4 = Кешіріңіз, сеансыңызды растау кезінде мәселе туындады
tfa-row-disable-modal-heading = Екі қадамды аутентификацияны сөндіру керек пе?
tfa-row-disable-modal-confirm = Сөндіру
tfa-row-disable-modal-explain-1 =
    Бұл әрекетті кері қайтара алмайсыз. Сондай-ақ, <linkExternal>сақтық көшірме
    аутентификация кодтарын ауыстыру</linkExternal> опциясы бар.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Екі қадамды аутентификация сөндірілді
tfa-row-cannot-disable-2 = Екі қадамды аутентификацияны сөндіру мүмкін емес
tfa-row-verify-session-info = Екі сатылы аутентификацияны орнату үшін ағымдағы сеансты растауыңыз қажет

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Жалғастыру арқылы сіз келесімен келісесіз:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Қызмет көрсету шарттары</termsLink> мен <privacyLink>Жекелік ескертуі</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>Қолдану шарттары</mozillaAccountsTos> және <mozillaAccountsPrivacy>Қауіпсіздік ескертуі</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Жалғастыру арқылы сіз <mozillaAccountsTos>Қолдану шарттары</mozillaAccountsTos> және <mozillaAccountsPrivacy>Қауіпсіздік ескертуі</mozillaAccountsPrivacy> шарттарымен келісесіз.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = Немесе
continue-with-google-button = { -brand-google } арқылы жалғастыру
continue-with-apple-button = { -brand-apple } арқылы жалғастыру

## Auth-server based errors that originate from backend service

auth-error-102 = Белгісіз тіркелгі
auth-error-103 = Пароль қате
auth-error-105-2 = Жарамсыз растау коды
auth-error-110 = Жарамсыз токен
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Тым көп талаптар санын жасадыңыз. Кейінірек қайталап көріңіз.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Тым көп талаптар санын жасадыңыз. { $retryAfter } кейін қайталап көріңіз.
auth-error-125 = Сұраным қауіпсіздік салдарынан блокталды
auth-error-129-2 = Жарамсыз телефон нөмірін енгіздіңіз. Тексеріп, қайталап көріңіз.
auth-error-138-2 = Расталмаған сессия
auth-error-139 = Екіншілік эл. пошта адресі негізгі адрестен басқа болуы тиіс
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Бұл электрондық пошта адресі басқа тіркелгіде сақталған. Кейінірек қайталап көріңіз немесе басқа электрондық пошта адресін пайдаланыңыз.
auth-error-155 = TOTP токені табылмады
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Сақтық көшірме аутентификация коды табылмады
auth-error-159 = Тіркелгіні қалпына келтіру кілті жарамсыз
auth-error-183-2 = Жарамсыз немесе мерзімі өткен растау коды
auth-error-202 = Мүмкіндік іске қосылмаған
auth-error-203 = Жүйе бос емес, біраздан кейін қайталап көріңіз
auth-error-206 = Парольді жасау мүмкін емес, пароль орнатылған болып тұр
auth-error-214 = Қалпына келтіру телефон нөмірі бұрыннан бар
auth-error-215 = Қалпына келтіру телефон нөмірі жоқ
auth-error-216 = Мәтіндік хабарламалар саны шегіне жетті
auth-error-218 = Қалпына келтіру телефон нөмірін өшіру мүмкін емес, сақтық көшірме аутентификация кодтары жоқ.
auth-error-219 = Бұл телефон нөмірі тым көп тіркелгіде тіркелген. Басқа нөмірді қолданып көріңіз.
auth-error-224 = Рұқсат кілті табылмады
auth-error-225 = Рұқсат кілті әлдеқашан тіркелген
auth-error-226 = Рұқсат кілті шегіне жетті
auth-error-227 = Рұқсат кілтінің аутентификациясы сәтсіз аяқталды
auth-error-228 = Рұқсат кілтін тіркеу сәтсіз аяқталды
auth-error-233 = Рұқсат кілтін жасау үшін құрылғыңызда немесе қауіпсіздік кілтінде экран құлпын, PIN кодын, саусақ ізін немесе бетті тануды орнатыңыз. Содан кейін қайталап көріңіз.
auth-error-238 = Рұқсат кілтін тексеру сәтсіз аяқталды
auth-error-239 = Кешіріңіз, тіркелгіңізді өшіру мүмкін болмады. Қайталап көріңіз немесе, мәселе шешілмесе, қолдау қызметіне хабарласыңыз.
auth-error-240 = Бұл тіркелгі сөндірілген
auth-error-999 = Күтпеген қате
auth-error-1001 = Кіру талабынан бас тартылды
auth-error-1002 = Сессия мерзімі бітті. Жалғастыру үшін кіріңіз.
auth-error-1003 = Жергілікті қойма немесе cookie файлдары әлі де сөндірілген
auth-error-1008 = Жаңа пароль ескі парольден өзгеше болуы тиіс
auth-error-1010 = Жарамды пароль керек
auth-error-1011 = Жарамды эл. пошта адресі керек
auth-error-1018 = Сіздің растау хатыңыз қайтарылды. Эл. пошта адресін қате тердіңіз бе?
auth-error-1020 = Электрондық пошта қате терілді ме? firefox.com жарамды электрондық пошта қызметі емес
auth-error-1031 = Тіркелу үшін өз жасыңызды көрсетуіңіз керек
auth-error-1032 = Тіркелу үшін жарамды жасты енгізуіңіз керек
auth-error-1054 = Екі қадамды аутентификация коды жарамсыз
auth-error-1056 = Сақтық көшірме аутентификация коды жарамсыз
auth-error-1062 = Жарамсыз қайта бағдарлау
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Электрондық пошта қате терілді ме? { $domain } жарамды электрондық пошта қызметі емес
auth-error-1066 = Электрондық пошта маскаларын тіркелгіні жасау үшін пайдалану мүмкін емес.
auth-error-1067 = Эл. поштаны қате тердіңіз бе?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = { $lastFourPhoneNumber } нөмірімен аяқталатын сан
oauth-error-1000 = Бірнәрсе қате кетті. Бұл бетті жауып, қайталап көріңіз.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Рұқсат кілтін баптау сәтсіз аяқталды немесе қолжетімді емес. Қайталап көріңіз немесе басқа тәсілді қолданып көріңіз.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Бұл құрылғыда рұқсат кілттерін баптау мүмкін емес. Құрылғы тіркелген немесе орнату процесінен бас тартылған болуы мүмкін.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Рұқсат кілтін баптаудан бас тартылды. Қайталап көріңіз.
passkey-registration-canceled-v2 = Рұқсат кілтін орнату уақыты аяқталды немесе тоқтатылды.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Көбірек білу
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Браузеріңіз немесе құрылғыңыз рұқсат кілттерін қолдамайды.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Көбірек білу
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Рұқсат кілтін орнатуды аяқтау мүмкін емес. Басқа әдісті немесе құрылғыны қолданып көріңіз.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Көбірек білу
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = Бұл бетте рұқсат кілттерін баптау мүмкін емес. Қауіпсіз сайтты пайдаланып, қайталап көріңіз.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Бұл рұқсат кілті тіркелген болып тұр. Оны жүйеге кіру үшін пайдаланыңыз немесе басқа қол жеткізу кілтін қосыңыз.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Біз аутентификаторға қол жеткізе алмадық. Қайталап көріңіз немесе басқа әдісті таңдаңыз.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Бұл құрылғыда рұқсат кілттерін баптау мүмкін емес. Басқа әдісті немесе құрылғыны қолданып көріңіз.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Рұқсат кілтін баптау сәтсіз аяқталды. Қайталап көріңіз немесе басқа тәсілді қолданып көріңіз.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Рұқсат кілтімен кіру мүмкін болмады
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Қайталап көріңіз немесе басқа кіру опциясын пайдаланыңыз.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Рұқсат кілттерді қалай пайдалануға болады
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Рұқсат кілтімен кіру сәтсіз аяқталды немесе қолжетімді емес. Қайталап көріңіз немесе басқа әдісті таңдаңыз.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Бұл құрылғыда рұқсат кілттерін баптау мүмкін емес. Қайталап көріңіз немесе баста тәсілді қолданып көріңіз.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Рұқсат кілті сұрауының уақыты аяқталды. Қайталап көріңіз.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Рұқсат кілтімен кіру уақыты аяқталды. Қайталап көріңіз.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Браузеріңіз немесе құрылғыңыз рұқсат кілттерін қолдамайды.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = Бұл бетте рұқсат кілттерін пайдалану мүмкін емес. Дұрыс қауіпсіз сайтта екеніңізді тексеріп, қайталап көріңіз.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Рұқсат кілтіңізбен бірнәрсе дұрыс болмады. Қайталап көріңіз немесе басқа кіру әдісін пайдаланыңыз.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Біз аутентификаторға қол жеткізе алмадық. Қайталап көріңіз немесе басқа кіру әдісін қолданыңыз.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Бірнәрсе дұрыс болмады. Қайталап көріңіз немесе басқа кіру әдісін пайдаланыңыз.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Рұқсат кілті танылмады. Басқа кіру әдісін пайдаланыңыз.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Сіз { -brand-firefox } ішіне кірдіңіз
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Эл. пошта расталды
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Кіру расталды
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Баптауды аяқтау үшін бұл { -brand-firefox } ішіне кіріңіз
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Кіру
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Құрылғыларды әлі қосудасыз ба? Баптауды аяқтау үшін басқа құрылғыдағы { -brand-firefox } ішіне кіріңіз
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Баптауды аяқтау үшін басқа құрылғыдағы { -brand-firefox } ішіне кіріңіз
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Басқа құрылғыда беттер, бетбелгілер және парольдеріңізді алғыңыз келе ме?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Басқа құрылғыны байланыстыру
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Қазір емес
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Баптауды аяқтау үшін Android үшін { -brand-firefox } ішіне кіріңіз
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Баптауды аяқтау үшін iOS үшін { -brand-firefox } ішіне кіріңіз
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Басқа құрылғыны байланыстыру

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Жергілікті қойма және cookie файлдары қажет
cookies-disabled-enable-prompt-2 = { -product-mozilla-account } тіркелгіңізге қол жеткізу үшін, браузеріңізде cookies және жергілікті қойманы іске қосыңыз. Оның нәтижесінде сессиялар арасында сізді есте сақтау сияқты мүмкіндіктер іске қосылады.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Қайтадан көру
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Көбірек білу
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Cookie файлдары мен жергілікті сақтау қоймасы қажет

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Кіру немесе тіркелгі жасау
index-header = Эл. пошта адресіңізді енгізіңіз
index-sync-header = { -product-mozilla-account } тіркелгіңізге жалғастыру
index-sync-subheader = { -brand-firefox } қолданатын әр жерде парольдер, беттер, және бетбелгілерді синхрондаңыз.
index-relay-header = Эл. пошта маскасын жасау
index-relay-subheader = Маскамен жасырылған эл. поштаңыздан электрондық хаттарды бағдарлау үшін эл. пошта адресін көрсетіңіз.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = { $serviceName } ішіне жалғастыру
index-subheader-default = Тіркелгі баптауларына жалғастыру
index-cta = Тіркелгіні жасау немесе кіру
index-account-info = { -product-mozilla-account } { -brand-mozilla }-дан жекелігіңізді қорғайтын көбірек өнімдерге кіруге мүмкіндік береді.
index-email-input =
    .label = Эл. поштаны енгізіңіз
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Тіркелгі сәтті өшірілді
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Сіздің синхрондалған деректеріңіз { -brand-mozilla } серверлерінен өшірілді.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Сіздің синхрондалған деректеріңіз { -brand-mozilla } серверлерінен өшірілді. Деректер сіз әлі кірген кез келген жерде синхрондалады.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Сіздің растау хатыңыз қайтарылды. Эл. пошта адресін қате тердіңіз бе?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Келесі жолы парольді өткізіп жіберу керек пе?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Сіз жүйеге кірдіңіз және синхрондау іске қосулы
inline-passwordless-sync-setup-heading = Келесі жолы парольді өткізіп жіберу керек пе?
inline-passwordless-sync-setup-description = Жылдам кіру үшін осы рұқсат кілтін пайдаланыңыз.
inline-passwordless-sync-setup-enable-button = Рұқсат кілтін іске қосу
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Іске қосылуда…
inline-passwordless-sync-setup-not-now-button = Қазір емес
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Бұл рұқсат кілті синхрондаумен кіру үшін іске қосылған
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Рұқсат кілтін растау аяқталмады
inline-passwordless-sync-setup-error-cancelled-description = Келесі жолы парольді өткізіп жіберу үшін рұқсат кілтіңізбен растаңыз.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Синхрондаумен кіру үшін бұл рұқсат кілтін іске қосу мүмкін болмады. Келесі жолы пароліңіз қажет болады.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Тіркелгіңізді қалпына келтіру кілтін жасай алмадық. Әрекетті кейінірек қайталап көріңіз.
inline-recovery-key-setup-recovery-created = Тіркелгіні қалпына келтіру кілті жасалды
inline-recovery-key-setup-download-header = Тіркелгіңізді қорғаңыз
inline-recovery-key-setup-download-subheader = Оны қазір жүктеп алу және сақтау
inline-recovery-key-setup-download-info = Бұл кілтті сенімді жерде сақтаңыз — бұл бетке кейінірек орала алмайсыз.
inline-recovery-key-setup-hint-header = Қауіпсіздік бойынша ұсыныс
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Тіркелгіні қалпына келтіру кілтін жасау
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Тіркелгіні қалпына келтіру кілтін жүктеп алу
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Қалпына келтіру кілтінің тұспалын қосу
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Қалпына келтіру тәсілін таңдаңыз
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Сақтық көшірме кодтарын сақтау
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Сақтық көшірме кодын растау
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Қалпына келтіру телефонын қосу
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Қалпына келтіру телефоныңызды растау
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Екі қадамды аутентификация қосулы

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Баптаудан бас тарту
inline-totp-setup-continue-button = Жалғастыру
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = <authenticationAppsLink>Осы аутентификация қолданбаларының</authenticationAppsLink> бірінен аутентификация кодтарын талап ету арқылы тіркелгіңізге қауіпсіздік деңгейін қосыңыз.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = <span>Тіркелгі баптауларына өту үшін</span> екі қадамдық аутентификацияны іске қосыңыз
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = <span>{ $serviceName } қызметіне өту үшін</span> екі қадамдық аутентификацияны іске қосыңыз
inline-totp-setup-ready-button = Дайын
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = <span>{ $serviceName } қызметіне өту үшін</span> аутентификация кодын сканерлеңіз
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = <span>{ $serviceName } қызметіне өту үшін</span> кодты қолмен енгізіңіз
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = <span>Тіркелгі баптауларына өту үшін</span> аутентификация кодын сканерлеңіз
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = <span>Тіркелгі баптауларына өту үшін</span> кодты қолмен енгізіңіз
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Бұл құпия кілтті аутентификация қолданбасына теріңіз. <toggleToQRButton>Оның орнына QR кодын сканерлеу керек пе?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Аутентификация қолданбасында QR кодын сканерлеңіз, содан кейін ол беретін аутентификация кодын енгізіңіз. <toggleToManualModeButton>Кодты сканерлеу мүмкін емес пе?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = Аяқтағаннан кейін ол сізге енгізу үшін аутентификация кодтарын жасай бастайды.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Аутентификация коды
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Аутентификация коды керек
tfa-qr-code-alt = Қолдауы бар қолданбаларда екі қадамды аутентификацияны орнату үшін { $code } кодын пайдаланыңыз.
inline-totp-setup-page-title = Екі сатылы аутентификация
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Екі қадамды аутентификацияны орнату
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Аутентификатор қолданбасын қосу

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Бет табылмады
page-not-found-description = Сіз сұраған бет табылмады. Ол туралы біз хабарды алдық, және қате бола алатын сілтемелерді жөндейміз.
page-not-found-home-button = Үй беті
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Бет табылмады

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = { -brand-firefox } ішіне жаңа кірдіңіз бе?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Иә, құрылғыны растау
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Бұл сіз болмасаңыз, <a>пароліңізді өзгертіңіз</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox } кіруін мақұлдау

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Құрылғы байланыстырылды
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Сіз енді синхрондаудасыз: { $deviceFamily }, { $deviceOS } жүйесінде
pair-auth-complete-sync-benefits-text = Енді сіз барлық құрылғыларда өзіңіздің ашық беттер, парольдер және бетбелгілерге қол жеткізе аласыз.
pair-auth-complete-see-tabs-button = Синхрондалған құрылғылардан беттерді қарау
pair-auth-complete-manage-devices-link = Құрылғыларды басқару

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Сіз бірнеше бетті жіберуге дайынсыз
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceOS } үшін { $deviceFamily } қосылған.
pair-auth-complete-send-tab-benefits = Ашық беттер, парольдер және бетбелгілерді құрылғылар арасында лезде жібере аласыз.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Құрылғы байланыстырылды
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Беттерді жіберуге дайын

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = <span>Тіркелгі баптауларына өту үшін</span> аутентификация кодын енгізіңіз
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = <span>{ $serviceName } қызметіне өту үшін</span> аутентификация кодын енгізіңіз
auth-totp-instruction = Аутентификация қолданбаңызды ашып, ол ұсынған аутентификация кодын енгізіңіз.
auth-totp-input-label = 6-цифрлық кодты енгізіңіз
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Растау
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Аутентификация коды керек
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Екі қадамды аутентификациямен жұптастыру

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Енді сіздің <span>басқа құрылғыңыздан</span> растау керек болып тұр
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Басқа құрылғыңызда мақұлдау

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Құрылғыны жұптау сәтсіз аяқталды
pair-failure-message-v2 = Орнатуды аяқтау мүмкін емес. Эл. поштаңызбен жүйеге кіріңіз.
pair-failure-try-again-link = Қайтадан көру
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Құрылғыны жұптау сәтсіз аяқталды

## Pair index page

pair-sync-header = Телефонда немесе планшетте { -brand-firefox } синхрондаңыз
pair-cad-header-v2 = Басқа құрылғыны байланыстыру
pair-already-have-firefox-paragraph = Телефонда немесе планшетте { -brand-firefox } бар ма?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Құрылғыңызды синхрондаңыз
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = Немесе жүктеп алу
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Мобильді { -brand-firefox } жүктеп алу үшін сканерлеңіз немесе өзіңізге <linkExternal>жүктеп алу сілтемесін</linkExternal> жіберіңіз.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Қазір емес
pair-take-your-data-message = { -brand-firefox } қолданбасын пайдаланатын барлық жерде беттер, бетбелгілер және парольдерді алыңыз.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Бастау
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR коды

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Өзіңіздің { -brand-firefox } тәжірибеңізді синхрондаңыз
# Description shown on the choice screen
pair-choice-description = Барлық құрылғыларда сақталған парольдер, беттер, шолу тарихын және т.б. қараңыз.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Беттерді жібергіңіз келетін құрылғыға { -brand-firefox } жүктеп алыңыз немесе ашыңыз
# Legend for the radio button fieldset
pair-choice-legend = Жалғастыру үшін опцияны таңдаңыз:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Менде мобильді { -brand-firefox } бар
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Мобильді құрылғыңызда { -brand-firefox } бар болса, синхрондауды қазір бастаңыз.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Менде мобильді { -brand-firefox } жоқ
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Мобильді құрылғыңызға { -brand-firefox } жүктеп алыңыз, содан кейін синхрондауды бастаңыз.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Жалғастыру
# Success banner shown after signing in
pair-signed-in-successfully = Жүйеге сәтті кірдіңіз!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Тіркелгі жасалды. Қазір синхрондау жүруде.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Пароль жасалды. Қазір синхрондау жүруде.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Мобильді құрылғылар үшін { -brand-firefox } жүктеп алыңыз
# Description for the download screen
pair-download-description = Телефонда немесе планшетте { -brand-firefox } синхрондау үшін алдымен мобильді телефонға { -brand-firefox } жүктеп алу керек. Оны келесідей жасауға болады:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>{ $stepNumber }-қадам</b>: Мобильді құрылғыңыздағы камерамен осы QR кодын сканерлеу арқылы { -brand-firefox } қолданбасын жүктеп алыңыз:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>{ $stepNumber }-қадам</b>: Мобильді құрылғыда { -brand-firefox } тәжірибесін синхрондау үшін "Синхрондауға жалғастыру" опциясын таңдаңыз.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Синхрондауға жалғастыру
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Басқа құрылғыны байланыстыру
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Беттерді басқа құрылғыға жіберу
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Мобильді құрылғылар үшін { -brand-firefox } жүктеп алу

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Құрылғы байланыстырылды
pair-success-message-2 = Жұптау сәтті аяқталды.
pair-success-tab-close-message = Бұл бет { -brand-firefox } арқылы автоматты түрде жабылады.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Құрылғы байланыстырылды

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = <span>{ $email }</span> үшін жұптауды растаңыз
pair-supp-allow-confirm-button = Жұптастыруды растау
pair-supp-allow-cancel-link = Бас тарту
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Жұптастыруды растау

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Енді сіздің <span>басқа құрылғыңыздан</span> растау керек болып тұр
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Басқа құрылғыңызда мақұлдау

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Қолданба арқылы жұптастыру
pair-unsupported-message = Жүйелік камераны пайдаландыңыз ба? { -brand-firefox } қолданбасынан жұптастыру керек.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ой! Сіз { -brand-firefox } қолданбайтын сияқтысыз.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = { -brand-firefox } ішіне ауысып, басқа құрылғыны қосу үшін осы бетті ашыңыз.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ой! Сіз { -brand-firefox } қолданбайтын сияқтысыз.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Мобильді құрылғыңызды { -product-mozilla-account } тіркелгісіне қосу
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Компьютеріңізде { -brand-firefox } ашып, <b>firefox.com/pair</b> сайтына кіріңіз және мобильді құрылғыны қосу үшін экрандағы нұсқауларды орындаңыз.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Көбірек білу
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Бірнәрсе қате кетті.
pair-unsupported-desktop-firefox-fallback-message-v2 = Бұл бетті жауып, әрекетті қайталап көріңіз.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } қажет
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Қолданба арқылы жұптастыру
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Мобильді құрылғыңызды қосу
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Бірнәрсе қате кетті

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Кіруді растау керек пе?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Иә, кіруді растау
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Сіз емессіз бе? <changePassword>Пароліңізді өзгертіңіз</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Кіруді мақұлдау

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Мобильді құрылғыңызда жалғастырыңыз
pair2-authority-continue-on-mobile-description = Телефоныңыз немесе планшетіңізде қадамдарды орындаңыз.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Бас тарту
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Мобильді құрылғыңызда жалғастырыңыз

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Синхрондау үшін { -brand-firefox } ашыңыз
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Құрылғылар арасында синхрондауды баптау үшін осы құрылғыда { -brand-firefox } ашып, <b>firefox.com/pair</b> сайтына кіріңіз.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox } жүктеп алу
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Синхрондау үшін { -brand-firefox } ашыңыз

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Мобильді құрылғыңызды байланыстыру үшін сканерлеңіз
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = { -brand-firefox } бетбелгілер, беттер және т.б. синхрондау үшін QR кодын телефоныңызбен немесе планшетіңізбен сканерлеңіз.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Мобильді құрылғыңызды байланыстыру үшін QR коды
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Кірудің басқа жолдары
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Әзірше өткізіп жіберу
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Мобильді құрылғыңызды байланыстыру үшін сканерлеңіз

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Сіздің құрылғыңыз байланысқан
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Синхрондау жүріп жатыр. Синхрондалған деректеріңіздің пайда болуы үшін біраз уақыт кетуі мүмкін. Шолуды жалғастырсаңыз болады.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Синхрондау баптауларын басқару
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Құрылғы байланыстырылды

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Әлі де құрылғыны қосқыңыз келе ме?
pair2-authority-timeout-and-cancel-timeout-description = Байланыс орнатуға бөлінген уақыт өтіп кеткен сияқты. Мобильді құрылғыңызды қосып, { -brand-firefox } деректеріңізді синхрондағыңыз келсе, қайталап көріңіз.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Бас тартылған
pair2-authority-timeout-and-cancel-canceled-description = Егер ойыңызды өзгертсеңіз немесе басқа құрылғыны қосқыңыз келсе, қайталап көріңіз.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Қайтадан көру
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Синхрондау баптаулары
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Байланыс уақыты біткен
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Жұптастыру болдырылмады

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Синхрондауға дейін соңғы қадам
pair2-supplicant-approve-sign-in-instruction = Компьютеріңізде кіруді мақұлдаңыз.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Бас тарту
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Синхрондауға дейін соңғы қадам

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Бұл құрылғыны тіркелгіңізге байланыстыру керек пе?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Байланысу
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Бас тарту
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Бұл құрылғыны қосу

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Бұл құрылғыда { -brand-firefox } ашыңыз
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Құрылғылар арасында бетбелгілерді, тарихты және т.б. синхрондау үшін { -brand-firefox } жүктеп алыңыз.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = { -brand-firefox } ішінде жалғастыру
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } ашылуда…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox } жүктеп алу
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = Менде { -brand-firefox } бар
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Көбірек білу
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Бұл құрылғыда { -brand-firefox } ашыңыз

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Жұптауды қолданбада аяқтаңыз

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Құрылғыны байланыстыру үшін
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Компьютеріңізде { -brand-firefox } ашып, <b>firefox.com/pair</b> сайтына өтіп, осы мобильді құрылғыны байланыстыру үшін экрандағы нұсқауларды орындаңыз.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Көбірек білу
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Сканерлеуге дайын

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Сіздің құрылғыңыз байланысқан
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Синхрондау жүріп жатыр. Синхрондалған деректеріңіздің пайда болуы үшін біраз уақыт кетуі мүмкін. Шолуды жалғастырсаңыз болады.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Құрылғы байланыстырылды

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Бөлінген уақыт өтіп кеткен сияқты
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Мобильді құрылғыңызды қосу және { -brand-firefox } деректеріңізді синхрондау үшін компьютеріңізден <b>firefox.com/pair</b> сайтына кіріңіз.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Бас тартылған
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Құрылғыны кез келген уақытта қосу үшін компьютеріңізден <b>firefox.com/pair</b> сайтына кіріңіз.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Бұл құрылғы кірген болып тұр
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Жұмыс үстелі тіркелгіңізге қосылу үшін осы құрылғыда { -brand-firefox } жүйесінен шығыңыз, содан кейін кіруді аяқтау үшін компьютеріңізде <b>firefox.com/pair</b> сайтына кіріңіз.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Байланыс уақыты біткен
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Жұптастыру болдырылмады
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Құрылғы әлдеқашан кірген

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } келесіге қол жеткізуді қалайды:
permissions-label-email = Эл. пошта адресі
permissions-label-display-name = Көрсетілетін аты
permissions-label-avatar = Тіркелгі суреті
permissions-continue-button = Жалғастыру
permissions-cancel-button = Бас тарту
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Рұқсаттарды тексеру

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Өз пароліңізді өзгертіңіз
force-password-change-info = Біз сіздің { -product-mozilla-account } тіркелгіңізде күмәнді әрекетті анықтадық. Тіркелгіңізді қорғау үшін жаңа паролді жасаңыз. Бұл парольді барлық { -product-mozilla-account } тіркелгісі қызметтеріне қайта кіру үшін пайдаланасыз.
force-password-change-data-info = Синхрондалған тарих, бетбелгілер, логиндер және басқа жеке деректер жоғалмайды.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Пароліңізді өзгерту

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } расталды
service-welcome-signin-success-banner = Жүйеге сәтті кірдіңіз!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Келесі: VPN іске қосу
service-welcome-vpn-description = Браузеріңіздің жекелігін арттырудың тағы бір қадамы қалды. Ашық панельге өтіп, оны іске қосыңыз.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN іске қосу

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Синхрондау үшін пароль жасаңыз
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Бұл сіздің деректеріңізді шифрлейді. Ол сіздің { -brand-google } немесе { -brand-apple } тіркелгі пароліңізден өзгеше болуы керек.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Бұл пароль синхрондалған деректеріңізді шифрлейді және оларды қауіпсіз сақтайды.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Синхрондау үшін пароль жасау

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Күте тұрыңыз, сіз авторизацияланған қолданбаға қайта бағытталып жатырсыз.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Тіркелгіні қалпына келтіру кілтіңізді енгізіңіз
account-recovery-confirm-key-instruction = Бұл кілт { -brand-firefox } серверлерінен парольдер мен бетбелгілер сияқты шифрленген шолу деректерін қалпына келтіреді.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = 32 таңбадан тұратын тіркелгіні қалпына келтіру кілтін енгізіңіз
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Сіздің сақтау туралы кеңесіңіз:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Жалғастыру
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Тіркелгіңізді қалпына келтіру кілтін таба алмайсыз ба?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Парольді қалпына келтіру кілті көмегімен қалпына келтіру

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Жаңа парольді жасау
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Пароль орнатылды
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Кешіріңіз, пароліңізді орнату кезінде мәселе туындады
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Тіркелгіні қалпына келтіру кілтін қолдану
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Парль тасталды
reset-password-complete-banner-message = Жүйеге кірудің болашақ мәселелерін болдырмау үшін { -product-mozilla-account } баптауларынан тіркелгіні қалпына келтірудің жаңа кілтін жасауды ұмытпаңыз.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Жаңа парольді жасау
confirm-backup-code-reset-password-input-label = 10 таңбалы кодты енгізіңіз
confirm-backup-code-reset-password-confirm-button = Растау
confirm-backup-code-reset-password-subheader = Сақтық аутентификация кодын енгізіңіз
confirm-backup-code-reset-password-instruction = Екі сатылы аутентификацияны орнатқан кезде сақтаған бір реттік кодтардың бірін енгізіңіз.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Тіркелгі бұғатталған ба?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Парольді сақтық көшірме кодымен бастапқы күйге келтіру

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Эл. поштаңызды тексеріңіз
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Біз <span>{ $email }</span> адресіне растау кодын жібердік.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = 10 минут ішінде 8 таңбалы кодты енгізіңіз
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Жалғастыру
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Кодты қайта жіберу
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Басқа тіркелгіні қолдану
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Пароліңізді бастапқы күйге келтіру үшін эл. поштаңызды тексеріңіз

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Парольді тастау
confirm-totp-reset-password-subheader-v2 = Екі қадамды аутентификация кодын енгізіңіз
confirm-totp-reset-password-instruction-v2 = Пароліңізді тастау үшін <strong>аутентификация қолданбасын</strong> тексеріңіз.
confirm-totp-reset-password-trouble-code = Кодты енгізуде мәселе бар ма?
confirm-totp-reset-password-confirm-button = Растау
confirm-totp-reset-password-input-label-v2 = 6 цифрлы кодты енгізіңіз
confirm-totp-reset-password-use-different-account = Басқа тіркелгіні қолдану
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Парольді екі қадамды аутентификациямен бастапқы күйге келтіру

## ResetPassword start page

password-reset-flow-heading = Парольді тастау
password-reset-forgot-heading = Пароліңізді ұмыттыңыз ба?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Оның орнына { -brand-google }, { -brand-apple } немесе рұқсат кілтімен кіріп көріңіз.</signInLink> Немесе электрондық поштаңызды енгізіңіз, сонда біз сізге пароліңізді қалпына келтіру үшін код жібереміз.
password-reset-email-input =
    .label = Эл. поштаңызды енгізіңіз
password-reset-submit-button-2 = Жалғастыру
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Паролңізді қалпына келтіру синхрондалған браузер деректерін қалпына келтіру мүмкіндігіңізге әсер етуі мүмкін. <learnMoreLink>Көбірек білу</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Пароліңізді қалпына келтіру

## ResetPasswordConfirmed

reset-password-complete-header = Пароліңіз тасталды
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = { $serviceName } қызметіне жалғастыру
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Парольді бастапқы күйге келтіру аяқталды

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Парольді тастау
password-reset-recovery-method-subheader = Қалпына келтіру әдісін таңдаңыз
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Қалпына келтіру әдістеріңізді қолданып жатқан адам өзіңіз екеніңізге көз жеткізейік.
password-reset-recovery-method-phone = Қалпына келтіру телефоны
password-reset-recovery-method-code = Сақтық аутентификация кодтары
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } код қалды
       *[other] { $numBackupCodes } код қалды
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Қалпына келтіру телефон нөміріңізге код жіберу кезінде мәселе туындады
password-reset-recovery-method-send-code-error-description = Кейінірек қайталап көріңіз немесе сақтық көшірме аутентификация кодтарын пайдаланыңыз.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Парольді қалпына келтіру әдісімен бастапқы күйге келтіру

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Пароліңізді қалпына келтіру
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Қалпына келтіру кодын енгізіңіз
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = <span>{ $lastFourPhoneDigits }</span> нөмірімен аяқталатын телефон нөміріне 6-цифрлық код SMS арқылы жіберілді. Бұл кодтың жарамдылық мерзімі 5 минуттан кейін аяқталады. Бұл кодты ешкіммен бөліспеңіз.
reset-password-recovery-phone-input-label = 6-цифрлық кодты енгізіңіз
reset-password-recovery-phone-code-submit-button = Растау
reset-password-recovery-phone-resend-code-button = Кодты қайта жіберу
reset-password-recovery-phone-resend-success = Код жіберілді
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Тіркелгіңіз бұғатталған ба?
reset-password-recovery-phone-send-code-error-heading = Кодты жіберу кезінде мәселе туындады
reset-password-recovery-phone-code-verification-error-heading = Кодыңызды растау кезінде мәселе туындады
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Кейінірек қайталап көріңіз.
reset-password-recovery-phone-invalid-code-error-description = Код жарамсыз немесе мерзімі өтіп кеткен.
reset-password-recovery-phone-invalid-code-error-link = Оның орнына сақтық көшірме аутентификация кодтарын пайдалану керек пе?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Парольді қалпына келтіру телефонымен бастапқы күйге келтіру
reset-password-with-recovery-key-verified-page-title = Пароль тастау сәтті аяқталды
reset-password-complete-new-password-saved = Жаңа пароль сақталды!
reset-password-complete-recovery-key-created = Тіркелгіні қалпына келтірудің жаңа кілті жасалды. Оны қазір жүктеп алыңыз және сақтаңыз.
reset-password-complete-recovery-key-download-info =
    Бұл кілт парольді ұмытып қалсаңыз,
    деректерді қалпына келтіру үшін өте маңызды. <b>Оны қазір жүктеп алыңыз және қауіпсіз сақтаңыз,
    себебі бұл бетке кейінірек қайта қол жеткізе алмайсыз.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Қалпына келтіру кілтінің тұспалын қосу

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = 500 қатесі
server-error-description = Әттеген-ай, бірнәрсе қате кетіп қалды. Ол туралы біз хабарды алдық, және оны түзетуге кірістік.
server-error-home-button = Үй беті
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Сервер қатесі

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Қате:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Жүйеге кіру расталуда…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Растау қатесі
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Растау сілтемесінің мерзімі аяқталған
signin-link-expired-message-2 = Сіз басқан сілтеменің мерзімі өтіп кеткен немесе ол бұрыннан қолданылған.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Кіруді растау қатесі
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Кіру расталуда

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Пароліңізді енгізіңіз
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Кіру
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Кіру әдісін таңдау
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Өзіңіздің <span>{ -product-mozilla-account } тіркелгіңіз</span> үшін парольді енгізіңіз
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Синхрондауды бастау
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = { $serviceName } ішіне жалғастыру
signin-subheader-without-logo-default = Тіркелгі баптауларына жалғастыру
signin-button = Кіру
signin-header = Кіру
signin-use-a-different-account-link = Басқа тіркелгіні қолдану
signin-forgot-password-link = Пароліңізді ұмыттыңыз ба?
signin-password-button-label = Пароль
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.
signin-code-expired-error = Кодтың мерзімі аяқталды. Қайта кіріңіз.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Бірнәрсе қате кетті. Қайтадан кіріңіз.
signin-account-locked-banner-heading = Парольді тастау
signin-account-locked-banner-description = Күдікті әрекеттерден қорғау үшін тіркелгіңізді құлыптадық.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Кіру үшін пароліңізді қалпына келтіріңіз

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Сіз шерткен сілтемеде бірнеше таңба жоқ, және оны сіздің эл. пошта клиентіңіз зақымдаған мүмкін. Адресті тиянақты көшіріп алып, қайталап көріңіз.
report-signin-header = Авторизацияланбаған кіруді хабарлау керек пе?
report-signin-body = Сіз тіркелгіңізге қатынау талабы жөнінде хат алдыңыз. Бұл белсенділікті күмәнді ретінде хабарлауды қалайсыз ба?
report-signin-submit-button = Белсенділік туралы хабарлау
report-signin-support-link = Бұл неліктен орын алады?
report-signin-error = Кешіріңіз, хабарламаны жіберу кезінде мәселе туындады.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Рұқсатсыз кіру туралы хабарлау
signin-bounced-header = Кешіріңіз. Біз сіздің тіркелгіңізді блоктадық.
# $email (string) - The user's email.
signin-bounced-message = { $email } адресіне жіберілген растау хаты қайтарылды, сондықтан біз сіздің { -brand-firefox } деректерін қорғау мақсатында тіркелгіңізді құлыптадық.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Егер ол дұрыс эл. пошта адресі болса, <linkExternal>бізге хабарлаңыз</linkExternal>, тіркелгіңіздің блоктауын алып тастауға көмектесе аламыз.
signin-bounced-create-new-account = Ол эл. пошта адресіне енді ие емессіз бе? Жаңа тіркелгіні жасаңыз
back = Артқа
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Тіркелгі құлыпталды

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Кіруді аяқтау
signin-passkey-fallback-heading = Синхрондау үшін пароліңізді енгізіңіз
signin-passkey-fallback-body = Деректеріңіздің қауіпсіздігін қамтамасыз ету үшін, осы рұқсат кілтін пайдаланған кезде пароліңізді енгізуіңіз керек.
signin-passkey-fallback-password-label = Пароль
signin-passkey-fallback-continue = Жалғастыру
signin-passkey-fallback-forgot-password-link = Пароліңізді ұмыттыңыз ба?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Бұл құрылғыда пароль керек
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Бұл браузер немесе құрылғы өздігінен синхрондау үшін кіру үшін сіздің рұқсар кілтіңізді пайдалана алмайды.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Сіздің рұқса кілтіңіз синхрондаудың құлпын аша алмады
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Бірдеңе дұрыс болмады, сондықтан бұл жолы сіздің пароліңіз керек болады.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Көбірек білу
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Синхрондау үшін пароліңізді енгізіңіз

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Растау кодын енгізіңіз
signin-passwordless-code-subheading = Бұл кодты пайдаланған кезде жүйеге кіру небәрі бір қадамды алады.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] <email>{ $email }</email> адресіне жіберілген кодты { $expirationMinutes } минут ішінде енгізіңіз.
       *[other] <email>{ $email }</email> адресіне жіберілген кодты { $expirationMinutes } минут ішінде енгізіңіз.
    }
signin-passwordless-code-input-label-v2 = 6-цифрлық кодты енгізіңіз
signin-passwordless-code-confirm-button = Растау
signin-passwordless-code-required-error = Растау коды қажет
signin-passwordless-code-expired = Кодтың мерзімі бітті ме?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Жаңа кодты { $seconds } секундтан кейін эл. пошта арқылы жіберу
       *[other] Жаңа кодты { $seconds } секундтан кейін эл. пошта арқылы жіберу
    }
signin-passwordless-code-resend-link = Жаңа кодты эл. поштамен жіберу.
signin-passwordless-code-resend-error = Бірнәрсе қате кетті. Жаңа кодты жіберу мүмкін емес.
signin-passwordless-code-other-account-link = Басқа тіркелгіні қолдану

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Бұл кодты пайдаланған кезде жүйеге тіркелу небәрі бір қадамды алады.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Тіркелгіңізде екі сатылы аутентификация іске қосулы. Жүйеге парольмен кіріңіз.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Эл. пошта кодымен кіру
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Эл. пошта кодымен тіркелу

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Кіру
signin-recovery-method-subheader = Қалпына келтіру тәсілін таңдаңыз
signin-recovery-method-details = Қалпына келтіру әдістеріңізді қолданып жатқан адам өзіңіз екеніңізге көз жеткізейік.
signin-recovery-method-phone = Қалпына келтіру телефоны
signin-recovery-method-code-v2 = Сақтық көшірме аутентификация кодтары
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } код қалды
       *[other] { $numBackupCodes } код қалды
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Қалпына келтіру телефон нөміріңізге код жіберу кезінде мәселе туындады
signin-recovery-method-send-code-error-description = Кейінірек қайталап көріңіз немесе сақтық көшірме аутентификация кодтарын пайдаланыңыз.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Қалпына келтіру әдісімен кіру

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Кіру
signin-recovery-code-sub-heading = Сақтық аутентификация кодын енгізіңіз
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Екі сатылы аутентификацияны орнатқан кезде сақтаған бір реттік кодтардың бірін енгізіңіз.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = 10-таңбалы кодты енгізіңіз
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Растау
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Қалпына келтіру телефонын қолдану
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Тіркелгі бұғатталған ба?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Сақтық аутентификация коды қажет
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Қалпына келтіру телефон нөміріңізге код жіберу кезінде мәселе туындады
signin-recovery-code-use-phone-failure-description = Кейінірек қайталап көріңіз.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Сақтық көшірме кодымен кіру

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Кіру
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Қалпына келтіру кодын енгізіңіз
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = <span>{ $lastFourPhoneDigits }</span> нөмірімен аяқталатын телефон нөміріне 6-цифрлық код SMS арқылы жіберілді. Бұл кодтың жарамдылық мерзімі 5 минуттан кейін аяқталады. Бұл кодты ешкіммен бөліспеңіз.
signin-recovery-phone-input-label = 6-цифрлық кодты енгізіңіз
signin-recovery-phone-code-submit-button = Растау
signin-recovery-phone-resend-code-button = Кодты қайта жіберу
signin-recovery-phone-resend-success = Код жіберілді
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Тіркелгі бұғатталған ба?
signin-recovery-phone-send-code-error-heading = Кодты жіберу кезінде мәселе туындады
signin-recovery-phone-code-verification-error-heading = Кодыңызды растау кезінде мәселе туындады
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Кейінірек қайталап көріңіз.
signin-recovery-phone-invalid-code-error-description = Код жарамсыз немесе мерзімі өтіп кеткен.
signin-recovery-phone-invalid-code-error-link = Оның орнына сақтық көшірме аутентификация кодтарын пайдалану керек пе?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Жүйеге сәтті кірдіңіз. Қалпына келтіру телефон нөмірін қайта пайдалансаңыз, шектеулер қолданылуы мүмкін.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Қалпына келтіру телефонымен кіру

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Қырағылығыңыз үшін рахмет
signin-reported-message = Біздің топ хабарды алды. Шағымдарыңыз алаяқтылармен күресуге көмектеседі.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Кіру туралы хабарланды

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Өзіңіздің <span>{ -product-mozilla-account } тіркелгіңіз</span> үшін растау кодын енгізіңіз
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = <email>{ $email }</email> адресіне жіберілген кодты 5 минут ішінде енгізіңіз.
signin-token-code-input-label-v2 = 6-цифрлық кодты енгізіңіз
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Растау
signin-token-code-code-expired = Кодтың мерзімі бітті ме?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Жаңа кодты эл. поштамен жіберу.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Жаңа кодты { $seconds } секундтан кейін электрондық пошта арқылы жіберу
       *[other] Жаңа кодты { $seconds } секундтан кейін электрондық пошта арқылы жіберу
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Растау коды қажет
signin-token-code-resend-error = Бірнәрсе қате кетті. Жаңа кодты жіберу мүмкін емес.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Эл. пошта кодымен кіруді растау

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Кіру
signin-totp-code-subheader-v2 = Екі қадамды аутентификация кодын енгізіңіз
signin-totp-code-instruction-v4 = Жүйеге кіруді растау үшін <strong>аутентификация қолданбасын</strong> тексеріңіз.
signin-totp-code-input-label-v4 = 6 цифрлы кодты енгізіңіз
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Неліктен сізден аутентификация сұралуда?
signin-totp-code-aal-banner-content = Сіз тіркелгіңізде екі сатылы аутентификацияны орнаттыңыз, бірақ бұл құрылғыда әлі кодпен кірген жоқсыз.
signin-totp-code-aal-sign-out = Осы құрылғыда жүйеден шығу
signin-totp-code-aal-sign-out-error = Кешіріңіз, жүйеден шығу кезінде мәселе туындады
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Растау
signin-totp-code-other-account-link = Басқа тіркелгіні қолдану
signin-totp-code-recovery-code-link = Кодты енгізуде мәселе бар ма?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Аутентификация коды керек
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Екі қадамды аутентификациямен кіру

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Бұл кіруді авторизациялау
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Эл. поштаңызды { $email } адресіне жіберілген авторизация кодына тексеріңіз.
signin-unblock-code-input = Авторизация кодын енгізіңіз
signin-unblock-submit-button = Жалғастыру
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Авторизация коды керек
signin-unblock-code-incorrect-length = Авторизация коды 8 таңбадан тұруы керек
signin-unblock-code-incorrect-format-2 = Авторизация кодында тек әріптер және/немесе сандар болуы мүмкін
signin-unblock-resend-code-button = Кіріс немесе спам бумасында жоқ па? Қайта жіберу
signin-unblock-support-link = Бұл неліктен орын алады?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Бұл кіруді авторизациялау

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Эл. пошта адресіңізді растаңыз
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Өзіңіздің <span>{ -product-mozilla-account } тіркелгіңіз</span> үшін растау кодын енгізіңіз
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = <email>{ $email }</email> адресіне жіберілген кодты 5 минут ішінде енгізіңіз.
confirm-signup-code-input-label = 6-цифрлық кодты енгізіңіз
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Растау
confirm-signup-code-sync-button = Синхрондауды бастау
confirm-signup-code-code-expired = Кодтың мерзімі бітті ме?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Жаңа кодты эл. поштамен жіберу.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Жаңа кодты { $seconds } секундтан кейін электрондық пошта арқылы жіберу
       *[other] Жаңа кодты { $seconds } секундтан кейін электрондық пошта арқылы жіберу
    }
confirm-signup-code-success-alert = Тіркелгі сәтті расталды
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Растау коды қажет
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } сіз кіргеннен кейін электрондық пошта маскасын пайдалануға қайта жіберуге тырысады.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Парольді жасау
signup-relay-info = Маскамен жасырылған эл. пошталарды қауіпсіз басқару және { -brand-mozilla } қауіпсіздік құралдарына кіру үшін пароль керек.
signup-sync-info = { -brand-firefox } қолданатын әр жерде парольдер, бетбелгілерді және т.б. синхрондаңыз.
signup-sync-info-with-payment = { -brand-firefox } қолданатын әр жерде парольдер, төлем әдірстері, бетбелгілерді және т.б. синхрондаңыз.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Эл. поштаны өзгерту
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Тіркелгіңізді жасаңыз

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Синхрондау іске қосулы
signup-confirmed-sync-success-banner = { -product-mozilla-account } расталған
signup-confirmed-sync-button = Шолуды бастау
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Парольдер, төлем әдістері, адрестер, бетбелгілер, тарих және тағы басқаларыңыз { -brand-firefox } пайдаланатын барлық жерде синхрондала алады.
signup-confirmed-sync-description-v2 = Парольдер, адрестер, бетбелгілер, тарих және тағы басқаларыңыз { -brand-firefox } пайдаланатын барлық жерде синхрондала алады.
signup-confirmed-sync-add-device-link = Басқа құрылғыны қосу
signup-confirmed-sync-manage-sync-button = Синхрондауды басқару
signup-confirmed-sync-set-password-success-banner = Синхрондау паролі жасалды
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Синхрондау іске қосулы

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } жаңартуы керек
update-firefox-description = Сіздің { -product-mozilla-account } тіркелгіңіз { -brand-firefox } бұл нұсқасында қолдау көрсетілмейтін мүмкіндіктерді пайдаланады. Жалғастыру үшін { -brand-firefox } соңғы нұсқасын жүктеп алып, орнатыңыз.
update-firefox-download-button = Соңғы нұсқасын жүктеп алу
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } жаңартуы керек
