# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Banner component

resend-code-success-banner-heading = Новый код был отправлен на вашу электронную почту.
resend-link-success-banner-heading = Новая ссылка была отправлена на вашу электронную почту.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Добавьте { $accountsEmail } в свои контакты, чтобы обеспечить корректную доставку писем.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Назад
button-back-title = Назад

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = Скачать и продолжить
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = К сожалению, при скачивании ключа восстановления аккаунта произошла ошибка.

## ButtonPasskeySignin

button-passkey-signin = Войти с ключом доступа
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Защищённый вход…

## Dark mode toggle

dark-mode-toggle-light = Светлая
dark-mode-toggle-dark = Тёмная
dark-mode-toggle-system = Системная
dark-mode-toggle-label = Переключить тему

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = Скачаны
datablock-copy =
    .message = Скопированы
datablock-print =
    .message = Распечатаны

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Код скопирован
        [few] Коды скопированы
       *[many] Коды скопированы
    }
datablock-download-success =
    { $count ->
        [one] Код скачан
        [few] Коды скачаны
       *[many] Коды скачаны
    }
datablock-print-success =
    { $count ->
        [one] Код распечатан
        [few] Коды распечатаны
       *[many] Коды распечатаны
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Скопировано

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (приблизительно)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (приблизительно)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (приблизительно)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (приблизительно)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Местоположение неизвестно
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } в { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } на { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP-адрес: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Установите { -brand-firefox }, где бы вы ни находились
firefox-promo-banner-mobile-description = Синхронизируйте свои вкладки, закладки и пароли между своими устройствами. Кроме того, всё остаётся надёжно зашифрованным.
firefox-promo-banner-mobile-cta = Подключить устройство
firefox-promo-banner-switch-heading = Быстро переключается. Легко осваивается.
firefox-promo-banner-switch-description = При переходе на { -brand-firefox }, вы можете перенести свои закладки, пароли, историю и многое другое, чтобы начать сёрфинг, не теряя ни секунды.
firefox-promo-banner-switch-cta = Перейти на { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Нижний колонтитул
# Link to the Mozilla accounts help site
footer-help-link = Справка
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Язык и тема
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Язык
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Тема
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Тема

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Пароль
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Повторите пароль
form-password-with-inline-criteria-signup-submit-button = Создать аккаунт
form-password-with-inline-criteria-reset-new-password =
    .label = Новый пароль
form-password-with-inline-criteria-confirm-password =
    .label = Подтвердите пароль
form-password-with-inline-criteria-reset-submit-button = Создать новый пароль
form-password-with-inline-criteria-old-password-label =
    .label = Старый пароль
form-password-with-inline-criteria-change-password-submit-button = Сменить пароль
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Пароль
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Повторите пароль
form-password-with-inline-criteria-set-password-submit-button = Начать синхронизацию
form-password-with-inline-criteria-match-error = Пароли не совпадают
form-password-with-inline-criteria-sr-too-short-message = Пароль должен содержать не менее 8 символов.
form-password-with-inline-criteria-sr-not-email-message = Пароль не должен содержать ваш адрес электронной почты.
form-password-with-inline-criteria-sr-not-common-message = Пароль не должен быть часто используемым паролем.
form-password-with-inline-criteria-sr-requirements-met = Введённый пароль соответствует всем требованиям к паролям.
form-password-with-inline-criteria-sr-passwords-match = Введённые пароли совпадают.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Это обязательное поле

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Введите { $codeLength }-значный код для продолжения
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Введите для продолжения код из { $codeLength } символов
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Ключ восстановления аккаунта { -brand-firefox }
get-data-trio-title-backup-verification-codes = Резервные коды аутентификации
get-data-trio-download-2 =
    .aria-label = Скачать
    .title = Скачать
get-data-trio-copy-2 =
    .aria-label = Скопировать
    .title = Скопировать
get-data-trio-print-2 =
    .aria-label = Печать
    .title = Печать

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Предупреждение
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Внимание
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Предупреждение
authenticator-app-aria-label =
    .aria-label = Приложение-аутентификатор
backup-codes-icon-aria-label-v2 =
    .aria-label = Резервные коды аутентификации включены
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Резервные коды аутентификации отключены
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Восстановление по SMS включено
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Восстановление по SMS отключено
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Канадский флаг
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = Флажок
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Успешно
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Включено
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Стрелка вправо
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Закрыть сообщение
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Код
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Изменить
error-icon-aria-label =
    .aria-label = Ошибка
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Информация
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Флаг США
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Загрузка
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Ключ доступа
hearts-broken-image-aria-label =
    .aria-label = Компьютер, мобильный телефон и изображение разбитого сердца на каждом
hearts-verified-image-aria-label =
    .aria-label = Компьютер, мобильный телефон и планшет с пульсирующим сердцем на каждом
signin-recovery-code-image-description =
    .aria-label = Документ, содержащий скрытый текст.
signin-totp-code-image-label =
    .aria-label = Устройство со скрытым 6-значным кодом.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Иллюстрация для представления ключа восстановления аккаунта.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Иллюстрация для представления ключа восстановления аккаунта.
password-image-aria-label =
    .aria-label = Иллюстрация, показывающая ввод пароля.
lightbulb-aria-label =
    .aria-label = Иллюстрация, показывающая создание подсказки хранилища.
email-code-image-aria-label =
    .aria-label = Иллюстрация для представления электронного письма, содержащего код.
recovery-phone-image-description =
    .aria-label = Мобильное устройство, получающее код в виде текстового сообщения.
recovery-phone-code-image-description =
    .aria-label = Код, полученный на мобильное устройство.
backup-recovery-phone-image-aria-label =
    .aria-label = Мобильное устройство с возможностью отправки текстовых SMS-сообщений
backup-authentication-codes-image-aria-label =
    .aria-label = Экран устройства с кодами
sync-clouds-image-aria-label =
    .aria-label = Облака со значком синхронизации
confetti-falling-image-aria-label =
    .aria-label = Анимированное падающее конфетти
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = Окно { -brand-firefox } с круговым значком с зелёным флажком и «VPN», указывающим, что VPN активен.
sync-devices-image-aria-label =
    .aria-label = Окно браузера на компьютере и мобильном телефоне, оба синхронизируемые, с талисманом { -brand-firefox } рядом с ними
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = Логотип { -brand-firefox }
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Иллюстрация для успешной смены пароля.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = Вы вошли в { -brand-firefox }.
inline-recovery-key-setup-create-header = Защитите свой аккаунт
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Уделите минуту на защиту своих данных?
inline-recovery-key-setup-info = Создайте ключ восстановления аккаунта, это позволит вам восстановить синхронизированные данные о просмотре, если забудете пароль.
inline-recovery-key-setup-start-button = Создать ключ восстановления аккаунта
inline-recovery-key-setup-later-button = Сделать это позже

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Скрыть пароль
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Показать пароль
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Ваш пароль в данный момент виден на экране.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Ваш пароль сейчас скрыт.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Ваш пароль теперь виден на экране.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Ваш пароль теперь скрыт.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Выберите страну
input-phone-number-enter-number = Введите номер телефона
input-phone-number-country-united-states = США
input-phone-number-country-canada = Канада

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Ссылка для сброса пароля повреждена
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Ссылка для подтверждения повреждена
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Ссылка повреждена
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = Сообщить о повреждённой ссылке
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = В ссылке, по которой вы щёлкнули, отсутствуют символы, и возможно она была повреждена вашим почтовым клиентом. Внимательно скопируйте адрес и попробуйте ещё раз.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Получить новую ссылку

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Помните ваш пароль?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = У вас есть ключ доступа или помните ваш пароль?
# link navigates to the sign in page
remember-password-signin-link = Войти

## Locale Toggle Component

locale-toggle-select-label = Выберите язык
locale-toggle-browser-default = Браузер по умолчанию
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Неверный запрос
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Ошибочный запрос

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Завершите сопряжение в приложении
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Закрыть эту страницу
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = Нажмите на <b>меню приложений</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Войдите</b>, а затем отсканируйте код
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Подробнее

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Выберите надёжный пароль, который вы не использовали на других сайтах. Убедитесь, что он соответствует требованиям безопасности:
password-strength-short-instruction = Выберите надёжный пароль:
password-strength-inline-min-length = Не менее 8 символов
password-strength-inline-not-email = Не ваш адрес электронной почты
password-strength-inline-not-common = Не часто используемый пароль
password-strength-inline-confirmed-must-match = Подтверждение соответствует новому паролю
password-strength-inline-passwords-match = Пароли совпадают

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Ваш телефон. Ваши правила.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Продолжайте с того места, на котором остановились, куда бы вы ни отправились
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Ваши вкладки и многое другое, готовые на вашем телефоне
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Браузер, которому вы доверяете, на вашем телефоне
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Тот же { -brand-firefox }. Другой экран.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Ваша приватность не должна ограничиваться здесь
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = Держите больше своего веб-сёрфинга при себе
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Ваш телефон мог бы использовать немного меньше шумов
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Спокойный веб-сёрфинг всегда с вами
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Отсканируйте, чтобы скачать мобильное приложение
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = QR-код, чтобы скачать мобильное приложение { -brand-firefox }. Наведите камеру телефона на правый нижний угол экрана, чтобы отсканировать его.

## Notification Promo Banner component

account-recovery-notification-cta = Создать
account-recovery-notification-header-value = Не потеряйте свои данные, если забудете пароль
account-recovery-notification-header-description = Создайте ключ восстановления аккаунта, чтобы восстановить синхронизированные данные о просмотре, если забудете пароль.
recovery-phone-promo-cta = Добавить телефон для восстановления
recovery-phone-promo-heading = Добавьте своему аккаунту дополнительную защиту с помощью телефона для восстановления
recovery-phone-promo-description = Теперь вы можете войти с одноразовым паролем из SMS, если не можете использовать приложение двухэтапной аутентификации.
recovery-phone-promo-info-link = Узнайте больше о восстановлении и риске подмены SIM-карт
promo-banner-dismiss-button =
    .aria-label = Скрыть баннер

## Ready component

ready-complete-set-up-instruction = Завершите настройку, введя свой новый пароль на других ваших устройствах с { -brand-firefox }.
manage-your-account-button = Управление вашим аккаунтом
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = Теперь вы готовы к использованию { $serviceName }
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Теперь вы готовы использовать настройки аккаунта
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Ваш аккаунт готов!
ready-continue = Продолжить
sign-in-complete-header = Вход подтверждён
sign-up-complete-header = Аккаунт подтверждён
primary-email-verified-header = Основная электронная почта подтверждена
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Вход подтверждён
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Аккаунт подтверждён
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Основная электронная почта подтверждена

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Места для хранения вашего ключа:
flow-recovery-key-download-storage-ideas-folder-v2 = Папка на защищённом устройстве
flow-recovery-key-download-storage-ideas-cloud = Надёжное облачное хранилище
flow-recovery-key-download-storage-ideas-print-v2 = Распечатанная физическая копия
flow-recovery-key-download-storage-ideas-pwd-manager = Менеджер паролей

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Добавьте подсказку, которая поможет найти ключ
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Эта подсказка должна помочь вам вспомнить, где вы сохранили ключ восстановления своего аккаунта. Мы можем показать её вам во время сброса пароля, чтобы восстановить ваши данные.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = Введите подсказку (необязательно)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Завершить
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = Подсказка должна содержать менее 255 символов.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = Подсказка не может содержать небезопасные символы Юникода. Допускаются только буквы, цифры, знаки препинания и символы.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Предупреждение
password-reset-chevron-expanded = Свернуть предупреждение
password-reset-chevron-collapsed = Развернуть предупреждение
password-reset-warning-review-sign-in-options = Проверьте параметры входа, чтобы сохранить данные браузера
password-reset-warning-have-key = У вас есть ключ восстановления аккаунта?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Используйте его, чтобы сбросить свой пароль и сохранить данные вашего браузера
password-reset-warning-signed-in-device = Всё ещё вошли на другом устройстве?
password-reset-warning-signed-in-device-description = Данные вашего браузера могут быть доступны. Сбросьте свой пароль, а затем войдите на этом устройстве, чтобы восстановить и синхронизировать свои данные.
password-reset-warning-restore-data-link = Узнайте, как восстановить данные браузера с устройства, на котором выполнен вход
password-reset-warning-new-device = Используете новое устройство, но не можете получить доступ к старым?
password-reset-warning-new-device-description = После сброса пароля зашифрованные данные браузера на серверах { -brand-firefox } не будут доступны на этом устройстве.

## Alert Bar

alert-bar-close-message = Закрыть сообщение

## User's avatar

avatar-your-avatar =
    .alt = Ваш аватар
avatar-default-avatar =
    .alt = Стандартный аватар

##

bento-menu-title-3 = Продукты { -brand-mozilla }
bento-menu-tagline = Больше продуктов от { -brand-mozilla }, которые защищают вашу конфиденциальность
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Браузер { -brand-firefox } для компьютеров
bento-menu-firefox-mobile = Браузер { -brand-firefox } для мобильных
bento-menu-made-by-mozilla = Создано { -brand-mozilla }

## Connect another device promo

connect-another-fx-mobile = Установите { -brand-firefox } на своё мобильное устройство
connect-another-find-fx-mobile-2 = Найдите { -brand-firefox } в { -google-play } и { -app-store }.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = Скачайте { -brand-firefox } в { -google-play }
connect-another-app-store-image-3 =
    .alt = Скачайте { -brand-firefox } в { -app-store }

## Connected services section

cs-heading = Подключённые службы
cs-description = Всё, что вы используете и где выполнили вход.
cs-cannot-refresh =
    К сожалению, при обновлении списка
    подключённых служб произошла ошибка
cs-cannot-disconnect = Клиент не найден, отключить не удалось
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = Вы вышли из { $service }.
cs-refresh-button =
    .title = Обновить подключённые службы
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Подключить устройство
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Отсутствующие или повторяющиеся элементы?
cs-disconnect-sync-heading = Отсоединиться от Синхронизации

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = Ваши данные веб-сёрфинга останутся на <span>{ $device }</span>, но оно больше не будет синхронизироваться с вашим аккаунтом.
cs-disconnect-sync-reason-3 = Какова главная причина отсоединения <span>{ $device }</span>?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Это устройство:
cs-disconnect-sync-opt-suspicious = Подозрительно
cs-disconnect-sync-opt-lost = Потеряно или украдено
cs-disconnect-sync-opt-old = Старое или заменено
cs-disconnect-sync-opt-duplicate = Дублируется
cs-disconnect-sync-opt-not-say = Не хочу говорить

##

cs-disconnect-advice-confirm = Хорошо, понятно
cs-disconnect-lost-advice-heading = Утерянное или украденное устройство отсоединено
cs-disconnect-lost-advice-content-3 = Поскольку ваше устройство было утеряно или украдено, для сохранения вашей информации в безопасности, вам следует сменить пароль своего { -product-mozilla-account(case: "genitive") } в настройках. Вам также следует изучить информацию производителя своего устройства об удалённом стирании своих данных.
cs-disconnect-suspicious-advice-heading = Подозрительное устройство отсоединено
cs-disconnect-suspicious-advice-content-2 = Если отсоединённое устройство действительно подозрительно, для сохранения вашей информации в безопасности, вам следует сменить пароль своего { -product-mozilla-account(case: "genitive") } в настройках. Вам также следует сменить любые другие пароли, которые вы сохраняли в { -brand-firefox }, набрав about:logins в адресной строке.
cs-sign-out-button = Выйти

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = Встроенный VPN в { -brand-firefox }

## Data collection section

dc-heading = Сбор и использование данных
dc-subheader-moz-accounts = { -product-mozilla-accounts(case: "nominative_uppercase") }
dc-subheader-ff-browser = Браузер { -brand-firefox }
dc-subheader-content-2 = Разрешить { -product-mozilla-accounts(case: "dative") } отправлять технические данные и данные взаимодействия в { -brand-mozilla }.
dc-subheader-ff-content = Чтобы просмотреть или обновить технические настройки и данные взаимодействия вашего { -brand-firefox }, откройте настройки { -brand-firefox } и перейдите в раздел «Приватность и Защита».
dc-opt-out-success-2 = Отказ подтверждён. { -product-mozilla-accounts(case: "nominative_uppercase") } не будут отправлять технические данные или данные о взаимодействии в { -brand-mozilla }.
dc-opt-in-success-2 = Спасибо! Отправка этих данных поможет нам улучшить { -product-mozilla-accounts(case: "nominative") }.
dc-opt-in-out-error-2 = К сожалению, при изменении вашей настройки сбора данных возникла проблема
dc-learn-more = Подробнее

## Synced data row

dc-subheader-synced-data = Синхронизированные данные
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = Удалять синхронизированные данные, хранящиеся на серверах { -brand-mozilla }. Это не приведет к автоматическому удалению данных на ваших устройствах или отключению синхронизации. Чтобы управлять тем, что синхронизируется на этом устройстве, <accountSettingsLink>перейдите в раздел «Аккаунт» и синхронизируйте</accountSettingsLink> в настройках { -brand-firefox }.
dc-synced-data-delete-button = Удалить синхронизированные данные
drop-down-menu-title-2 = Меню { -product-mozilla-account(case: "genitive") }
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Вы вошли как
drop-down-menu-sign-out = Выйти
drop-down-menu-sign-out-error-2 = К сожалению, при выходе возникла проблема

## Flow Container

flow-container-back = Назад

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Шаг 1 из 2
delete-sync-data-confirm-pwd-heading = Повторно введите пароль для безопасности
delete-sync-data-confirm-pwd-input-label = Введите пароль
delete-sync-data-confirm-pwd-submit-button = Продолжить

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Шаг 2 из 2
delete-sync-data-heading = Удалить синхронизированные данные?
delete-sync-data-content = Это приведет к удалению ваших синхронизированных данных с серверов { -brand-mozilla }, а не с ваших устройств. Если синхронизация включена, ваши данные будут синхронизироваться с серверами { -brand-mozilla }. Синхронизация будет продолжена, где бы вы ни вошли.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (это устройство)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Неизвестное устройство
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Выйдите, чтобы прекратить синхронизацию данных
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Выйти
delete-sync-data-cancel = Отмена
delete-sync-data-delete = Удалить
delete-sync-data-delete-and-sign-out = Удалить и выйти

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Повторно введите пароль для безопасности
flow-recovery-key-confirm-pwd-input-label = Введите пароль
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Создать ключ восстановления аккаунта
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Создать новый ключ восстановления аккаунта

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Создан ключ восстановления аккаунта — скачайте и сохраните его сейчас
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Этот ключ позволяет восстановить данные, если вы забудете пароль. Скачайте его сейчас и сохраните в удобном для вас месте — вы не сможете вернуться на эту страницу позже.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = Продолжить без скачивания

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Ключ восстановления аккаунта создан

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Создайте ключ восстановления аккаунта на случай, если вы забудете пароль
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Изменение вашего ключа восстановления аккаунта
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Мы шифруем данные просмотра — пароли, закладки и многое другое. Это отлично подходит для конфиденциальности, но вы можете потерять свои данные, если забудете пароль.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Вот почему создание ключа восстановления аккаунта так важно — вы можете использовать его для восстановления своих данных.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Начать
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = Отмена

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Подключение к вашему приложению для аутентификации
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>Шаг 1:</strong> Отсканируйте этот QR-код с помощью любого приложения для аутентификации, например, Duo или Google Authenticator.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = Штрих-код для настройки двухэтапной аутентификации. Отсканируйте его или выберите «Не можете отсканировать QR-код?» , чтобы получить секретный ключ настройки.
flow-setup-2fa-cant-scan-qr-button = Не можете отсканировать QR-код?
flow-setup-2fa-manual-key-heading = Введите код вручную
flow-setup-2fa-manual-key-instruction = <strong>Шаг 1:</strong> Введите этот код в нужное вам приложение для аутентификации.
flow-setup-2fa-scan-qr-instead-button = Вместо этого сканировать QR-код?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Узнайте больше о приложениях для аутентификации
flow-setup-2fa-button = Продолжить
flow-setup-2fa-step-2-instruction = <strong>Шаг 2:</strong> Введите код из вашего приложения для аутентификации.
flow-setup-2fa-input-label = Введите код из 6 цифр
flow-setup-2fa-code-error = Неверный или истёкший код. Проверьте своё приложение для аутентификации и попробуйте ещё раз.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Выберите метод восстановления
flow-setup-2fa-backup-choice-description = Это позволит вам войти, если у вас нет доступа к своему мобильному устройству или приложению для аутентификации.
flow-setup-2fa-backup-choice-phone-title = Телефон для восстановления
flow-setup-2fa-backup-choice-phone-badge = Проще всего
flow-setup-2fa-backup-choice-phone-info = Получите код восстановления в виде текстового сообщения. В настоящее время доступно в США и Канаде.
flow-setup-2fa-backup-choice-code-title = Резервные коды аутентификации
flow-setup-2fa-backup-choice-code-badge = Самый безопасный
flow-setup-2fa-backup-choice-code-info = Создавайте и сохраняйте одноразовые коды аутентификации.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Узнайте о риске восстановления и подмены SIM-карт

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Введите резервный код аутентификации
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Подтвердите, что вы сохранили коды, введя один из них. Без этих кодов вы не сможете войти, если у вас нет приложения для аутентификации.
flow-setup-2fa-backup-code-confirm-code-input = Введите 10-значный код
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Готово

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Сохраните резервные коды аутентификации
flow-setup-2fa-backup-code-dl-save-these-codes = Храните их в месте, о котором вы будете помнить. Если у вас нет доступа к приложению для аутентификации, вам нужно ввести один из них, чтобы войти.
flow-setup-2fa-backup-code-dl-button-continue = Продолжить

##

flow-setup-2fa-inline-complete-success-banner = Двухэтапная аутентификация включена
flow-setup-2fa-inline-complete-success-banner-description = Чтобы защитить все подключённые устройства, вам следует выйти из этого аккаунта везде, где вы используете его, а затем войти снова, используя новую двухэтапную аутентификацию.
flow-setup-2fa-inline-complete-backup-code = Резервные коды аутентификации
flow-setup-2fa-inline-complete-backup-phone = Телефон для восстановления
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Остался { $count } код
        [few] Осталось { $count } кода
       *[many] Осталось { $count } кодов
    }
flow-setup-2fa-inline-complete-backup-code-description = Это самый безопасный метод восстановления, если вы не можете войти с помощью своего мобильного устройства или приложения для аутентификации.
flow-setup-2fa-inline-complete-backup-phone-description = Это самый легкий способ восстановления, если вы не можете войти с помощью приложения для аутентификации.
flow-setup-2fa-inline-complete-learn-more-link = Как это защищает ваш аккаунт
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = Перейти в { $serviceName }
flow-setup-2fa-prompt-heading = Настроить двухэтапную аутентификацию
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } требует настройки двухэтапной аутентификации, чтобы обеспечить безопасность вашего аккаунта.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Вы успешно вошли с ключом доступа
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } также требует двухэтапную аутентификацию для вашего { -product-mozilla-account }. После настройки она больше не понадобится для входа с ключом доступа
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Для продолжения вы можете использовать любое из <authenticationAppsLink>этих приложений для аутентификации</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Продолжить

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Введите код подтверждения
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = Шестизначный код был отправлен на <span>{ $phoneNumber }</span> как текстовое сообщение. Срок действия данного кода истечёт через 5 минут.
flow-setup-phone-confirm-code-input-label = Введите код из 6 цифр
flow-setup-phone-confirm-code-button = Подтвердить
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Срок действия кода истёк?
flow-setup-phone-confirm-code-resend-code-button = Отправить код ещё раз
flow-setup-phone-confirm-code-resend-code-success = Код отправлен
flow-setup-phone-confirm-code-success-message-v2 = Телефон для восстановления добавлен
flow-change-phone-confirm-code-success-message = Телефон для восстановления изменён
flow-setup-phone-submit-number-heading = Подтвердите свой номер телефона
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = Вы получите текстовое сообщение от { -brand-mozilla } с кодом для подтверждения вашего номера телефона. Не сообщайте этот код никому.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Телефон для восстановления доступен только в США и Канаде. Номера VoIP и псевдонимы телефона не рекомендуются.
flow-setup-phone-submit-number-legal = Предоставляя свой номер телефона, вы соглашаетесь с тем, что мы будем хранить его, чтобы мы могли отправлять вам текстовые сообщения только для проверки аккаунта. За сообщение и передачу данных может взиматься плата.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Отправить код

## HeaderLockup component, the header in account settings

header-menu-open = Закрыть меню
header-menu-closed = Меню навигации по сайту
header-back-to-top-link =
    .title = Наверх
header-back-to-settings-link =
    .title = Вернуться к настройкам { -product-mozilla-account(case: "genitive") }
header-title-2 = { -product-mozilla-account(case: "nominative_uppercase") }
header-help = Помощь

## Linked Accounts section

la-heading = Связанные аккаунты
la-description = Вы разрешили доступ к следующим аккаунтам.
la-unlink-button = Отвязать
la-unlink-account-button = Отвязать
la-set-password-button = Установить пароль
la-unlink-heading = Отвязать от стороннего аккаунта
la-unlink-content-3 = Вы уверены, что хотите отвязать свой аккаунт? Отвязывание аккаунта не приведёт к автоматическому выходу из подключённых служб. Выход из них вам нужно будет выполнять вручную в разделе «‎Подключённые службы»‎.
la-unlink-content-4 = Перед отвязкой аккаунта необходимо установить пароль. Без пароля вы не сможете войти в систему после отсоединения своего аккаунта.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Закрыть
modal-cancel-button = Отмена
modal-default-confirm-button = Подтвердить

## ModalMfaProtected

modal-mfa-protected-title = Введите код подтверждения
modal-mfa-protected-subtitle = Помогите нам убедиться, что это вы изменяете информацию своего аккаунта
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationTime } минуты.
        [few] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationTime } минут.
       *[many] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationTime } минут.
    }
modal-mfa-protected-input-label = Введите код из 6 цифр
modal-mfa-protected-cancel-button = Отмена
modal-mfa-protected-confirm-button = Подтвердить
modal-mfa-protected-code-expired = Срок действия кода истёк?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = Отправить новый код по электронной почте.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Часы вашего устройства установлены неправильно. Исправьте дату и время устройства и попробуйте снова.

## Modal Verify Session

mvs-verify-your-email-2 = Подтвердите свою электронную почту
mvs-enter-verification-code-2 = Введите код подтверждения
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Пожалуйста, введите код подтверждения, который был отправлен на <email>{ $email }</email>, в течение 5 минут.
msv-cancel-button = Отмена
msv-submit-button-2 = Подтвердить

## Settings Nav

nav-settings = Настройки
nav-profile = Профиль
nav-security = Безопасность
nav-connected-services = Подсоединённые устройства
nav-data-collection = Сбор и использование данных
nav-paid-subs = Платные подписки
nav-email-prefs = Настройки эл. почты

## Page2faChange

page-2fa-change-title = Изменить двухэтапную аутентификацию
page-2fa-change-success = Двухэтапная аутентификация была обновлена
page-2fa-change-success-additional-message = Чтобы защитить все подключённые устройства, вам следует выйти из этого аккаунта везде, где вы используете его, а затем войти снова, используя новую двухэтапную аутентификацию.
page-2fa-change-totpinfo-error = При замене вашего приложения двухэтапной аутентификации произошла ошибка. Подождите некоторое время и попробуйте снова.
page-2fa-change-qr-instruction = <strong>Шаг 1:</strong> Отсканируйте этот QR-код с помощью любого приложения для аутентификации, например, Duo или Google Authenticator. Будет создано новое подключение, все старые подключения больше не будут работать.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Резервные коды аутентификации
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = При замене ваших резервных кодов аутентификации возникла проблема
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = При создании ваших резервных кодов аутентификации возникла проблема
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Резервные коды аутентификации обновлены
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Резервные коды аутентификации созданы
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Храните их в месте, о котором вы будете помнить. Ваши старые коды будут заменены после того, как вы совершите следующий шаг.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Подтвердите, что вы сохранили коды, введя один из них. Ваши старые резервные коды аутентификации будут отключены после завершения этого шага.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Некорректный резервный код аутентификации

## Page2faSetup

page-2fa-setup-title = Двухэтапная аутентификация
page-2fa-setup-totpinfo-error = При настройке двухэтапной аутентификации произошла ошибка. Подождите некоторое время и попробуйте снова.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Этот код неверен. Попробуйте снова.
page-2fa-setup-success = Двухэтапная аутентификация включена
page-2fa-setup-success-additional-message = Чтобы защитить все подключённые устройства, вам следует выйти везде, где вы используете этот аккаунт, а затем войти снова, используя двухэтапную аутентификацию.

## Avatar change page

avatar-page-title =
    .title = Фото профиля
avatar-page-add-photo = Добавить фото
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Сделать фото
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Удалить фото
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Переснять фото
avatar-page-cancel-button = Отмена
avatar-page-save-button = Сохранить
avatar-page-saving-button = Сохранение…
avatar-page-zoom-out-button =
    .title = Уменьшить
avatar-page-zoom-in-button =
    .title = Увеличить
avatar-page-rotate-button =
    .title = Повернуть
avatar-page-camera-error = Не удалось инициализировать камеру
avatar-page-new-avatar =
    .alt = новое фото профиля
avatar-page-file-upload-error-3 = При выгрузке фото вашего профиля возникла проблема
avatar-page-delete-error-3 = При удалении фото вашего профиля возникла проблема
avatar-page-image-too-large-error-2 = Размер файла изображения слишком велик для загрузки

## Password change page

pw-change-header =
    .title = Сменить пароль
pw-8-chars = Не менее 8 символов
pw-not-email = Не ваш адрес электронной почты
pw-change-must-match = Новый пароль совпадает с подтверждением
pw-commonly-used = Не часто используемый пароль
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Будьте в безопасности — не используйте пароли повторно. Ознакомьтесь с дополнительными советами по <linkExternal>созданию надёжных паролей</linkExternal>.
pw-change-cancel-button = Отмена
pw-change-save-button = Сохранить
pw-change-forgot-password-link = Забыли пароль?
pw-change-current-password =
    .label = Введите текущий пароль
pw-change-new-password =
    .label = Введите новый пароль
pw-change-confirm-password =
    .label = Подтвердите новый пароль
pw-change-success-alert-2 = Пароль изменён

## Password create page

pw-create-header =
    .title = Создать пароль
pw-create-success-alert-2 = Пароль установлен
pw-create-error-2 = К сожалению, при установке вашего пароля возникла проблема

## Delete account page

delete-account-header =
    .title = Удалить аккаунт
delete-account-step-1-2 = Шаг 1 из 2
delete-account-step-2-2 = Шаг 2 из 2
delete-account-confirm-title-4 = Возможно, вы подключили свой { -product-mozilla-account(case: "nominative") } к одному или нескольким из следующих продуктов { -brand-mozilla } или служб, которые обеспечивают вашу безопасность и продуктивность в Интернете:
delete-account-product-mozilla-account = { -product-mozilla-account(case: "nominative_uppercase") }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Синхронизация данных { -brand-firefox }
delete-account-product-firefox-addons = Дополнения { -brand-firefox }
delete-account-acknowledge = Пожалуйста, подтвердите, что при удалении вашего аккаунта:
delete-account-chk-box-1-v4 =
    .label = Все оплаченные вами подписки будут отменены
delete-account-chk-box-2 =
    .label = Вы можете потерять сохранённую информацию и возможности продуктов { -brand-mozilla }
delete-account-chk-box-3 =
    .label = Повторная активация с использованием этого адреса электронной почты может не восстановить вашу сохранённую информацию
delete-account-chk-box-4 =
    .label = Все расширения и темы, опубликованные вами на addons.mozilla.org, будут удалены
delete-account-continue-button = Продолжить
delete-account-delete-button-passwordless = Удалить аккаунт
delete-account-password-input =
    .label = Введите пароль
delete-account-cancel-button = Отмена
delete-account-delete-button-2 = Удалить

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Удалить синхронизированные данные
delete-sync-data-back-button-title = Вернуться в настройки
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Ваши синхронизированные данные были удалены с серверов { -brand-mozilla }.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Ваши синхронизированные данные были удалены с серверов { -brand-mozilla }. Данные будут синхронизироваться везде, где вы всё ещё залогинены.
delete-sync-data-error = Мы не смогли удалить ваши синхронизированные данные с серверов { -brand-mozilla }. Подождите некоторое время и попробуйте снова.
delete-sync-data-sign-out-error = Ваши синхронизированные данные были удалены с серверов { -brand-mozilla }. Мы не смогли выйти из некоторых устройств. Подождите некоторое время и попробуйте снова.

## Display name page

display-name-page-title =
    .title = Отображаемое имя
display-name-input =
    .label = Введите отображаемое имя
submit-display-name = Сохранить
cancel-display-name = Отмена
display-name-update-error-2 = При обновлении вашего отображаемого имени возникла проблема
display-name-success-alert-2 = Отображаемое имя обновлено

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Создание ключа доступа…
page-passkey-add-follow-prompts = Следуйте инструкциям на вашем устройстве.
page-passkey-add-cancel = Отменить

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Ключ доступа создан
page-passkey-add-error-system-v2 = При создании вашего ключа доступа произошла ошибка. Подождите некоторое время и попробуйте снова.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Недавняя активность аккаунта
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Показать больше
recent-activity-account-create-v2 = Аккаунт создан
recent-activity-account-disable-v2 = Аккаунт отключён
recent-activity-account-enable-v2 = Аккаунт включён
recent-activity-account-login-v2 = Инициирован вход в аккаунт
recent-activity-account-reset-v2 = Инициирован сброс пароля
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Ошибки доставки электронной почты удалены
recent-activity-account-login-failure = Попытка входа в аккаунт не удалась
recent-activity-account-two-factor-added = Двухэтапная аутентификация включена
recent-activity-account-two-factor-requested = Запрошена двухэтапная аутентификация
recent-activity-account-two-factor-failure = Двухэтапная аутентификация не удалась
recent-activity-account-two-factor-success = Двухэтапная аутентификация прошла успешно
recent-activity-account-two-factor-removed = Двухэтапная аутентификация отключена
recent-activity-account-password-reset-requested = Аккаунт запросил сброс пароля
recent-activity-account-password-reset-success = Сброс пароля аккаунта выполнен успешно
recent-activity-account-recovery-key-added = Ключ восстановления аккаунта включён
recent-activity-account-recovery-key-verification-failure = Ошибка проверки ключа восстановления аккаунта
recent-activity-account-recovery-key-verification-success = Проверка ключа восстановления аккаунта прошла успешно
recent-activity-account-recovery-key-removed = Ключ восстановления аккаунта удалён
recent-activity-account-password-added = Добавлен новый пароль
recent-activity-account-password-changed = Пароль изменён
recent-activity-account-secondary-email-added = Добавлен дополнительный адрес электронной почты
recent-activity-account-secondary-email-removed = Дополнительный адрес электронной почты удалён
recent-activity-account-emails-swapped = Основной и дополнительный адреса электронной почты поменялись местами
recent-activity-session-destroy = Вы вышли из сессии
recent-activity-account-recovery-phone-send-code = Код телефона для восстановления отправлен
recent-activity-account-recovery-phone-setup-complete = Настройка телефона для восстановления завершена
recent-activity-account-recovery-phone-signin-complete = Вход с использованием телефона для восстановления завершён
recent-activity-account-recovery-phone-signin-failed = Войти с использованием телефона для восстановления не удалось
recent-activity-account-recovery-phone-removed = Телефон для восстановления удалён
recent-activity-account-recovery-codes-replaced = Коды восстановления заменены
recent-activity-account-recovery-codes-created = Коды восстановления созданы
recent-activity-account-recovery-codes-signin-complete = Вход с кодами восстановления завершён
recent-activity-password-reset-otp-sent = Код подтверждения для сброса пароля отправлен
recent-activity-password-reset-otp-verified = Код подтверждения для сброса пароля подтверждён
recent-activity-must-reset-password = Требуется сброс пароля
recent-activity-account-recovery-phone-replace-complete = Телефон для восстановления изменён
recent-activity-account-recovery-phone-replace-failure = Замена телефона для восстановления не удалась
recent-activity-account-two-factor-replace-success = Двухэтапная аутентификация заменена
recent-activity-account-two-factor-replace-failure = Замена двухэтапной аутентификации не удалась
recent-activity-account-recovery-phone-setup-failed = Не удалось настроить телефон для восстановления
recent-activity-account-recovery-phone-reset-password-complete = Сброс пароля с помощью телефона для восстановления завершен
recent-activity-account-recovery-phone-reset-password-failed = Сбросить пароль с использованием телефона для восстановления не удалось
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Запрошена авторизация на изменение аккаунта
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Смена аккаунта авторизована
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Ошибка авторизации изменения аккаунта
recent-activity-account-passkey-registration-success = Ключ доступа добавлен
recent-activity-account-passkey-registration-failure = Регистрация ключа доступа не удалась
recent-activity-account-passkey-removed = Ключ доступа удалён
recent-activity-account-passkey-authentication-success = Вход с ключом доступа завершён
recent-activity-account-passkey-authentication-failure = Не удалось войти с ключом доступа
recent-activity-account-passwordless-login-otp-sent = Код для беспарольного входа отправлен
recent-activity-account-passwordless-login-otp-failed = Код беспарольного входа не сработал
recent-activity-account-passwordless-login-otp-verified = Код беспарольного входа подтверждён
recent-activity-account-passwordless-registration-complete = Беспарольная регистрация аккаунта завершена
recent-activity-account-recovery-codes-set = Набор кодов восстановления
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Ключ доступа включён для синхронизации
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Не удалось синхронизировать настройки с ключом доступа
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Доступ ключа доступа к синхронизации удалён
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Доступ ключа доступа к синхронизации не удалён
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = После сброса ключа доступа удалён доступ к синхронизации паролей
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Другая активность аккаунта

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Ключ восстановления аккаунта
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Вернуться в настройки

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Удалить номер телефона для восстановления
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Это удалит <strong>{ $formattedFullPhoneNumber }</strong> в качестве вашего телефона для восстановления.
settings-recovery-phone-remove-recommend = Мы рекомендуем вам сохранить этот метод, так как это проще, чем сохранять резервные коды аутентификации.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Если вы удалите его, убедитесь, что у вас все ещё есть сохранённые резервные коды аутентификации. <linkExternal>Сравните методы восстановления</linkExternal>
settings-recovery-phone-remove-button = Удалить номер телефона
settings-recovery-phone-remove-cancel = Отмена
settings-recovery-phone-remove-success = Телефон для восстановления удалён

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Добавить телефон для восстановления
page-change-recovery-phone = Изменить телефон для восстановления
page-setup-recovery-phone-back-button-title = Вернуться в настройки
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Изменить номер телефона

## Add secondary email page

add-secondary-email-step-1 = Шаг 1 из 2
add-secondary-email-error-2 = При добавлении этого адреса электронной почты возникла проблема
add-secondary-email-page-title =
    .title = Дополнительный адрес электронной почты
add-secondary-email-enter-address =
    .label = Введите адрес электронной почты
add-secondary-email-cancel-button = Отмена
add-secondary-email-save-button = Сохранить
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = Псевдонимы электронной почты не могут использоваться в качестве альтернативной электронной почты

## Verify secondary email page

add-secondary-email-step-2 = Шаг 2 из 2
verify-secondary-email-page-title =
    .title = Дополнительный адрес электронной почты
verify-secondary-email-verification-code-2 =
    .label = Введите код подтверждения
verify-secondary-email-cancel-button = Отмена
verify-secondary-email-verify-button-2 = Подтвердить
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Пожалуйста, введите код подтверждения, который был отправлен на <strong>{ $email }</strong>, в течение 5 минут.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } успешно добавлен
verify-secondary-email-resend-code-button = Отправить код подтверждения ещё раз

##

# Link to delete account on main Settings page
delete-account-link = Удалить аккаунт
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Вы успешно вошли. Ваш { -product-mozilla-account(case: "nominative") } и данные останутся активными.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Найдите, где находится ваша личная информация, и возьмите под контроль
# Links out to the Monitor site
product-promo-monitor-cta = Получить бесплатное сканирование
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Откройте для себя дополнительный уровень анонимного веб-сёрфинга и защиты.
# Links out to the VPN site
product-promo-vpn-cta = Получить { -product-mozilla-vpn-short }

## Profile section

profile-heading = Профиль
profile-picture =
    .header = Фото
profile-display-name =
    .header = Отображаемое имя
profile-primary-email =
    .header = Основной адрес электронной почты

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Шаг { $currentStep } из { $numberOfSteps }.

## Security section of Setting

security-heading = Безопасность
security-password =
    .header = Пароль
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Создан { $date }
security-not-set = Не настроена
security-action-create = Создать
security-set-password = Установите пароль для синхронизации и использования определённых функций безопасности аккаунта.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Просмотр последних действий в аккаунте
signout-sync-header = Время сессии истекло
signout-sync-session-expired = Извините, что-то пошло не так. Пожалуйста, выйдите из меню браузера и попробуйте ещё раз.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Время сессии истекло

## SubRow component

tfa-row-backup-codes-title = Резервные коды аутентификации
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Нет доступных кодов
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Остался { $numCodesAvailable } код
        [few] Осталось { $numCodesAvailable } кода
       *[many] Осталось { $numCodesAvailable } кодов
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Создать новые коды
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Добавить
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Это самый безопасный метод восстановления, если вы не можете использовать своё мобильное устройство или приложение для аутентификации.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Телефон для восстановления
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Номер телефона не добавлен
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Изменить
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Добавить
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Удалить
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Удалить телефон для восстановления
tfa-row-backup-phone-delete-restriction-v2 = Если вы хотите удалить резервный телефон для восстановления, добавьте резервные коды аутентификации или сначала отключите двухэтапную аутентификацию, чтобы избежать блокировки вашего аккаунта.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Это более простой способ восстановления, если вы не можете использовать своё приложение для аутентификации.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = Узнайте о риске подмены SIM-карт
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Создан: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Последнее использование: { $lastUsedDate }
passkey-sub-row-delete-title = Удалить ключ доступа
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = Удалить { $nickname }
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Удалить
passkey-delete-modal-heading = Удалить ваш ключ доступа?
passkey-delete-modal-content-v3 = Этот ключ доступа будет удалён из вашего аккаунта. Вам нужно войти, используя пароль, другой ключ доступа или связанный аккаунт.
passkey-delete-modal-cancel-button = Отмена
passkey-delete-modal-confirm-button = Удалить ключ доступа
passkey-delete-success = Ключ доступа удалён
passkey-delete-error = При удалении вашего ключа доступа произошла ошибка. Попробуйте снова через несколько минут.
passkey-sub-row-rename-title = Переименовать ключ доступа
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = Переименовать { $nickname }
passkey-rename-modal-heading = Переименовать ключ доступа
passkey-rename-modal-description = Введите новое имя для этого ключа доступа.
passkey-rename-input-label = Имя ключа доступа
passkey-rename-save-button = Сохранить
passkey-rename-cancel-button = Отмена
passkey-rename-error-empty = Введите имя для этого ключа доступа
passkey-rename-error-too-long = Имя должно содержать менее 256 символов.
passkey-rename-error-invalid = Допускаются только буквы, цифры, знаки препинания и символы.
passkey-rename-error-duplicate = Ключ доступа с таким именем уже существует
passkey-rename-success = Ключ доступа переименован
passkey-rename-error = При переименовании вашего ключа доступа возникла проблема. Попробуйте снова через несколько минут.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Отключить
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Включить
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Отправка…
switch-is-on = включено
switch-is-off = отключено

## Sub-section row Defaults

row-defaults-action-add = Добавить
row-defaults-action-change = Изменить
row-defaults-action-disable = Отключить
row-defaults-status = Нет

## UnitRowPasskey

passkey-row-header = Ключи доступа
passkey-row-enabled = Включён
passkey-row-not-set = Не настроен
passkey-row-action-create = Создать
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Создать ключ доступа
passkey-row-description = Сделайте вход проще и безопаснее, используя телефон или другое поддерживаемое устройство для входа в свой аккаунт.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Подробнее
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] Вы использовали все { $count } ключ доступа. Удалите ключ доступа, чтобы создать новый.
        [few] Вы использовали все { $count } ключа доступа. Удалите ключ доступа, чтобы создать новый.
       *[many] Вы использовали все { $count } ключей доступа. Удалите ключ доступа, чтобы создать новый.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Вы достигли максимально допустимого числа ключей доступа.

## Account recovery key sub-section on main Settings page

rk-header-1 = Ключ восстановления аккаунта
rk-enabled = Включён
rk-not-set = Не настроен
rk-action-create = Создать
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Изменить
rk-action-remove = Удалить
rk-key-removed-2 = Ключ восстановления аккаунта удалён
rk-cannot-remove-key = Ключ восстановления вашего аккаунта не может быть удалён.
rk-refresh-key-1 = Обновить ключ восстановления аккаунта
rk-content-explain = Восстановите свою информацию, если вы забудете свой пароль.
rk-cannot-verify-session-4 = К сожалению, при подтверждении вашей сессии возникла проблема
rk-remove-modal-heading-1 = Удалить ключ восстановления аккаунта?
rk-remove-modal-content-1 =
    При сбросе вашего пароля, вы не сможете
    воспользоваться ключами восстановления аккаунта для доступа к вашим данным. Это действие нельзя отменить.
rk-remove-error-2 = Ключ восстановления вашего аккаунта не может быть удалён
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Удалить ключ восстановления аккаунта

## Secondary email sub-section on main Settings page

se-heading = Дополнительный адрес электронной почты
    .header = Дополнительный адрес электронной почты
se-cannot-refresh-email = К сожалению, при обновлении этого адреса электронной почты произошла ошибка.
se-cannot-resend-code-3 = К сожалению, при повторной отправке кода подтверждения возникла проблема
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } теперь является вашим основным адресом электронной почты
se-set-primary-error-2 = К сожалению, при изменении вашего основного адреса электронной почты возникла проблема
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } успешно удалён
se-delete-email-error-2 = К сожалению, при удалении этого адреса электронной почты возникла проблема
se-verify-session-3 = Вам необходимо подтвердить свою текущую сессию для выполнения этого действия
se-verify-session-error-3 = К сожалению, при подтверждении вашей сессии возникла проблема
# Button to remove the secondary email
se-remove-email =
    .title = Удалить электронную почту
# Button to refresh secondary email status
se-refresh-email =
    .title = Обновить электронную почту
se-unverified-2 = не подтверждено
se-resend-code-2 =
    Требуется подтверждение. <button>Повторно отправьте код подтверждения</button>
    если его нет в вашей папке «Входящие» или «Спам».
# Button to make secondary email the primary
se-make-primary = Сделать основным
se-default-content = Получите доступ к своему аккаунту, если вы не можете войти в свой основной адрес электронной почты.
se-content-note-1 = Примечание: дополнительный адрес электронной почты не восстановит вашу информацию — для этого вам понадобится <a>ключ восстановления аккаунта</a>.
# Default value for the secondary email
se-secondary-email-none = Нет

## Two Step Auth sub-section on Settings main page

tfa-row-header = Двухэтапная аутентификация
tfa-row-enabled = Включена
tfa-row-disabled-status = Отключено
tfa-row-action-add = Добавить
tfa-row-action-disable = Отключить
tfa-row-action-change = Изменить
tfa-row-button-refresh =
    .title = Обновить двухэтапную аутентификацию
tfa-row-cannot-refresh =
    К сожалению, при обновлении двухэтапной
    аутентификации произошла ошибка.
tfa-row-enabled-description = Ваш аккаунт защищён двухэтапной аутентификацией. Вам нужно будет ввести одноразовый код-пароль из приложения для аутентификации при входе в { -product-mozilla-account(case: "nominative") }.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = Как это защищает ваш аккаунт
tfa-row-disabled-description-v2 = Помогите защитить свой аккаунт, используя стороннее приложение для аутентификации в качестве второго шага для входа.
tfa-row-cannot-verify-session-4 = К сожалению, при подтверждении вашей сессии возникла проблема
tfa-row-disable-modal-heading = Отключить двухэтапную аутентификацию?
tfa-row-disable-modal-confirm = Отключить
tfa-row-disable-modal-explain-1 =
    Вы не сможете отменить это действие. У вас также
    есть возможность <linkExternal>заменить свои резервные коды аутентификации</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = Двухэтапная аутентификация отключена
tfa-row-cannot-disable-2 = Двухэтапная аутентификация не может быть отключена
tfa-row-verify-session-info = Вам необходимо подтвердить свою текущую сессию для настройки двухэтапной аутентификации

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Продолжая, вы соглашаетесь со следующим:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Условия использования</termsLink> и <privacyLink>Уведомление о конфиденциальности</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Условия обслуживания</mozillaAccountsTos> и <mozillaAccountsPrivacy>Уведомление о конфиденциальности</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Продолжая, вы соглашаетесь с <mozillaAccountsTos>Условиями обслуживания</mozillaAccountsTos> и <mozillaAccountsPrivacy>Уведомлением о конфиденциальности</mozillaAccountsPrivacy>.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = или
continue-with-google-button = Продолжить с { -brand-google }
continue-with-apple-button = Продолжить с { -brand-apple }

## Auth-server based errors that originate from backend service

auth-error-102 = Неизвестный аккаунт
auth-error-103 = Неверный пароль
auth-error-105-2 = Неверный код подтверждения
auth-error-110 = Некорректный токен
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Совершено слишком много попыток. Пожалуйста, повторите позже.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Вы сделали слишком много попыток. Попробуйте снова { $retryAfter }.
auth-error-125 = Запрос заблокирован по соображениям безопасности
auth-error-129-2 = Вы ввели некорректный номер телефона. Пожалуйста, проверьте его и попробуйте снова.
auth-error-138-2 = Неподтверждённая сессия
auth-error-139 = Дополнительный адрес электронной почты должен отличаться от основного
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Этот адрес электронной почты зарезервирован другим аккаунтом. Подождите некоторое время и попробуйте снова или используйте другой адрес электронной почты.
auth-error-155 = TOTP-токен не найден
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Резервный код аутентификации не найден
auth-error-159 = Некорректный ключ восстановления аккаунта
auth-error-183-2 = Неверный или истёкший код подтверждения
auth-error-202 = Функция отключена
auth-error-203 = Система недоступна, подождите и повторите попытку
auth-error-206 = Не удалось создать пароль, пароль уже установлен
auth-error-214 = Номер телефона для восстановления уже существует
auth-error-215 = Номер телефона для восстановления не существует
auth-error-216 = Достигнут лимит текстовых сообщений
auth-error-218 = Не удалось удалить телефон для восстановления, отсутствуют резервные коды аутентификации.
auth-error-219 = Этот телефонный номер был зарегистрирован в слишком большом количестве аккаунтов. Пожалуйста, попробуйте другой номер.
auth-error-224 = Ключ доступа не найден
auth-error-225 = Ключ доступа уже зарегистрирован
auth-error-226 = Достигнут предел ключей доступа
auth-error-227 = Аутентификация по ключу доступа не удалась
auth-error-228 = Регистрация ключа доступа не удалась
auth-error-233 = Чтобы создать ключ доступа, настройте блокировку экрана, PIN-код, отпечаток пальца или распознавание лица на вашем устройстве или ключе безопасности. Затем попробуйте снова.
auth-error-238 = Проверка ключа доступа не удалась
auth-error-239 = Извините, мы не смогли удалить ваш аккаунт. Пожалуйста, попробуйте ещё раз или обратитесь в службу поддержки, если проблема не будет устранена.
auth-error-240 = Этот аккаунт отключён
auth-error-999 = Непредвиденная ошибка
auth-error-1001 = Попытка входа отменена
auth-error-1002 = Время сессии истекло. Войдите, чтобы продолжить.
auth-error-1003 = Локальное хранилище или куки по-прежнему отключены
auth-error-1008 = Ваш новый пароль должен быть другим
auth-error-1010 = Введите правильный пароль
auth-error-1011 = Введите действующий адрес электронной почты
auth-error-1018 = Ваше письмо для подтверждения только что вернулось. Опечатка в электронной почте?
auth-error-1020 = Ошибка при наборе адреса электронной почты? firefox.com не является корректной службой электронной почты
auth-error-1031 = Вы должны ввести свой возраст, чтобы зарегистрироваться
auth-error-1032 = Для регистрации вы должны ввести корректный возраст
auth-error-1054 = Неверный код двухэтапной аутентификации
auth-error-1056 = Некорректный резервный код аутентификации
auth-error-1062 = Некорректное перенаправление
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = Ошибка при наборе адреса электронной почты? { $domain } не является корректной службой электронной почты
auth-error-1066 = Псевдонимы электронной почты не могут быть использованы для создания аккаунта.
auth-error-1067 = Опечатка в электронной почте?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = Номер, заканчивающийся на { $lastFourPhoneNumber }
oauth-error-1000 = Что-то пошло не так. Пожалуйста, закройте эту вкладку и попробуйте ещё раз.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# User cancelled or dismissed the browser prompt, or the authenticator could not satisfy the options
passkey-registration-error-not-allowed = Ошибка установки ключа доступа или он недоступен. Попробуйте ещё раз или выберите другой метод.
# Shown on NotAllowedError when the account already has passkeys (excludeCredentials was sent).
# Firefox collapses user-cancel and duplicate-authenticator into the same error, but duplicate is
# the far more likely cause when the user has existing passkeys, so we state it plainly.
passkey-registration-error-not-allowed-existing = Установка ключа доступа недоступна с этим устройством. Либо устройство уже зарегистрировано, либо процесс настройки был отменен.
# The ceremony timed out before the user responded
passkey-registration-error-timeout = Установка ключа доступа была отменена. Попробуйте снова.
passkey-registration-canceled-v2 = Для установки ключа доступа истекло время ожидания или она была отменена.
# Link label appended after passkey-registration-canceled-v2, opens a SUMO support article.
passkey-registration-canceled-link = Узнать больше
# Browser or platform does not support passkeys or the requested options (e.g., user verification, discoverable credential).
passkey-registration-error-not-supported-v2 = Браузер или устройство не поддерживают ключ доступа.
# Link label appended after passkey-registration-error-not-supported-v2, opens a SUMO support article.
passkey-registration-error-not-supported-link = Подробнее
# Generic fallback shown when passkey setup fails for an indeterminate reason.
# Keep the tone neutral; do not imply the device is unsupported or that the user cancelled.
# "method" here means an alternative way to create the passkey (e.g. another password manager or security key), not a different account or sign-in option.
passkey-registration-error-could-not-complete = Установка ключа доступа не может быть завершена. Попробуйте другой метод или устройство.
# Link label appended after passkey-registration-error-could-not-complete, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Узнать больше
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe, wrong domain)
passkey-registration-error-security = На этой странице нельзя устанавливать ключи доступа. Используйте безопасный сайт и попробуйте снова.
# A credential for this RP already exists on the authenticator (excludeCredentials match)
passkey-registration-error-invalid-state = Этот ключ доступа уже зарегистрирован. Используйте его, чтобы войти или добавить другой ключ доступа.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-registration-error-not-readable = Мы не смогли получить доступ к аутентификатору. Попробуйте ещё раз или выберите другой метод.
# Attestation constraints or device-specific restrictions can't be met
passkey-registration-error-constraint = Установка ключа доступа недоступна с этим устройством. Попробуйте другой метод или устройство.
# Catch-all for unexpected errors during registration (TypeError, DataError, EncodingError, OperationError, UnknownError)
passkey-registration-error-unexpected = Не удалось установить ключ доступа. Попробуйте ещё раз или выберите другой метод.
# Shown as a warning (not error) banner when a passkey sign-in is cancelled, no passkey is
# available on this device, or the authenticator can't satisfy the request. Copy stays neutral and
# points the user to another way to sign in.
passkey-authentication-trouble-heading = Не удалось войти с помощью ключа доступа
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Попробуйте ещё раз или используйте другой способ входа.
# Label for the support link in the passkey sign-in trouble message; opens a SUMO article about
# using passkeys.
passkey-authentication-trouble-link = Как использовать ключи доступа
# User cancelled or dismissed the browser prompt, or no passkey is available / verification failed
passkey-authentication-error-not-allowed = Вход с ключом доступа не удался или недоступен. Попробуйте ещё раз или выберите другой метод.
# User already registered a device
passkey-authentication-error-not-allowed-existing = Установка ключа доступа недоступна с этим устройством. Пожалуйста, попробуйте ещё раз или выберите другой метод.
# The ceremony timed out before the user responded
passkey-authentication-error-timeout = Время ожидания запроса ключа истекло. Повторите попытку.
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Время ожидания входа по ключу доступа истекло. Попробуйте снова.
# Browser or platform does not support passkeys
passkey-authentication-error-not-supported-v2 = Браузер или устройство не поддерживают ключ доступа.
# RP ID / origin mismatch, or insecure context (e.g., embedded iframe)
passkey-authentication-error-security = На этой странице нельзя использовать ключи доступа. Убедитесь, что вы находитесь на правильном защищённом сайте, и попробуйте снова.
# Unexpected credential state during authentication
passkey-authentication-error-invalid-state = Что-то пошло не так с вашим ключом доступа. Попробуйте ещё раз или используйте другой способ входа.
# Authenticator I/O failure (e.g., security key disconnected mid-ceremony)
passkey-authentication-error-not-readable = Мы не смогли получить доступ к аутентификатору. Попробуйте ещё раз или используйте другой способ входа.
# Catch-all for unexpected errors during authentication (TypeError, DataError, EncodingError, ConstraintError, OperationError, UnknownError)
passkey-authentication-error-unexpected = Что-то пошло не так. Попробуйте ещё раз или выберите другой способ входа.
# Server returned 404 PASSKEY_NOT_FOUND — the assertion was for a credential
# that no longer exists on the account (e.g., the user deleted the passkey
# from their account but the authenticator still has the credential).
passkey-authentication-error-not-found = Ключ доступа не распознан. Используйте другой способ входа.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = Вы вошли в { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = Электронная почта подтверждена
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Вход подтверждён
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Войти в { -brand-firefox } на этом устройстве, чтобы завершить настройку
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Войти
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Всё ещё добавляете устройства? Войдите в { -brand-firefox } на другом устройстве, чтобы завершить настройку
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Войдите в { -brand-firefox } на другом устройстве, чтобы завершить настройку
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Хотите получить свои вкладки, закладки и пароли на другом устройстве?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Подключить другое устройство
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Не сейчас
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Войдите в { -brand-firefox } для Android, чтобы завершить настройку
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Войдите в { -brand-firefox } для iOS, чтобы завершить настройку
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Подключить другое устройство

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Требуется локальное хранилище и куки
cookies-disabled-enable-prompt-2 = Пожалуйста, включите куки и локальное хранилище в вашем браузере для доступа к { -product-mozilla-account(case: "dative") }. Если вы включите их, браузер сможет запоминать ваши сессии.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Попробовать снова
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Подробнее
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Требуется куки и локальное хранилище

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Войдите или создайте аккаунт
index-header = Введите ваш адрес эл. почты
index-sync-header = Перейдите в свой { -product-mozilla-account(case: "nominative") }
index-sync-subheader = Синхронизируйте свои пароли, вкладки и закладки везде, где используете { -brand-firefox }.
index-relay-header = Создать псевдоним электронной почты
index-relay-subheader = Укажите адрес электронной почты, на который вы хотите пересылать письма с вашего замаскированного адреса электронной почты.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = Перейти к { $serviceName }
index-subheader-default = Перейти к настройкам аккаунта
index-cta = Зарегистрироваться или войти
index-account-info = { -product-mozilla-account(case: "nominative_uppercase") } также открывает доступ к другим продуктам { -brand-mozilla } для защиты приватности.
index-email-input =
    .label = Введите ваш адрес эл. почты
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Аккаунт успешно удалён
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Ваши синхронизированные данные были удалены с серверов { -brand-mozilla }.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Ваши синхронизированные данные были удалены с серверов { -brand-mozilla }. Данные будут синхронизироваться везде, где вы всё ещё залогинены.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Ваше письмо для подтверждения только что вернулось. Опечатка в электронной почте?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Пропустить пароль в следующий раз?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Вы вошли, и синхронизация включена
inline-passwordless-sync-setup-heading = Пропустить пароль в следующий раз?
inline-passwordless-sync-setup-description = Используйте этот ключ доступа для более быстрого входа.
inline-passwordless-sync-setup-enable-button = Включить ключ доступа
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Включаю…
inline-passwordless-sync-setup-not-now-button = Не сейчас
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Этот ключ доступа включён для входа в синхронизацию
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Подтверждение ключа доступа не завершено
inline-passwordless-sync-setup-error-cancelled-description = Подтвердите с помощью ключа доступа, чтобы пропустить пароль в следующий раз.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Мы не смогли включить этот ключ доступа для входа в синхронизацию. В следующий раз вам понадобится пароль.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Ой! Мы не смогли создать ключ восстановления вашего аккаунта. Подождите некоторое время и попробуйте снова.
inline-recovery-key-setup-recovery-created = Ключ восстановления аккаунта создан
inline-recovery-key-setup-download-header = Защитите свой аккаунт
inline-recovery-key-setup-download-subheader = Скачать и сохранить его сейчас
inline-recovery-key-setup-download-info = Храните этот ключ в удобном для вас месте — вы не сможете вернуться на эту страницу позже.
inline-recovery-key-setup-hint-header = Рекомендация по безопасности
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Создать ключ восстановления аккаунта
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Загрузить ваш ключ восстановления аккаунта
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Добавить подсказку ключа восстановления
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Выберите метод восстановления
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Сохраните ваши резервные коды
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Подтвердите резервный код
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Добавить телефон для восстановления
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Подтвердите ваш телефон для восстановления
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = Двухэтапная аутентификация включена

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Отменить настройку
inline-totp-setup-continue-button = Продолжить
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = Добавьте в свой аккаунт ещё один уровень защиты, включив использование кодов аутентификации от одного из <authenticationAppsLink>этих приложений для авторизации</authenticationAppsLink>.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = Включите двухэтапную аутентификацию, <span>для перехода к настройкам аккаунта</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Включите двухэтапную аутентификацию, <span>для перехода к { $serviceName }</span>
inline-totp-setup-ready-button = Готово
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = Отсканируйте код аутентификации <span>для перехода к { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = Введите код вручную <span>для перехода к { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = Отсканируйте код аутентификации, <span>для перехода к настройкам аккаунта</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = Введите код вручную <span>для перехода к настройкам аккаунта</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Введите этот секретный ключ в приложение для аутентификации. <toggleToQRButton>Сканировать QR-код вместо этого?</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Отсканируйте QR-код в приложении для аутентификации, а затем введите предоставленный им код аутентификации. <toggleToManualModeButton>Не можете отсканировать код?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = По завершении оно начнёт генерировать коды аутентификации, которые вы сможете ввести.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Код аутентификации
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Требуется код аутентификации
tfa-qr-code-alt = Используйте код { $code } для настройки двухэтапной аутентификации в поддерживаемых приложениях.
inline-totp-setup-page-title = Двухэтапная аутентификация
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = Настроить двухэтапную аутентификацию
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Подключить ваше приложение для аутентификации

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Страница не найдена
page-not-found-description = Запрошенная вами страница не найдена. Мы уведомлены об этом и исправим все ссылки, которые могут быть сломаны.
page-not-found-home-button = Домой
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Страница не найдена

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Вы только что вошли в { -brand-firefox }?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Да, подтвердить устройство
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Если это были не вы, <a>смените пароль</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = Подтвердите вход в { -brand-firefox }

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Устройство подключено
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Теперь вы синхронизируетесь с: { $deviceFamily } на { $deviceOS }
pair-auth-complete-sync-benefits-text = Теперь вы можете просматривать свои открытые вкладки, пароли и закладки на всех устройствах.
pair-auth-complete-see-tabs-button = Просмотреть вкладки на синхронизированных устройствах
pair-auth-complete-manage-devices-link = Управление устройствами

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Вы готовы отправить несколько вкладок
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceFamily } для { $deviceOS } подключено.
pair-auth-complete-send-tab-benefits = Вы можете мгновенно обмениваться открытыми вкладками, паролями и закладками между устройствами.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Устройство подключено
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Можно отправлять вкладки

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = Введите код аутентификации, <span>для перехода к настройкам аккаунта</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = Введите код аутентификации <span>для перехода к { $serviceName }</span>
auth-totp-instruction = Откройте своё приложение для аутентификации и введите предоставленный им код аутентификации.
auth-totp-input-label = Введите код из 6 цифр
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Подтвердить
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Требуется код аутентификации
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = Соединение с двухэтапной аутентификацией

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Теперь требуется одобрение <span>на другом устройстве</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Подтвердите на другом устройстве

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Сопряжение устройств не удалось
pair-failure-message-v2 = Установка не может быть завершена. Пожалуйста, войдите, используя свой адрес электронной почты.
pair-failure-try-again-link = Попробовать снова
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Сопряжение устройств не удалось

## Pair index page

pair-sync-header = Синхронизация { -brand-firefox } на вашем телефоне или планшете
pair-cad-header-v2 = Подключить другое устройство
pair-already-have-firefox-paragraph = Уже установили { -brand-firefox } на свой телефон или планшет?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Синхронизируйте своё устройство
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = или скачайте
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Отсканируйте, чтобы скачать { -brand-firefox } для мобильных устройств, или отправьте себе <linkExternal>ссылку на скачивание</linkExternal>.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Не сейчас
pair-take-your-data-message = Берите вкладки, закладки и пароли с собой везде, где используете { -brand-firefox }.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Начать
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR-код

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = Синхронизируйте свою работу с { -brand-firefox }
# Description shown on the choice screen
pair-choice-description = Просматривайте сохранённые пароли, вкладки, историю просмотров и многое другое — на всех ваших устройствах.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Скачайте или откройте { -brand-firefox } на устройстве, на которое вы хотите отправлять вкладки
# Legend for the radio button fieldset
pair-choice-legend = Выберите один из вариантов для продолжения:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = У меня уже установлен { -brand-firefox } для мобильных устройств
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Запустите синхронизацию сейчас, если на вашем мобильном устройстве уже установлен { -brand-firefox }.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = У меня нет { -brand-firefox } для мобильных устройств
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Скачайте { -brand-firefox } на мобильное устройство, а затем запустите синхронизацию.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Продолжить
# Success banner shown after signing in
pair-signed-in-successfully = Вы успешно вошли!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Аккаунт создан. Сейчас вы синхронизируетесь.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Пароль создан. Сейчас вы синхронизируетесь.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Скачайте { -brand-firefox } для мобильных устройств
# Description for the download screen
pair-download-description = Чтобы синхронизировать { -brand-firefox } на вашем телефоне или планшете, вам сначала нужно скачать { -brand-firefox } для мобильных устройств. Вот как это сделать:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>Шаг { $stepNumber }</b>: Скачайте { -brand-firefox }, отсканировав этот QR-код камерой своего мобильного устройства:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>Шаг { $stepNumber }</b>: Выберите «Продолжить для синхронизации», чтобы синхронизировать работу { -brand-firefox } на мобильном устройстве.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Продолжить для синхронизации
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Подключить другое устройство
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Отправить вкладки на другое устройство
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Скачайте { -brand-firefox } для мобильных устройств

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Устройство подключено
pair-success-message-2 = Сопряжение прошло успешно.
pair-success-tab-close-message = Эта вкладка будет автоматически закрыта { -brand-firefox }.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Устройство подключено

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = Подтвердите сопряжение <span>для { $email }</span>
pair-supp-allow-confirm-button = Подтвердить сопряжение
pair-supp-allow-cancel-link = Отмена
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Подтвердить сопряжение

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Теперь требуется подтверждение <span>на другом устройстве</span>
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Подтвердите на другом устройстве

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Сопряжение с помощью приложения
pair-unsupported-message = Вы использовали системную камеру? Вы должны выполнить сопряжение в приложении { -brand-firefox }.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Ой! Похоже, вы не используете { -brand-firefox }.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = Перейдите к { -brand-firefox } и откройте эту страницу, чтобы подключить другое устройство.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Ой! Похоже, вы не используете { -brand-firefox }.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Подключение мобильного устройства к вашему { -product-mozilla-account }
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Откройте { -brand-firefox } на своем компьютере, посетите <b>firefox.com/pair</b> и следуйте инструкциям на экране, чтобы подключить мобильное устройство.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Подробнее
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ой! Что-то пошло не так.
pair-unsupported-desktop-firefox-fallback-message-v2 = Пожалуйста, закройте эту вкладку и попробуйте ещё раз.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = Требуется { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Сопряжение с помощью приложения
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Подключите ваше мобильное устройство
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Что-то пошло не так

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Подтвердить вход?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Да, подтвердить вход
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Не вы? <changePassword>Смените свой пароль</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Подтвердить вход

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Продолжите на вашем мобильном устройстве
pair2-authority-continue-on-mobile-description = Следуйте инструкциям на вашем телефоне или планшете.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Отмена
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Продолжите на вашем мобильном устройстве

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Откройте { -brand-firefox } для синхронизации
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Чтобы настроить синхронизацию между устройствами, откройте { -brand-firefox } на этом устройстве и посетите <b>firefox.com/pair</b>.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = Скачать { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Откройте { -brand-firefox } для синхронизации

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Отсканируйте для подключения мобильного устройства
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = Отсканируйте QR-код своим телефоном или планшетом, чтобы синхронизировать ваши закладки { -brand-firefox }, вкладки и многое другое.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = QR-код для подключения мобильного устройства
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Другие способы входа
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Пока пропустить
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Отсканируйте для подключения мобильного устройства

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Ваше устройство подключено
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Выполняется синхронизация. Прежде чем ваши синхронизированные данные появятся, может пройти некоторое время. Вы можете продолжать веб-сёрфинг.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Управление настройками синхронизации
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Устройство подключено

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Всё ещё хотите подключить устройство?
pair2-authority-timeout-and-cancel-timeout-description = Похоже, у нас истекло время ожидания. Попробуйте ещё раз, если вы по-прежнему хотите подключить свое мобильное устройство и синхронизировать данные { -brand-firefox }.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Отменено
pair2-authority-timeout-and-cancel-canceled-description = Если вы передумаете или захотите подключить другое устройство, попробуйте ещё раз.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Попробовать снова
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Настройки синхронизации
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Время ожидания соединения истекло
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Сопряжение отменено

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Последний шаг до синхронизации
pair2-supplicant-approve-sign-in-instruction = Подтвердите вход на вашем компьютере.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Отмена
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Последний шаг до синхронизации

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Подключить это устройство к вашему аккаунту?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Подключить
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Отменить
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Подключить это устройство

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Открыть { -brand-firefox } на этом устройстве
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Скачайте { -brand-firefox }, чтобы синхронизировать закладки, историю и другие данные между устройствами.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = Продолжить в { -brand-firefox }
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = Открытие { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = Скачать { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = У меня уже есть { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Подробнее
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = Открыть { -brand-firefox } на этом устройстве

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Завершите сопряжение в приложении

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Чтобы подключить устройство
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Откройте { -brand-firefox } на своём компьютере, посетите <b>firefox.com/pair</b> и следуйте инструкциям на экране, чтобы подключить мобильное устройство.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Подробнее
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Готово к сканированию

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Ваше устройство подключено
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Выполняется синхронизация. Прежде чем ваши синхронизированные данные появятся, может пройти некоторое время. Вы можете продолжать веб-сёрфинг.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Устройство подключено

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Похоже, у нас истекло время ожидания
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Чтобы подключить мобильное устройство и синхронизировать данные { -brand-firefox }, посетите <b>firefox.com/pair</b> на вашем компьютере.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Отменено
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Чтобы подключить устройство в любое время, посетите <b>firefox.com/pair</b> на вашем компьютере.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = На этом устройстве уже выполнен вход
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Чтобы подключиться к аккаунту, выйдите из { -brand-firefox } на этом устройстве, затем посетите <b>firefox.com/pair</b> на компьютере, чтобы завершить вход.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Время ожидания соединения истекло
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Сопряжение отменено
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = На устройстве уже совершён вход

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } хочет получить доступ к:
permissions-label-email = Адрес эл. почты
permissions-label-display-name = Отображаемое имя
permissions-label-avatar = Фото аккаунта
permissions-continue-button = Продолжить
permissions-cancel-button = Отмена
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = Проверка разрешений

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Пожалуйста, смените пароль
force-password-change-info = Мы обнаружили подозрительную активность в вашем аккаунте { -product-mozilla-account }.Чтобы защитить его, создайте новый пароль. Вы будете использовать этот пароль для повторного входа во все службы своего аккаунта  { -product-mozilla-account }.
force-password-change-data-info = Синхронизированная история, закладки, логины и другие персональные данные не будут потеряны.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Смените свой пароль

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account(case: "nominative_uppercase") } подтверждён
service-welcome-signin-success-banner = Вы успешно вошли!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Далее: Включить VPN
service-welcome-vpn-description = Ещё один шаг к повышению приватности вашего браузера. Перейдите на открытую панель и включите его.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = Включить VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Создайте пароль для синхронизации
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Это зашифрует ваши данные. Он должен отличаться от пароля вашего аккаунта { -brand-google } или { -brand-apple }.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Этот пароль шифрует ваши синхронизируемые данные и обеспечивает их безопасность.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Создайте пароль для синхронизации

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Подождите, вас перенаправят в авторизованное приложение.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Введите ключ восстановления аккаунта
account-recovery-confirm-key-instruction = Этот ключ восстанавливает ваши зашифрованные данные просмотра, такие как пароли и закладки, с серверов { -brand-firefox }.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = Введите 32-значный ключ восстановления аккаунта
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Ваша подсказка хранилища:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = Продолжить
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Не можете найти ключ восстановления своего аккаунта?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Сбросить пароль с помощью ключа восстановления

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Создать новый пароль
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Пароль установлен
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = К сожалению, при установке вашего пароля возникла проблема
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Использовать ключ восстановления аккаунта
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Ваш пароль был сброшен.
reset-password-complete-banner-message = Не забудьте сгенерировать новый ключ восстановления аккаунта в настройках { -product-mozilla-account(case: "genitive") }, чтобы избежать проблем со входом в систему в будущем.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Создать новый пароль
confirm-backup-code-reset-password-input-label = Введите 10-значный код
confirm-backup-code-reset-password-confirm-button = Подтвердить
confirm-backup-code-reset-password-subheader = Введите резервный код аутентификации
confirm-backup-code-reset-password-instruction = Введите один из одноразовых кодов, которые вы сохранили при настройке двухэтапной аутентификации.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Аккаунт заблокирован?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Сбросить пароль с помощью резервного кода

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = Проверьте свою электронную почту
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = Мы отправили код подтверждения на <span>{ $email }</span>.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = Введите 8-значный код в течение 10 минут
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Продолжить
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Отправить код ещё раз
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Использовать другой аккаунт
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Проверьте свою электронную почту, чтобы сбросить пароль

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Сбросить ваш пароль
confirm-totp-reset-password-subheader-v2 = Введите код двухэтапной аутентификации
confirm-totp-reset-password-instruction-v2 = Зайдите в <strong>приложение-аутентификатор</strong>, чтобы сбросить пароль.
confirm-totp-reset-password-trouble-code = Проблемы с вводом кода?
confirm-totp-reset-password-confirm-button = Подтвердить
confirm-totp-reset-password-input-label-v2 = Введите код из 6 цифр
confirm-totp-reset-password-use-different-account = Использовать другой аккаунт
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = Сбросить пароль с помощью двухэтапной аутентификации

## ResetPassword start page

password-reset-flow-heading = Сбросить пароль
password-reset-forgot-heading = Забыли ваш пароль?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>Попробуйте войти с помощью { -brand-google }, { -brand-apple } или с помощью ключа доступа.</signInLink> Или введите свой адрес электронной почты, и мы вышлем вам код для сброса пароля.
password-reset-email-input =
    .label = Введите ваш адрес эл. почты
password-reset-submit-button-2 = Продолжить
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = Сброс вашего пароля может повлиять на возможность восстановления синхронизированных данных браузера. <learnMoreLink>Подробнее</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Сбросить пароль

## ResetPasswordConfirmed

reset-password-complete-header = Ваш пароль был сброшен
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = Перейти к { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Сброс пароля завершён

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Сбросить пароль
password-reset-recovery-method-subheader = Выберите метод восстановления
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Давайте удостоверимся, что это вы используете ваши методы восстановления.
password-reset-recovery-method-phone = Телефон для восстановления
password-reset-recovery-method-code = Резервные коды аутентификации
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Остался { $numBackupCodes } код
        [few] Осталось { $numBackupCodes } кодов
       *[many] Осталось { $numBackupCodes } кодов
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = При отправке кода на ваш телефон восстановления возникла проблема
password-reset-recovery-method-send-code-error-description = Пожалуйста, попробуйте ещё раз позже или используйте ваши резервные коды аутентификации.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Сбросить пароль с помощью метода восстановления

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Сбросить пароль
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Введите код восстановления
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = 6-значный код был отправлен на номер телефона, заканчивающийся на <span>{ $lastFourPhoneDigits }</span>, в текстовом сообщении. Срок действия этого кода истекает через 5 минут. Не делитесь этим кодом ни с кем.
reset-password-recovery-phone-input-label = Введите код из 6 цифр
reset-password-recovery-phone-code-submit-button = Подтвердить
reset-password-recovery-phone-resend-code-button = Отправить код ещё раз
reset-password-recovery-phone-resend-success = Код отправлен
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Аккаунт заблокирован?
reset-password-recovery-phone-send-code-error-heading = При отправке кода возникла проблема
reset-password-recovery-phone-code-verification-error-heading = При проверке вашего кода возникла проблема
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Подождите некоторое время и попробуйте снова.
reset-password-recovery-phone-invalid-code-error-description = Код неверен или просрочен.
reset-password-recovery-phone-invalid-code-error-link = Использовать резервные коды аутентификации?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Сбросить пароль с помощью телефона для восстановления
reset-password-with-recovery-key-verified-page-title = Пароль успешно восстановлен
reset-password-complete-new-password-saved = Новый пароль сохранён!
reset-password-complete-recovery-key-created = Новый ключ восстановления аккаунта создан. Скачайте и сохраните его сейчас.
reset-password-complete-recovery-key-download-info =
    Этот ключ необходим для
    восстановления данных, если вы забудете свой пароль. <b>Скачайте и храните в безопасности
    сейчас, так как вы не сможете получить доступ к этой странице позже.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Добавить подсказку ключа восстановления

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Ошибка 500
server-error-description = О боже мой, что-то пошло не так. Мы уведомлены об этом и начнём работу над исправлением.
server-error-home-button = Главная страница
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Ошибка сервера

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Ошибка:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Проверка входа…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Ошибка подтверждения
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Срок действия ссылки для подтверждения истёк
signin-link-expired-message-2 = Срок действия ссылки, на которую вы нажали, истёк или она уже была использована.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Ошибка подтверждения входа
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Подтверждение входа

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Введите пароль
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Войти
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Выберите способ входа
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = Введите свой пароль <span>для вашего { -product-mozilla-account(case: "genitive") }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Начать синхронизацию
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = Перейти к { $serviceName }
signin-subheader-without-logo-default = Перейти к настройкам аккаунта
signin-button = Войти
signin-header = Войти
signin-use-a-different-account-link = Использовать другой аккаунт
signin-forgot-password-link = Забыли пароль?
signin-password-button-label = Пароль
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.
signin-code-expired-error = Срок действия кода истёк. Пожалуйста, войдите снова.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Что-то пошло не так. Пожалуйста, войдите снова.
signin-account-locked-banner-heading = Сбросить пароль
signin-account-locked-banner-description = Мы заблокировали ваш аккаунт, чтобы защитить его от подозрительной активности.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Сбросьте ваш пароль для входа

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = В ссылке, по которой вы щёлкнули, отсутствуют символы, и возможно она была повреждена вашим почтовым клиентом. Внимательно скопируйте адрес и попробуйте ещё раз.
report-signin-header = Сообщить о несанкционированном входе?
report-signin-body = Вы получили письмо о попытке доступа к вашему аккаунту. Хотите ли вы сообщить об этой подозрительной активности?
report-signin-submit-button = Сообщить о подозрительной активности
report-signin-support-link = Почему это происходит?
report-signin-error = К сожалению, при отправке сообщения возникла проблема.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = Сообщить о несанкционированном входе
signin-bounced-header = Извините. Мы заблокировали ваш аккаунт.
# $email (string) - The user's email.
signin-bounced-message = Письмо для подтверждения, которое мы отправили на { $email }, было возвращено, и мы заблокировали ваш аккаунт, чтобы защитить ваши данные { -brand-firefox }.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Если это действительный адрес электронной почты, <linkExternal>сообщите нам об этом</linkExternal>, и мы поможем разблокировать ваш аккаунт.
signin-bounced-create-new-account = Больше не владеете этой электронной почтой? Создайте новый аккаунт
back = Назад
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Аккаунт заблокирован

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Завершить вход
signin-passkey-fallback-heading = Введите свой пароль для синхронизации
signin-passkey-fallback-body = Для обеспечения безопасности ваших данных вам необходимо ввести пароль, когда вы используете этот ключ доступа.
signin-passkey-fallback-password-label = Пароль
signin-passkey-fallback-continue = Продолжить
signin-passkey-fallback-forgot-password-link = Забыли пароль?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = На этом устройстве необходим пароль
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = Этот браузер или устройство не могут самостоятельно использовать ваш ключ доступа для входа в синхронизацию.
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = Ваш ключ доступа не может разблокировать синхронизацию
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Что-то пошло не так, поэтому на этот раз вам понадобится пароль.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Подробнее
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Введите свой пароль для синхронизации

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Введите код подтверждения
signin-passwordless-code-subheading = При использовании этого кода вход занимает всего один шаг.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationMinutes } минуты.
        [few] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationMinutes } минут.
       *[many] Введите код, отправленный на <email>{ $email }</email>, в течение { $expirationMinutes } минут.
    }
signin-passwordless-code-input-label-v2 = Введите код из 6 цифр
signin-passwordless-code-confirm-button = Подтвердить
signin-passwordless-code-required-error = Требуется код подтверждения
signin-passwordless-code-expired = Срок действия кода истёк?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Отправить почтой новый код через { $seconds } секунду
        [few] Отправить почтой новый код через { $seconds } секунды
       *[many] Отправить почтой новый код через { $seconds } секунд
    }
signin-passwordless-code-resend-link = Отправить новый код по электронной почте.
signin-passwordless-code-resend-error = Что-то пошло не так. Не удалось отправить новый код.
signin-passwordless-code-other-account-link = Использовать другой аккаунт

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = При использовании этого кода регистрация занимает всего один шаг.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = В вашем аккаунте включена двухэтапная аутентификация. Пожалуйста, войдите, используя ваш пароль.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = Войти с кодом электронной почты
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = Зарегистрироваться с помощью кода эл. почты

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Войти
signin-recovery-method-subheader = Выберите метод восстановления
signin-recovery-method-details = Давайте удостоверимся, что это вы используете ваши методы восстановления.
signin-recovery-method-phone = Телефон для восстановления
signin-recovery-method-code-v2 = Резервные коды аутентификации
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Остался { $numBackupCodes } код
        [few] Осталось { $numBackupCodes } кода
       *[many] Осталось { $numBackupCodes } кодов
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = При отправке кода на ваш телефон восстановления возникла проблема
signin-recovery-method-send-code-error-description = Пожалуйста, попробуйте ещё раз позже или используйте ваши резервные коды аутентификации.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Войти с помощью метода восстановления

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Войти
signin-recovery-code-sub-heading = Введите резервный код аутентификации
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = Введите один из одноразовых кодов, которые вы сохранили при настройке двухэтапной аутентификации.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = Введите 10-значный код
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Подтвердить
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Использовать телефон для восстановления
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Аккаунт заблокирован?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Требуется резервный код аутентификации
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = При отправке кода на ваш телефон восстановления возникла проблема
signin-recovery-code-use-phone-failure-description = Пожалуйста, попробуйте позже.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Войти с резервным кодом

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Войти
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Введите код восстановления
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = Шестизначный код был отправлен в текстовом сообщении на номер телефона, заканчивающийся на <span>{ $lastFourPhoneDigits }</span>. Срок действия этого кода истекает через 5 минут. Не делитесь этим кодом ни с кем.
signin-recovery-phone-input-label = Введите код из 6 цифр
signin-recovery-phone-code-submit-button = Подтвердить
signin-recovery-phone-resend-code-button = Отправить код ещё раз
signin-recovery-phone-resend-success = Код отправлен
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Аккаунт заблокирован?
signin-recovery-phone-send-code-error-heading = При отправке кода возникла проблема
signin-recovery-phone-code-verification-error-heading = При проверке вашего кода возникла проблема
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Пожалуйста, попробуйте позже.
signin-recovery-phone-invalid-code-error-description = Код неверен или просрочен.
signin-recovery-phone-invalid-code-error-link = Использовать резервные коды аутентификации?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Вход был успешно выполнен. Если вы используете ваш номер телефона снова, то могут быть наложены ограничения.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Войти с помощью телефона для восстановления

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Спасибо за вашу бдительность
signin-reported-message = Наша команда оповещена. Ваши сообщения помогают нам бороться со злоумышленниками.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = О входе сообщено

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = Введите код подтверждения<span> для вашего { -product-mozilla-account(case: "genitive") }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = Введите код, отправленный на <email>{ $email }</email>, в течение 5 минут.
signin-token-code-input-label-v2 = Введите код из 6 цифр
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Подтвердить
signin-token-code-code-expired = Срок действия кода истёк?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = Отправить новый код по электронной почте.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Отправить почтой новый код через { $seconds } секунду
        [few] Отправить почтой новый код через { $seconds } секунды
       *[many] Отправить почтой новый код через { $seconds } секунд
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Требуется код подтверждения
signin-token-code-resend-error = Что-то пошло не так. Не удалось отправить новый код.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Подтвердите вход с помощью кода электронной почты

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Войти
signin-totp-code-subheader-v2 = Введите код двухэтапной аутентификации
signin-totp-code-instruction-v4 = Проверьте своё <strong>приложение-аутентификатор</strong>, чтобы подтвердить свой вход.
signin-totp-code-input-label-v4 = Введите код из 6 цифр
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Почему вас просят пройти аутентификацию?
signin-totp-code-aal-banner-content = Вы настроили двухэтапную аутентификацию в своём аккаунте, но ещё не входили с кодом на этом устройстве.
signin-totp-code-aal-sign-out = Выйти на этом устройстве
signin-totp-code-aal-sign-out-error = К сожалению, при выходе возникла проблема
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Подтвердить
signin-totp-code-other-account-link = Использовать другой аккаунт
signin-totp-code-recovery-code-link = Проблемы с вводом кода?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Требуется код аутентификации
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = Войти с помощью двухэтапной аутентификации

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Разрешить этот вход
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = Проверьте свой почтовый ящик на наличие кода авторизации, отправленного на { $email }.
signin-unblock-code-input = Введите код авторизации
signin-unblock-submit-button = Продолжить
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Требуется ввести код авторизации
signin-unblock-code-incorrect-length = Код авторизации должен содержать 8 символов
signin-unblock-code-incorrect-format-2 = Код авторизации может содержать только буквы и/или цифры
signin-unblock-resend-code-button = Нет в папке «Входящие» или «Спам»? Отправить снова
signin-unblock-support-link = Почему это происходит?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Разрешить этот вход

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = Подтвердите свою электронную почту
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = Введите код подтверждения <span>для вашего { -product-mozilla-account(case: "genitive") }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = Введите код, отправленный на <email>{ $email }</email>, в течение 5 минут.
confirm-signup-code-input-label = Введите код из 6 цифр
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Подтвердить
confirm-signup-code-sync-button = Начать синхронизацию
confirm-signup-code-code-expired = Срок действия кода истёк?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = Отправить новый код по электронной почте.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Отправить почтой новый код через { $seconds } секунду
        [few] Отправить почтой новый код через { $seconds } секунды
       *[many] Отправить почтой новый код через { $seconds } секунд
    }
confirm-signup-code-success-alert = Аккаунт успешно подтверждён
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Требуется код подтверждения
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox } попытается отправить вас обратно, чтобы вы использовали псевдоним электронной почты после входа.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Создать пароль
signup-relay-info = Пароль необходим для безопасного управления замаскированными адресами электронной почты и доступа к инструментам безопасности { -brand-mozilla }.
signup-sync-info = Синхронизируйте ваши пароли, закладки и пр., где бы вы ни использовали { -brand-firefox }.
signup-sync-info-with-payment = Синхронизируйте ваши пароли, способы оплаты, закладки и пр., где бы вы ни использовали { -brand-firefox }.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = Сменить адрес электронной почты
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Создайте свой аккаунт

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Синхронизация включена
signup-confirmed-sync-success-banner = { -product-mozilla-account(case: "nominative_uppercase") } подтверждён
signup-confirmed-sync-button = Начать веб-сёрфинг
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Ваши пароли, способы оплаты, адреса, закладки, история и пр. могут синхронизироваться везде, где вы используете { -brand-firefox }.
signup-confirmed-sync-description-v2 = Ваши пароли, адреса, закладки, история и пр. могут синхронизироваться везде, где вы используете { -brand-firefox }.
signup-confirmed-sync-add-device-link = Добавить другое устройство
signup-confirmed-sync-manage-sync-button = Управление синхронизацией
signup-confirmed-sync-set-password-success-banner = Пароль синхронизации создан
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Синхронизация включена

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = Требуется обновление { -brand-firefox }
update-firefox-description =
    Аккаунт { -product-mozilla-account } использует функции, которые
    не поддерживаются в вашей версии { -brand-firefox }. Пожалуйста,
    загрузите и установите последнюю версию { -brand-firefox } для продолжения.
update-firefox-download-button = Скачать последнюю версию
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = Требуется обновление { -brand-firefox }
