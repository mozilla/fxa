# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Badge component
## A small inline label for a short status or descriptor.

# Label of a badge that marks a feature as in beta
badge-beta = Beta 測試版
# Label of a badge that marks a feature as new
badge-new = 新功能

## Banner component

resend-code-success-banner-heading = 已將新代碼寄送到您的信箱。
resend-link-success-banner-heading = 已將新鏈結寄送到您的信箱。
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = 請將 { $accountsEmail } 加到通訊錄以確保收信正常。

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = 上一頁
button-back-title = 上一頁

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = 下載並繼續
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = 很抱歉，下載帳號救援金鑰時發生問題。

## ButtonPasskeySignin

button-passkey-signin = 使用 Passkey 登入
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = 正在安全地登入…

## Dark mode toggle

dark-mode-toggle-light = 亮色
dark-mode-toggle-dark = 暗色
dark-mode-toggle-system = 系統
dark-mode-toggle-label = 切換佈景主題

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = 已下載
datablock-copy =
    .message = 已複製
datablock-print =
    .message = 已列印

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success = 已複製代碼
datablock-download-success = 已下載代碼
datablock-print-success = 已列印代碼

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = 已複製！

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $country } { $region } { $city }（估計地點）
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $country } { $region }（估計地點）
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $country } { $city }（估計地點）
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country }（估計地點）
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = 未知地點
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $genericOSName } 上的 { $browserName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $deviceName } 上的 { $browserName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP 位置：{ $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = 不論您身在何處，都能下載 { -brand-firefox }
firefox-promo-banner-mobile-description = 在您的所有裝置間同步分頁、書籤、密碼。所有內容都經安全加密。
firefox-promo-banner-mobile-cta = 連結裝置
firefox-promo-banner-switch-heading = 快速切換、容易適應。
firefox-promo-banner-switch-description = 改用 { -brand-firefox } 時，還是可以將書籤、密碼、瀏覽紀錄等資料帶過來，上網不漏拍。
firefox-promo-banner-switch-cta = 改用 { -brand-firefox }

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = 頁尾
# Accessible name of the navigation landmark that holds the Help and Feedback links on sign-in and sign-up pages
footer-nav-label-auth = 說明與意見回饋
# Hidden name of the footer link to mozilla.org. A screen reader says it in place of the Mozilla logo.
footer-mozilla-link = { -brand-mozilla }
# Link to the Mozilla accounts help site
footer-help-link = 說明
# Link to Mozilla Connect, a site where people share ideas and feedback about Mozilla products
footer-feedback-link = 意見回饋
# Link to the Mozilla privacy notice for websites
footer-privacy-notice = 隱私權公告
# Hidden label of the footer menu that changes the colour theme. A screen reader says it before the current choice.
footer-preferences-button-theme = 佈景主題
# Theme menu choice that follows the operating system setting. The text in parentheses is the theme the system is using now.
# Variables:
#   $currentTheme (String) - the theme the operating system is using: "light" or "dark"
footer-theme-system-default =
    { $currentTheme ->
        [dark] 系統預設（暗色）
       *[light] 系統預設（亮色）
    }

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = 密碼
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = 重複輸入密碼
form-password-with-inline-criteria-signup-submit-button = 註冊帳號
form-password-with-inline-criteria-reset-new-password =
    .label = 新密碼
form-password-with-inline-criteria-confirm-password =
    .label = 請再次輸入密碼
form-password-with-inline-criteria-reset-submit-button = 建立新密碼
form-password-with-inline-criteria-old-password-label =
    .label = 舊密碼
form-password-with-inline-criteria-change-password-submit-button = 更改密碼
form-password-with-inline-criteria-set-password-new-password-label =
    .label = 密碼
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = 重複輸入密碼
form-password-with-inline-criteria-set-password-submit-button = 開始同步
form-password-with-inline-criteria-match-error = 密碼不符合
form-password-with-inline-criteria-sr-too-short-message = 密碼必須包含至少 8 個字元。
form-password-with-inline-criteria-sr-not-email-message = 密碼不得包含您的電子郵件地址。
form-password-with-inline-criteria-sr-not-common-message = 密碼不能是被普遍使用的密碼。
form-password-with-inline-criteria-sr-requirements-met = 輸入的密碼應符合所有要求。
form-password-with-inline-criteria-sr-passwords-match = 輸入的密碼相符。

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = 此欄位必填

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = 請輸入 { $codeLength } 位數的驗證碼繼續
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = 請輸入 { $codeLength } 個字元的驗證碼繼續
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } 帳號救援金鑰
get-data-trio-title-backup-verification-codes = 備用驗證碼
get-data-trio-download-2 =
    .aria-label = 下載
    .title = 下載
get-data-trio-copy-2 =
    .aria-label = 複製
    .title = 複製
get-data-trio-print-2 =
    .aria-label = 列印
    .title = 列印

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = 警告
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = 注意
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = 警告
authenticator-app-aria-label =
    .aria-label = 驗證器應用程式
backup-codes-icon-aria-label-v2 =
    .aria-label = 已啟用備用驗證碼
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = 已停用備用驗證碼
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = 已啟用救援簡訊
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = 已停用救援簡訊
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = 加拿大國旗
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = 勾選
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = 成功
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = 啟用
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = 向右雙箭頭
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = 關閉訊息
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = 驗證碼
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = 編輯
error-icon-aria-label =
    .aria-label = 錯誤
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = 資訊
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = 美國國旗
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = 載入中
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Passkey
hearts-broken-image-aria-label =
    .aria-label = 一台電腦與一支手機，當中分別有破碎的心
hearts-verified-image-aria-label =
    .aria-label = 一台電腦、一支手機與一台平板電腦，各自有一顆跳動中的心
signin-recovery-code-image-description =
    .aria-label = 包含隱藏文字的文件。
signin-totp-code-image-label =
    .aria-label = 包含隱藏六位數安全碼的裝置。
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = 表示帳號救援金鑰的插圖。
password-image-aria-label =
    .aria-label = 展示密碼輸入過程的示意圖。
lightbulb-aria-label =
    .aria-label = 請使用者建立備份儲存位置提示的插圖。
email-code-image-aria-label =
    .aria-label = 表示出一封含有確認碼的電子郵件的圖片。
recovery-phone-image-description =
    .aria-label = 透過簡訊收到驗證碼的行動裝置。
recovery-phone-code-image-description =
    .aria-label = 在行動裝置上收到的驗證碼。
sync-clouds-image-aria-label-v2 =
    .aria-label = 同步圖示
# Used for an illustration of a laptop, tablet and phone, each showing a different operating system logo.
add-devices-platforms-image-aria-label =
    .aria-label = 跨平台連線的裝置
confetti-falling-image-aria-label =
    .aria-label = 射出紙花的動畫
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = 包含圓形徽章，顯示綠色勾勾與「VPN」文字的 { -brand-firefox } 視窗，表示已開啟 VPN。
sync-devices-image-aria-label =
    .aria-label = 同步中的桌面版瀏覽器視窗與手機，周圍有 { -brand-firefox } 的吉祥物
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } 圖示
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = 表示已成功更改密碼的插圖。

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = 您已登入 { -brand-firefox }。
inline-recovery-key-setup-create-header = 讓您的帳號更安全
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = 要不要花點時間來保護您的資料？
inline-recovery-key-setup-info = 建立帳號救援金鑰，就算忘記密碼也能還原同步過的瀏覽資料。
inline-recovery-key-setup-start-button = 產生帳號救援金鑰
inline-recovery-key-setup-later-button = 稍後再做

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = 隱藏密碼
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = 顯示密碼
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = 您的密碼目前顯示在畫面上。
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = 您的密碼目前隱藏。
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = 您的密碼現在顯示在畫面上。
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = 您的密碼現在已隱藏。

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = 選擇國家
input-phone-number-enter-number = 請輸入手機號碼
input-phone-number-country-united-states = 美國
input-phone-number-country-canada = 加拿大

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = 重設密碼鏈結已毀損
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = 驗證鏈結無效
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = 鏈結毀損
# Browser tab title for the page shown when the user followed a link to report an unauthorized sign-in, but the link was damaged.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-link-damaged-page-title = 回報鏈結毀損
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = 您點擊的鏈結可能缺少了一些字元，或您的收信軟體修改了郵件內容。請確認您複製了完整的網址，再次開啟確認鏈結。

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = 取得新鏈結

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = 想起密碼了嗎？
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = 之前打過 Passkey，或還記得密碼嗎？
# link navigates to the sign in page
remember-password-signin-link = 登入

## Locale Toggle Component

locale-toggle-select-label = 選擇語言
locale-toggle-browser-default = 瀏覽器預設值
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = 請求錯誤
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = 請求錯誤

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = 到 App 中完成配對
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = 關閉此分頁
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = 點擊<b>應用程式選單</b>
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>登入</b>，然後掃描 QR Code
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = 更多資訊

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

# Heading for the list of password requirements below. Shown in Settings; read by screen readers before the list on other screens.
password-strength-balloon-heading = 密碼要求
password-strength-long-instruction = 請使用您從未使用過的、足夠強大的密碼。密碼應符合下列安全性要求：
password-strength-short-instruction = 使用較強的密碼：
password-strength-inline-min-length = 至少八個字元長
password-strength-inline-not-email = 不可以與您的電子郵件地址相同
password-strength-inline-not-common = 不可以是常見的密碼
password-strength-inline-confirmed-must-match = 再次輸入的密碼與新密碼相符
password-strength-inline-passwords-match = 密碼符合
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-met = { $requirement }，符合
# Visually hidden text read by screen readers in place of a password requirement above once it has been checked, saying whether the password currently meets it.
# $requirement (String) - one of the requirements above, e.g. “At least 8 characters”
password-requirement-not-met = { $requirement }，不符合

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = 您的手機，由您掌控。
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = 無論走到哪，都能接續先前的瀏覽進度
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = 分頁與更多內容，隨時可在手機上開啟
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = 在手機上也使用您信賴的瀏覽器
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = 同一套 { -brand-firefox }，在不同螢幕上也能使用。
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = 隱私權保護不該只到這裡
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = 讓更多上網瀏覽紀錄只有你自己看得見
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = 您的手機可以少製造一點噪音
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = 隨身享受更自在的上網體驗
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = 掃描後即可下載行動版應用程式
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = 用來下載 { -brand-firefox } 行動應用程式的 QR Code。請開啟您手機的攝影鏡頭，並對準螢幕右下角即可掃描。

## Notification Promo Banner component

account-recovery-notification-cta = 建立
account-recovery-notification-header-value = 就算忘記密碼也不失去資料
account-recovery-notification-header-description = 建立帳號救援金鑰，讓您在忘記密碼時也能還原同步過的瀏覽資料。
recovery-phone-promo-cta = 新增救援電話號碼
recovery-phone-promo-heading = 使用救援電話號碼，為您的帳號再加一層保護
recovery-phone-promo-description = 現在起，若您無法使用兩階段驗證應用程式，還可以透過接收簡訊驗證碼的方式來登入。
recovery-phone-promo-info-link = 了解救援與 SIM Swap 風險的更多資訊
promo-banner-dismiss-button =
    .aria-label = 關閉橫幅

## Ready component

ready-complete-set-up-instruction = 請到您另一台 { -brand-firefox } 裝置中輸入新密碼完成設定。
manage-your-account-button = 管理帳號
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = 您可以使用 { $serviceName } 了
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = 已經準備好可以進入帳號設定
# Message shown when the account is ready but the user is not signed in
ready-account-ready = 您的帳號準備好了！
ready-continue = 繼續
sign-in-complete-header = 登入完成
sign-up-complete-header = 帳號已確認
primary-email-verified-header = 已驗證主要電子郵件地址
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = 已確認登入
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = 已確認帳號
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = 已驗證主要電子郵件地址

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = 金鑰存放位置：
flow-recovery-key-download-storage-ideas-folder-v2 = 安全裝置上的資料夾
flow-recovery-key-download-storage-ideas-cloud = 可靠的雲端儲存服務
flow-recovery-key-download-storage-ideas-print-v2 = 印出紙本
flow-recovery-key-download-storage-ideas-pwd-manager = 密碼管理員

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = 加入能協助您找到金鑰的提示
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = 未來萬一需要透過密碼重設功能來救回資料時，我們可透過此提示來提醒您把帳號救援金鑰保存在何處。
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = 輸入提示（選填）
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = 完成
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = 提示不可以超過 255 個字。
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = 提示內容不可使用 Unicode 特殊字元，僅接受一般文字、拉丁字母、數字、標點符號。

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = 警告
password-reset-chevron-expanded = 摺疊警告
password-reset-chevron-collapsed = 展開警告
password-reset-warning-review-sign-in-options = 確認登入方式，看看是否有機會保留瀏覽器的資料
password-reset-warning-have-key = 之前有保存帳號救援金鑰嗎？
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = 請使用那把金鑰來重設密碼，即可保留瀏覽器的資料
password-reset-warning-signed-in-device = 此帳號還登入在其他裝置上嗎？
password-reset-warning-signed-in-device-description = 您瀏覽器的資料可能還能取回。請重設密碼，然後到該裝置重新登入，即可恢復資料並同步回來。
password-reset-warning-restore-data-link = 了解如何從以登入的裝置還原瀏覽器資料
password-reset-warning-new-device = 改用新裝置，但已經無法使用原本的裝置了嗎？
password-reset-warning-new-device-description = 重設密碼後，這台裝置就無法繼續使用 { -brand-firefox } 伺服器中加密的瀏覽器資料。

## Alert Bar

alert-bar-close-message = 關閉訊息

## User's avatar

avatar-your-avatar =
    .alt = 您的大頭照
avatar-default-avatar =
    .alt = 預設大頭照

##

bento-menu-title-3 = { -brand-mozilla } 產品
bento-menu-tagline = { -brand-mozilla } 更多會保護您隱私的產品
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } Browser 桌面版
bento-menu-firefox-mobile = { -brand-firefox } Browser 行動版
bento-menu-made-by-mozilla = 由 { -brand-mozilla } 打造

## Connect another device promo

connect-another-fx-mobile = 下載行動裝置或平板電腦版本的 { -brand-firefox }
connect-another-find-fx-mobile-2 = 到 { -google-play } 或 { -app-store } 尋找 { -brand-firefox }。
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = 到 { -google-play } 下載 { -brand-firefox }
connect-another-app-store-image-3 =
    .alt = 到 { -app-store } 下載 { -brand-firefox }

## Connected services section

cs-heading = 連結的服務
cs-description = 您正在使用並登入的所有項目。
cs-cannot-refresh = 很抱歉，重新整理連結服務清單時發生問題。
cs-cannot-disconnect = 找不到客戶端，無法取消連線
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = 已登出 { $service }
cs-refresh-button =
    .title = 重新整理連結的服務
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = 連結裝置
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = 少了什麼東西，或有重複項目嗎？
cs-disconnect-sync-heading = 中斷與 Sync 的連結

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 = 您的瀏覽資料將保留在「<span>{ $device }</span>」上，但不再與您的帳號同步。
cs-disconnect-sync-reason-3 = 要取消連結「<span>{ $device }</span>」這台裝置的主要原因是什麼？

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = 裝置是：
cs-disconnect-sync-opt-suspicious = 此裝置看來很可疑
cs-disconnect-sync-opt-lost = 已遺失此裝置
cs-disconnect-sync-opt-old = 已經不再使用此裝置
cs-disconnect-sync-opt-duplicate = 這是重複的裝置
cs-disconnect-sync-opt-not-say = 我不想說

##

cs-disconnect-advice-confirm = 好的，知道了
cs-disconnect-lost-advice-heading = 遭竊或遺失的裝置已離線
cs-disconnect-lost-advice-content-3 = 由於您的裝置遺失或遭竊，為了確保資訊安全，應該到「帳號設定」當中更改 { -product-mozilla-account }的密碼。您也應該洽詢裝置製造商，了解要如何從遠端清除裝置中的資料。
cs-disconnect-suspicious-advice-heading = 可疑裝置已離線
cs-disconnect-suspicious-advice-content-2 = 若中斷連線的裝置看來可疑，為了確保您的資訊安全，應該到「帳號設定」當中更改 { -product-mozilla-account }的密碼。您也應該在網址列輸入 about:logins，更換儲存到 { -brand-firefox } 的所有網站密碼。
cs-sign-out-button = 登出

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox } 內建的 VPN 功能

## DarkModeNotice component, shown in account settings the first time the device's dark theme applies

dark-mode-notice-description = 現在起，{ -product-mozilla-account }的頁面亮暗配色，會依照您裝置的佈景主題偏好設定來顯示。您可以在頁面底部變更佈景主題。

## Data collection section

dc-heading = 資料收集與使用
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } 瀏覽器
dc-subheader-content-2 = 允許 { -product-mozilla-accounts }傳送技術與互動資料給 { -brand-mozilla }。
dc-subheader-ff-content = 若要確認或更新您的 { -brand-firefox } 瀏覽器技術與互動資料設定，請開啟 { -brand-firefox } 設定，然後開啟「隱私權與安全性」頁面。
dc-opt-out-success-2 = 成功退出。{ -product-mozilla-accounts }將不再傳送技術或互動資料給 { -brand-mozilla }。
dc-opt-in-success-2 = 感謝您！分享此資料可協助我們改進 { -product-mozilla-accounts }。
dc-opt-in-out-error-2 = 很抱歉，更改您的資料收集偏好設定時發生問題
dc-learn-more = 了解更多

## Synced data row

dc-subheader-synced-data = 同步資料
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = 刪除儲存在 { -brand-mozilla } 伺服器上的同步資料。此操作不會刪除您裝置上的資料，也不會關閉同步功能。若要管理此裝置要同步的內容，請前往 { -brand-firefox } 設定中的<accountSettingsLink>帳號與同步</accountSettingsLink>。
dc-synced-data-delete-button = 刪除同步的資料
drop-down-menu-title-2 = { -product-mozilla-account } 選單
# Title at the top of the account menu when it fills the screen on small devices
drop-down-menu-account-title = 帳號
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = 已登入為
drop-down-menu-sign-out = 登出
drop-down-menu-sign-out-error-2 = 很抱歉，將您登出時發生問題

## Flow Container

flow-container-back = 上一頁

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = 第 1 步，共 2 步
delete-sync-data-confirm-pwd-heading = 為了保護帳號安全，請重新輸入密碼
delete-sync-data-confirm-pwd-input-label = 請輸入您的密碼
delete-sync-data-confirm-pwd-submit-button = 繼續

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = 第 2 步，共 2 步
delete-sync-data-heading = 真的要刪除同步的資料嗎？
delete-sync-data-content = 這個動作只會刪除 { -brand-mozilla } 伺服器上的同步資料，而不會刪除您裝置上的資料。若同步功能仍開啟，您的資料會再次同步至 { -brand-mozilla } 的伺服器。所有已登入的裝置都會維持同步。
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName }（此裝置）
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = 未知裝置
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = 登出即可停止同步資料
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = 登出
delete-sync-data-cancel = 取消
delete-sync-data-delete = 刪除
delete-sync-data-delete-and-sign-out = 刪除並登出

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = 為了保護帳號安全，請重新輸入密碼
flow-recovery-key-confirm-pwd-input-label = 請輸入您的密碼
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = 產生帳號救援金鑰
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = 產生新的帳號救援金鑰

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = 已建立帳號救援金鑰 — 請立即下載並儲存
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = 若您萬一忘記密碼，此金鑰可協助您救回資料。請立即下載，並在您能夠記得找回的方式也備份一份。本頁面只會顯示一次。
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = 不下載繼續

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = 已建立帳號救援金鑰

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = 建立帳號救援金鑰，避免忘記密碼時資料流失
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = 更換您的帳號救援金鑰
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = 我們會為您加密瀏覽資料（密碼、書籤等等資料），對您的隱私很有保護。但要是忘記密碼，可能就會失去這些資料。
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = 所以帳號救援金鑰相當重要，萬一忘記密碼時，還可以用這把金鑰救回資料。
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = 開始使用
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = 取消

## FlowSetup2faApp

flow-setup-2fa-qr-heading = 連結您的驗證程式
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>第 1 步：</strong>使用任何驗證程式（例如 Duo 或 Google Authenticator）掃描下列這組 QR Code。
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = 用來設定兩階段驗證的 QR Code，請掃描，或點擊「無法掃描 QR Code？」以取得私鑰字串。
flow-setup-2fa-cant-scan-qr-button = 無法掃描 QR Code？
flow-setup-2fa-manual-key-heading = 手動輸入驗證碼
flow-setup-2fa-manual-key-instruction = <strong>第 1 步：</strong>於您想要使用的驗證器程式輸入此代碼。
flow-setup-2fa-scan-qr-instead-button = 改成掃描 QR Code？
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = 了解驗證程式的更多資訊
flow-setup-2fa-button = 繼續
flow-setup-2fa-step-2-instruction = <strong>第 2 步：</strong>使用驗證程式產生的驗證碼。
flow-setup-2fa-input-label = 請輸入六位數的驗證碼
flow-setup-2fa-code-error = 代碼無效或已失效，請確認您的驗證器程式後再試一次。

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = 選擇救援方式
flow-setup-2fa-backup-choice-description = 萬一無法再使用您的行動裝置或驗證程式時，讓您依然能夠登入。
flow-setup-2fa-backup-choice-phone-title = 救援電話號碼
flow-setup-2fa-backup-choice-phone-badge = 最簡單
flow-setup-2fa-backup-choice-phone-info = 透過簡訊接收救援碼，目前只在美國與加拿大提供。
flow-setup-2fa-backup-choice-code-title = 備用驗證碼
flow-setup-2fa-backup-choice-code-badge = 最安全
flow-setup-2fa-backup-choice-code-info = 建立並保存僅可使用一次的驗證碼。
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = 了解救援與 SIM Swap 風險的更多資訊

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = 請輸入備用驗證碼
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = 請輸入任一組備用驗證碼，以確認您已安全記錄下來。如果未來遺失了這些代碼，無法再使用驗證器時可能就無法再登入帳號。
flow-setup-2fa-backup-code-confirm-code-input = 請輸入 10 字元長的驗證碼
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = 完成

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = 儲存備用驗證碼
flow-setup-2fa-backup-code-dl-save-these-codes = 請將驗證碼保存在您記得的地方，萬一無法再使用驗證程式，就要使用備用驗證碼才能登入。
flow-setup-2fa-backup-code-dl-button-continue = 繼續

##

flow-setup-2fa-inline-complete-success-banner = 已開啟兩階段驗證
flow-setup-2fa-inline-complete-success-banner-description = 為了保護您所有的連線裝置，您應該從所有使用此帳號的裝置登出，然後再重新經過新的兩階段驗證登入。
flow-setup-2fa-inline-complete-backup-code = 備用驗證碼
flow-setup-2fa-inline-complete-backup-phone = 救援電話號碼
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info = 還剩下 { $count } 組驗證碼
flow-setup-2fa-inline-complete-backup-code-description = 若您無法再使用行動裝置或驗證程式登入，這是最安全的救援方法。
flow-setup-2fa-inline-complete-backup-phone-description = 若您無法再使用驗證程式登入，這是最簡單的救援方法。
flow-setup-2fa-inline-complete-learn-more-link = 此功能如何保護您的帳號
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = 繼續前往 { $serviceName }
flow-setup-2fa-prompt-heading = 設定兩階段驗證
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName } 要求您設定兩階段驗證，以確保帳號安全。
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = 成功使用 Passkey 登入
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName } 要求對您的 { -product-mozilla-account }進行兩階段驗證。設定完成後，如果使用 Passkey 登入則不需要再進行兩階段驗證。
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = 您可以使用<authenticationAppsLink>下列驗證程式</authenticationAppsLink>當中的任一種來設定。
flow-setup-2fa-prompt-continue-button = 繼續

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = 請輸入驗證碼
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = 已透過簡訊將六位數的驗證碼發送至尾碼為 <span>{ $phoneNumber }</span> 的門號，此驗證碼將於 5 分鐘後失效。
flow-setup-phone-confirm-code-input-label = 請輸入六位數的驗證碼
flow-setup-phone-confirm-code-button = 確認
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = 驗證碼失效？
flow-setup-phone-confirm-code-resend-code-button = 重寄驗證碼
flow-setup-phone-confirm-code-resend-code-success = 已傳送驗證碼
flow-setup-phone-confirm-code-success-message-v2 = 已新增救援電話號碼
flow-change-phone-confirm-code-success-message = 已更改救援電話號碼
flow-setup-phone-submit-number-heading = 確認您的手機號碼
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = 您會收到來自 { -brand-mozilla } 的驗證簡訊，當中包含一組驗證碼。請勿將此驗證碼提供給任何人。
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = 救援電話號碼僅提供美國與加拿大使用者使用，不建議使用 VoIP 網路號碼或轉接門號。
flow-setup-phone-submit-number-legal = 提供您的電話號碼，就代表您同意我們將其儲存下來，僅供帳號驗證使用。您可能會被收取簡訊或數據傳輸費用。
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = 傳送驗證碼

## HeaderLockup component, the header in account settings

header-menu-open = 關閉選單
header-menu-closed = 網站導航選單
header-back-to-top-link =
    .title = 回到頁面頂端
header-back-to-settings-link =
    .title = 回到 { -product-mozilla-account }設定
header-title-2 = { -product-mozilla-account }
header-help = 說明

## Linked Accounts section

la-heading = 連結帳號
la-description = 您已授權連結下列帳號。
la-unlink-button = 解除連結
la-unlink-account-button = 解除連結
la-set-password-button = 設定密碼
la-unlink-heading = 解除與第三方帳號的連結
la-unlink-content-3 = 您確定要解除連結帳號嗎？解除連結不會將您自動從連結的服務登出，若想要登出，請到「連結的服務」區塊手動登出。
la-unlink-content-4 = 解除連結帳號前，必需先設定密碼。若未設定密碼，取消連結後就無法再登入帳號了。
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = 關閉
modal-cancel-button = 取消
modal-default-confirm-button = 確認

## ModalMfaProtected

modal-mfa-protected-title = 請輸入確認碼
modal-mfa-protected-subtitle = 請幫助我們確認是您自己在修改帳號資訊
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction = 請在 { $expirationTime } 分鐘內輸入寄送到 <email>{ $email }</email> 的代碼。
modal-mfa-protected-input-label = 請輸入 6 位數的確認碼
modal-mfa-protected-cancel-button = 取消
modal-mfa-protected-confirm-button = 確認
modal-mfa-protected-code-expired = 驗證碼失效？
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = 重寄新驗證碼。
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = 您的裝置時間不正確。請調整裝置的日期與時間，然後再試一次。

## Modal Verify Session

mvs-verify-your-email-2 = 確認電子郵件信箱
mvs-enter-verification-code-2 = 請輸入確認碼
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = 請於 5 分鐘內輸入發送到 <email>{ $email }</email> 的驗證碼。
msv-cancel-button = 取消
msv-submit-button-2 = 確認

## Settings Nav

nav-settings = 設定
nav-profile = 個人資料
nav-security = 安全性
nav-connected-services = 連結的服務
nav-data-collection = 資料收集與使用
nav-paid-subs = 付費訂閱項目
nav-email-prefs = 已更新隱私權公告

## Page2faChange

page-2fa-change-title = 更改兩階段驗證設定
page-2fa-change-success = 已更新兩階段驗證設定
page-2fa-change-success-additional-message = 為了保護您所有的連線裝置，您應該從所有使用此帳號的裝置登出，然後再重新經過新的兩階段驗證登入。
page-2fa-change-totpinfo-error = 取代您的兩階段驗證設定時發生錯誤，請稍後再試。
page-2fa-change-qr-instruction = <strong>第 1 步：</strong>使用任何驗證器應用程式（例如 Duo 或 Google Authenticator）掃描此 QR Code。這會建立一筆新項目，原本的項目將無法再使用。

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = 備用驗證碼
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = 取代您的備用驗證碼時發生問題
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = 建立您的備用驗證碼時發生問題
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = 已更新備用驗證碼
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = 已產生備用驗證碼
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = 請將這些驗證碼保存在之後能找得到的安全位置。完成下一步之後，所有的舊代碼將被取代。
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = 請在下面輸入任何一組代碼，以確保您已將代碼保存下來。完成這一步驟之後，將停用原先的備用驗證碼。
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = 備用驗證碼不正確

## Page2faSetup

page-2fa-setup-title = 兩階段驗證
page-2fa-setup-totpinfo-error = 設定兩階段驗證時發生錯誤，請稍後再試。
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = 備用驗證碼不正確，請再試一次。
page-2fa-setup-success = 已開啟兩階段驗證
page-2fa-setup-success-additional-message = 為了保護您所有的連線裝置，您應該從所有使用此帳號的裝置登出，然後再重新經過兩階段驗證登入。

## Avatar change page

avatar-page-title =
    .title = 個人資料大頭照
avatar-page-add-photo = 新增照片
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = 拍照
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = 移除照片
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = 重新拍照
avatar-page-cancel-button = 取消
avatar-page-save-button = 儲存
avatar-page-saving-button = 儲存中…
avatar-page-zoom-out-button =
    .title = 縮小
avatar-page-zoom-in-button =
    .title = 放大
avatar-page-rotate-button =
    .title = 旋轉
avatar-page-camera-error = 無法初始化攝影機
avatar-page-new-avatar =
    .alt = 新增個人資料照片
avatar-page-file-upload-error-3 = 更新您的個人資料大頭照時發生問題
avatar-page-delete-error-3 = 刪除您的個人資料大頭照時發生問題
avatar-page-image-too-large-error-2 = 圖片檔案太大，無法上傳

## Password change page

pw-change-header =
    .title = 更改密碼
pw-8-chars = 至少八個字元長
pw-not-email = 不可以與您的電子郵件地址相同
pw-change-must-match = 「新密碼」與「確認新密碼」輸入內容相符
pw-commonly-used = 不可以是常見的密碼
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = 確保安全 — 請勿重複使用密碼。若需有關於建立高安全性密碼的秘訣，<linkExternal>請見此處</linkExternal>。
pw-change-cancel-button = 取消
pw-change-save-button = 儲存
pw-change-forgot-password-link = 忘記密碼？
pw-change-current-password =
    .label = 請輸入您目前的密碼
pw-change-new-password =
    .label = 輸入新密碼
pw-change-confirm-password =
    .label = 確認新密碼
pw-change-success-alert-2 = 已更新密碼

## Password create page

pw-create-header =
    .title = 設定密碼
pw-create-success-alert-2 = 已設定密碼
pw-create-error-2 = 很抱歉，設定您的密碼時發生問題

## Delete account page

delete-account-header =
    .title = 刪除帳號
delete-account-step-1-2 = 第 1 步，共 2 步
delete-account-step-2-2 = 第 2 步，共 2 步
delete-account-confirm-title-4 = 您可能曾經將 { -product-mozilla-account }連結到下列一個或多個可讓您在網路世界中更加安全、做事更有效率的 { -brand-mozilla } 產品：
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox } 的同步資料
delete-account-product-firefox-addons = { -brand-firefox } 附加元件
delete-account-acknowledge = 請確認若刪除帳號：
delete-account-chk-box-1-v4 =
    .label = 將取消您所有已付款的訂閱內容
delete-account-chk-box-2 =
    .label = 您可能會失去 { -brand-mozilla } 產品中儲存的資訊與部分功能
delete-account-chk-box-3 =
    .label = 就算重新啟用此信箱，也不會恢復原存的資訊
delete-account-chk-box-4 =
    .label = 將刪除您所有發佈到 addons.mozilla.org 的擴充套件與佈景主題
delete-account-continue-button = 繼續
delete-account-delete-button-passwordless = 刪除帳號
delete-account-password-input =
    .label = 輸入密碼
delete-account-cancel-button = 取消
delete-account-delete-button-2 = 刪除

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = 刪除同步的資料
delete-sync-data-back-button-title = 回到設定
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = 已從 { -brand-mozilla } 的伺服器刪除您同步的資料。
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = 已從 { -brand-mozilla } 的伺服器刪除您的同步資料。若您保持登入，資料仍會同步回伺服器。
delete-sync-data-error = 無法從 { -brand-mozilla } 的伺服器刪除您的同步資料，請稍後再試。
delete-sync-data-sign-out-error = 已從 { -brand-mozilla } 的伺服器刪除您的同步資料，但無法登出部分裝置，請稍後再試。

## Display name page

display-name-page-title =
    .title = 顯示名稱
display-name-input =
    .label = 輸入顯示名稱
submit-display-name = 儲存
cancel-display-name = 取消
display-name-update-error-2 = 更新您的顯示名稱時發生錯誤
display-name-success-alert-2 = 已更新顯示名稱

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = 正在建立 Passkey…
page-passkey-add-follow-prompts = 請依照裝置上的提示操作。
page-passkey-add-cancel = 取消

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = 已建立 Passkey
page-passkey-add-error-system-v3 = 無法完成 Passkey 設定，請稍後再試。

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = 近期帳號活動
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = 顯示更多
recent-activity-account-create-v2 = 建立帳號
recent-activity-account-disable-v2 = 停用帳號
recent-activity-account-enable-v2 = 啟用帳號
recent-activity-account-login-v2 = 開始進行帳號登入
recent-activity-account-reset-v2 = 開始重設密碼
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = 清除郵件退信狀態
recent-activity-account-login-failure = 帳號登入失敗
recent-activity-account-two-factor-added = 開啟兩階段驗證
recent-activity-account-two-factor-requested = 已要求進行兩階段驗證
recent-activity-account-two-factor-failure = 兩階段驗證失敗
recent-activity-account-two-factor-success = 兩階段驗證成功
recent-activity-account-two-factor-removed = 移除兩階段驗證
recent-activity-account-password-reset-requested = 要求重設密碼
recent-activity-account-password-reset-success = 密碼重設成功
recent-activity-account-recovery-key-added = 啟用帳號救援金鑰
recent-activity-account-recovery-key-verification-failure = 帳號救援金鑰驗證失敗
recent-activity-account-recovery-key-verification-success = 帳號救援金鑰驗證成功
recent-activity-account-recovery-key-removed = 刪除救援金鑰
recent-activity-account-password-added = 設定密碼
recent-activity-account-password-changed = 更改密碼
recent-activity-account-secondary-email-added = 加入次要電子郵件地址
recent-activity-account-secondary-email-removed = 刪除次要電子郵件地址
recent-activity-account-emails-swapped = 交換主要與次要電子郵件地址
recent-activity-session-destroy = 登出使用階段
recent-activity-account-recovery-phone-send-code = 傳送救援電話驗證碼
recent-activity-account-recovery-phone-setup-complete = 救援電話號碼設定完成
recent-activity-account-recovery-phone-signin-complete = 使用救援電話號碼登入
recent-activity-account-recovery-phone-signin-failed = 使用救援電話號碼登入失敗
recent-activity-account-recovery-phone-removed = 移除救援電話號碼
recent-activity-account-recovery-codes-replaced = 取代備用驗證碼
recent-activity-account-recovery-codes-created = 設定備用驗證碼
recent-activity-account-recovery-codes-signin-complete = 使用備用驗證碼登入
recent-activity-password-reset-otp-sent = 寄出密碼重設確認碼
recent-activity-password-reset-otp-verified = 密碼重設確認碼驗證成功
recent-activity-must-reset-password = 要求重設密碼
recent-activity-account-recovery-phone-replace-complete = 取代救援電話號碼
recent-activity-account-recovery-phone-replace-failure = 救援電話號碼取代失敗
recent-activity-account-two-factor-replace-success = 取代兩階段驗證機制
recent-activity-account-two-factor-replace-failure = 兩階段驗證機制取代失敗
recent-activity-account-recovery-phone-setup-failed = 救援電話號碼設定失敗
recent-activity-account-recovery-phone-reset-password-complete = 透過救援電話號碼重設密碼完成
recent-activity-account-recovery-phone-reset-password-failed = 透過救援電話號碼重設密碼失敗
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = 請求授權帳號變更
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = 授權變更帳號
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = 帳號變更授權失敗
recent-activity-account-passkey-registration-success = 新增 Passkey
recent-activity-account-passkey-registration-failure = Passkey 註冊失敗
recent-activity-account-passkey-removed = 移除 Passkey
recent-activity-account-passkey-authentication-success = 使用 Passkey 登入完成
recent-activity-account-passkey-authentication-failure = 使用 Passkey 登入失敗
recent-activity-account-passwordless-login-otp-sent = 傳送無密碼登入代碼
recent-activity-account-passwordless-login-otp-failed = 無密碼登入代碼驗證失敗
recent-activity-account-passwordless-login-otp-verified = 無密碼登入代碼驗證成功
recent-activity-account-passwordless-registration-complete = 無密碼帳號註冊成功
recent-activity-account-recovery-codes-set = 設定救援碼
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = 已啟用 Passkey 進行同步
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = 使用 Passkey 設定同步失敗
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = 已移除 Passkey 的同步資料存取權限
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Passkey 的同步資料存取權限移除失敗
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = 密碼重設完成後，移除 Passkey 同步存取權限
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = 其他帳號活動

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = 帳號救援金鑰
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = 回到設定

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = 移除救援電話號碼
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = 將從您的救援電話號碼移除 <strong>{ $formattedFullPhoneNumber }</strong>。
settings-recovery-phone-remove-recommend = 因為這個方式比保存備用驗證碼簡單，我們建議您繼續使用這個方法。
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = 請務必先確認已經產生並保存備用驗證碼，再刪除救援號碼。<linkExternal>比較各種救援方式</linkExternal>
settings-recovery-phone-remove-button = 移除電話號碼
settings-recovery-phone-remove-cancel = 取消
settings-recovery-phone-remove-success = 已移除救援電話號碼

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = 新增救援電話號碼
page-change-recovery-phone = 更改救援電話號碼
page-setup-recovery-phone-back-button-title = 回到設定頁面
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = 更改電話號碼

## Add secondary email page

add-secondary-email-step-1 = 第 1 步，共 2 步
add-secondary-email-error-2 = 建立此郵件時發生錯誤
add-secondary-email-page-title =
    .title = 次要電子郵件地址
add-secondary-email-enter-address =
    .label = 輸入電子郵件地址
add-secondary-email-cancel-button = 取消
add-secondary-email-save-button = 儲存
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = 不可使用轉寄信箱作為次要電子郵件地址。

## Verify secondary email page

add-secondary-email-step-2 = 第 2 步，共 2 步
verify-secondary-email-page-title =
    .title = 次要電子郵件地址
verify-secondary-email-verification-code-2 =
    .label = 請輸入確認碼
verify-secondary-email-cancel-button = 取消
verify-secondary-email-verify-button-2 = 確認
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = 請於 5 分鐘內輸入發送到 <strong>{ $email }</strong> 的驗證碼。
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = 成功加入 { $email }
verify-secondary-email-resend-code-button = 重寄確認碼

##

# Link to delete account on main Settings page
delete-account-link = 刪除帳號
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = 登入成功。將繼續保留您的 { -product-mozilla-account }與資料。

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = 看看您的隱私資訊在哪裡外洩，並且進行管控
# Links out to the Monitor site
product-promo-monitor-cta = 免費掃描
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = 探索更多一層的匿名上網與保護機制。
# Links out to the VPN site
product-promo-vpn-cta = 獲得 { -product-mozilla-vpn-short }

## Profile section

profile-heading = 個人資料
profile-picture =
    .header = 照片
profile-display-name =
    .header = 顯示名稱
profile-primary-email =
    .header = 主要電子郵件地址

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = 第 { $currentStep } 步，共 { $numberOfSteps } 步。

## Security section of Setting

security-heading = 安全性
security-password =
    .header = 密碼
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = 建立於 { $date }
security-not-set = 未設定
security-action-create = 設定
security-set-password = 設定密碼，方可使用同步功能與其他帳號安全相關功能。
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = 檢視近期帳號活動
signout-sync-header = 登入階段已過期
signout-sync-session-expired = 抱歉，有些東西不對勁，請從瀏覽器選單登出後再試一次。
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = 登入階段已過期

## SubRow component

tfa-row-backup-codes-title = 備用驗證碼
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = 無備用驗證碼可用
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 = 剩餘 { $numCodesAvailable } 組備用驗證碼
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = 建立新的備用驗證碼
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = 新增
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = 當您無法再使用您的行動裝置或驗證程式時，這是最安全的救援方法。
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = 救援電話號碼
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = 未設定手機號碼
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = 變更
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = 新增
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = 移除
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = 移除救援電話號碼
tfa-row-backup-phone-delete-restriction-v2 = 若您想要移除救援電話號碼，請先產生備用驗證碼，或停用兩階段驗證，以避免被鎖在帳號外面無法登入。
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = 當您無法再使用驗證程式時，這是最安全的救援方法。
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = 了解 SIM 卡替換攻擊的風險
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = 建立於：{ $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = 最後使用於：{ $lastUsedDate }
passkey-sub-row-delete-title = 刪除 Passkey
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = 刪除「{ $nickname }」
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = 移除
passkey-delete-modal-heading = 要刪除您的 Passkey 嗎？
passkey-delete-modal-content-v3 = 將從您的帳號中移除這把 Passkey。您未來必須改用密碼、另一把 Passkey 或連結的帳號登入。
passkey-delete-modal-cancel-button = 取消
passkey-delete-modal-confirm-button = 刪除 Passkey
passkey-delete-success = 已刪除 Passkey
passkey-delete-error = 刪除您的 Passkey 時遇到問題，請稍候幾分鐘再試一次。
passkey-sub-row-rename-title = 重新命名 Passkey
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = 重新命名「{ $nickname }」
passkey-rename-modal-heading = 重新命名 Passkey
passkey-rename-modal-description = 請輸入這把 Passkey 的新名稱。
passkey-rename-input-label = Passkey 名稱
passkey-rename-save-button = 儲存
passkey-rename-cancel-button = 取消
passkey-rename-error-empty = 請輸入這把 Passkey 的名稱
passkey-rename-error-too-long = 名稱不可超過 256 個字元。
passkey-rename-error-invalid = 只接受英文字母、數字、標點符號。
passkey-rename-error-duplicate = 已有一把使用此名稱的 Passkey
passkey-rename-success = 已重新命名 Passkey
passkey-rename-error = 重新命名您的 Passkey 時遇到問題，請稍候幾分鐘再試一次。

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = 關閉
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = 開啟
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = 送出中…
switch-is-on = 開啟
switch-is-off = 關閉

## Sub-section row Defaults

row-defaults-action-add = 新增
row-defaults-action-change = 變更
row-defaults-action-disable = 停用
row-defaults-status = 無

## UnitRowPasskey

passkey-row-header = Passkey
passkey-row-enabled = 已啟用
passkey-row-not-set = 未設定
passkey-row-action-create = 建立
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = 建立 Passkey
passkey-row-description = 使用您的手機或其他支援的裝置來登入帳號，讓登入過程更簡單、更安全。
# External link to a support article about passkeys.
passkey-row-info-link-2 = 更多資訊
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner = 您已建立全部 { $count } 把 Passkey，刪除後即可建立新的 Passkey。
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = 您已達到最大 Passkey 數量。

## Account recovery key sub-section on main Settings page

rk-header-1 = 帳號救援金鑰
rk-enabled = 啟用
rk-not-set = 未設定
rk-action-create = 建立
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = 變更
rk-action-remove = 移除
rk-key-removed-2 = 已刪除帳號救援金鑰
rk-cannot-remove-key = 無法刪除您的帳號救援金鑰。
rk-refresh-key-1 = 重新整理帳號救援金鑰
rk-content-explain = 當您忘記密碼時恢復資訊。
rk-cannot-verify-session-4 = 很抱歉，確認您的連線階段時發生問題
rk-remove-modal-heading-1 = 要移除帳號救援金鑰嗎？
rk-remove-modal-content-1 = 若您重設密碼，就無法再使用帳號救援金鑰來存取資料，也無法恢復此動作。
rk-remove-error-2 = 無法刪除您的帳號救援金鑰
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = 刪除帳號救援金鑰

## Secondary email sub-section on main Settings page

se-heading = 次要電子郵件地址
    .header = 次要電子郵件地址
se-cannot-refresh-email = 很抱歉，重新整理該電子郵件地址時發生問題。
se-cannot-resend-code-3 = 很抱歉，重新寄出驗證碼時發生問題
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = 已將您的主要電子郵件地址更改為 { $email }
se-set-primary-error-2 = 很抱歉，更改您的主要電子郵件地址時發生問題
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = 成功刪除 { $email }
se-delete-email-error-2 = 很抱歉，刪除此電子郵件地址時發生問題
se-verify-session-3 = 必須要驗證您目前的使用階段，才能進行此操作
se-verify-session-error-3 = 很抱歉，確認您的連線階段時發生問題
# Button to remove the secondary email
se-remove-email =
    .title = 移除電子郵件地址
# Button to refresh secondary email status
se-refresh-email =
    .title = 重新整理電子郵件地址
se-unverified-2 = 未確認
# Badge shown next to a secondary email that is not confirmed yet
se-unverified-3 = 未確認
se-resend-code-2 = 需要驗證帳號。若未收到驗證信或跑到垃圾信件匣，可<button>點此重寄驗證碼</button>。
# Button to make secondary email the primary
se-make-primary = 設為主要信箱
se-default-content = 讓您在無法使用主要電子郵件地址時，還能存取帳號。
se-content-note-1 = 註：只設定次要電子郵件帳號無法恢復您的資訊，還需要有<a>帳號救援金鑰</a>才行。
# Default value for the secondary email
se-secondary-email-none = 無

## Two Step Auth sub-section on Settings main page

tfa-row-header = 兩階段驗證
tfa-row-enabled = 啟用
tfa-row-disabled-status = 已停用
tfa-row-action-add = 新增
tfa-row-action-disable = 停用
tfa-row-action-change = 變更
tfa-row-button-refresh =
    .title = 重新整理兩階段驗證狀態
tfa-row-cannot-refresh = 很抱歉，重新整理兩階段驗證狀態時發生問題。
tfa-row-enabled-description = 已開啟兩階段驗證保護您的帳號。登入 { -product-mozilla-account }時，需要輸入驗證器程式當中產生的一組驗證碼。
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = 此功能如何保護您的帳號
tfa-row-disabled-description-v2 = 您可以使用第三方驗證器程式進行第二階段登入，來保護您的帳號安全。
tfa-row-cannot-verify-session-4 = 很抱歉，確認您的連線階段時發生問題
tfa-row-disable-modal-heading = 要停用兩階段驗證嗎？
tfa-row-disable-modal-confirm = 停用
tfa-row-disable-modal-explain-1 = 將無法還原此動作。您還可以<linkExternal>換新備用救援碼</linkExternal>。
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = 已關閉兩階段驗證
tfa-row-cannot-disable-2 = 無法停用兩階段驗證
tfa-row-verify-session-info = 必須先驗證您目前的使用階段，才能設定兩階段驗證

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = 使用本服務，代表您同意下列條款：
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }：<termsLink>服務條款</termsLink>與<privacyLink>隱私權公告</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }：<mozillaAccountsTos>服務條款</mozillaAccountsTos>與<mozillaAccountsPrivacy>隱私權公告</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = 使用本服務，代表您同意<mozillaAccountsTos>服務條款</mozillaAccountsTos>與<mozillaAccountsPrivacy>隱私權公告</mozillaAccountsPrivacy>。

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = 或著
continue-with-google-button = 使用 { -brand-google } 帳號繼續
continue-with-apple-button = 使用 { -brand-apple } 帳號繼續

## Auth-server based errors that originate from backend service

auth-error-102 = 未知帳號
auth-error-103 = 密碼不正確
auth-error-105-2 = 確認碼無效
auth-error-110 = token 無效
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = 您已嘗試太多次，請稍候再試。
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = 您已嘗試太多次，請等 { $retryAfter }再試。
auth-error-125 = 因為安全性因素，已封鎖請求
auth-error-129-2 = 您輸入的電話號碼無效，請檢查後再試一次。
auth-error-138-2 = 未驗證的使用階段
auth-error-139 = 次要信箱必須與您的帳號信箱不同
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = 此電子郵件地址已被其他帳號保留。請稍後再試或使用不同地址。
auth-error-155 = 找不到 TOTP token
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = 找不到備用驗證碼
auth-error-159 = 帳號救援金鑰無效
auth-error-183-2 = 驗證碼無效或失效
auth-error-202 = 功能未啟用
auth-error-203 = 系統暫時無法使用，請稍後再試一次
auth-error-206 = 已設定密碼，無法重複設定
auth-error-214 = 救援電話號碼已存在
auth-error-215 = 救援電話號碼不存在
auth-error-216 = 已達簡訊傳送限制
auth-error-218 = 未建立備用驗證碼，無法移除救援電話驗證號碼。
auth-error-219 = 此電話號碼已用於註冊太多帳號，請改用其他號碼。
auth-error-224 = 找不到 Passkey
auth-error-225 = Passkey 已經註冊
# "one" means one of the user's existing passkeys, which they can delete in account settings.
auth-error-226-2 = 已達 Passkey 數量上限。請先刪除一把，再建立新的 Passkey。
auth-error-227 = Passkey 驗證失敗
auth-error-228 = Passkey 註冊失敗
auth-error-233 = 要建立 Passkey，請先在您的裝置或安全金鑰設定 PIN 碼、指紋或臉孔辨識等螢幕鎖定方式，然後再試一次。
auth-error-238 = Passkey 挑戰失敗
auth-error-239 = 抱歉，我們無法刪除您的帳號。請再試一次，若問題持續存在請聯絡技術支援團隊。
auth-error-240 = 已停用此帳號
auth-error-999 = 未預期的錯誤
auth-error-1001 = 已取消登入請求
auth-error-1002 = 登入階段已失效，請登入以繼續。
auth-error-1003 = 本機儲存空間或 Cookie 仍然停用
auth-error-1008 = 您的新密碼必須與舊密碼不同
auth-error-1010 = 必須輸入有效的密碼
auth-error-1011 = 請輸入有效的電子郵件信箱
auth-error-1018 = 您的確認信被退了，是不是輸錯電子郵件地址了？
auth-error-1020 = 打錯信箱地址了？firefox.com 不是有效的電子郵件服務業者
auth-error-1031 = 您必須輸入年齡才能註冊
auth-error-1032 = 您必須輸入有效年齡才能註冊
auth-error-1054 = 無效的兩階段驗證碼
auth-error-1056 = 備用驗證碼無效
auth-error-1062 = 重導無效
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = 打錯信箱地址了？{ $domain } 不是有效的電子郵件服務業者
auth-error-1066 = 不可使用轉寄信箱來註冊帳號。
auth-error-1067 = 打錯信箱地址？
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = 號碼尾碼為 { $lastFourPhoneNumber }
oauth-error-1000 = 有些東西不對勁，請關閉此分頁再試一次。

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# Shown as a warning when the user cancels passkey setup, from the page or the browser prompt.
passkey-registration-canceled-v3 = Passkey 設定已取消，請再試一次。
# Shown as a warning when the browser prompt was dismissed, verification failed, or no authenticator was available.
# Also shown as an error when the authenticator stopped responding partway through setup.
passkey-registration-error-try-again = 無法完成 Passkey 設定，請再試一次。
# Shown as a warning when the account already has passkeys and the browser prompt fails. Some browsers
# report a duplicate passkey and a cancelled prompt the same way, so either may be the cause.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-not-allowed-existing-v2 = 無法完成 Passkey 設定，此 Passkey 可能已經註冊過。
# Shown as a warning when the browser prompt was left open until it expired.
passkey-registration-error-timeout-v2 = Passkey 設定逾時，請重試。
# Shown before setup starts, when the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-registration-error-not-supported-v3 = 您的瀏覽器或裝置可能不支援 Passkey。
# Link label appended after passkey-registration-error-not-supported-v3, opens a SUMO support article.
passkey-registration-error-not-supported-link = 更多資訊
# Shown when passkey setup fails and retrying is unlikely to help.
passkey-registration-error-could-not-complete-v2 = 無法完成 Passkey 設定。
# Link label appended after a passkey setup error message, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = 更多資訊
# Shown when this device already holds a passkey for this account.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-invalid-state-v2 = 無法完成 Passkey 設定，此 Passkey 已經註冊過。
# Shown when the chosen authenticator (for example, a security key or password manager) can’t meet the passkey requirements.
# "Authenticator" means whatever stores the passkey (a device, security key, or password manager),
# not an authenticator app that generates two-step authentication codes.
passkey-registration-error-constraint-v2 = 無法完成 Passkey 設定，請改用其他驗證器。
# Heading of the banner shown when passkey sign-in fails or is cancelled.
passkey-authentication-trouble-heading = 無法使用 Passkey 登入
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = 請再試一次，或改用其他方式登入。
# Label for the support link in passkey sign-in warning and error messages; opens a SUMO article
# about using passkeys.
passkey-authentication-trouble-link = 如何使用 Passkey
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Passkey 登入逾時，請重試。
# Shown when the user tries to sign in with a passkey and the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-authentication-error-not-supported-v3 = 您的瀏覽器或裝置可能不支援 Passkey。
# Shown when the passkey the user picked no longer exists on their account
# (for example, they deleted it in account settings but it is still on their device).
# "method" means another sign-in option on the page, such as a password.
passkey-authentication-error-not-found-v2 = Passkey 無法識別，請改用其他方式登入。

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = 您已登入 { -brand-firefox }
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = 已確認電子郵件地址
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = 登入完成
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = 登入此 { -brand-firefox } 即可完成設定
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = 登入
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = 還要新增其他裝置嗎？請到其他裝置登入 { -brand-firefox } 完成設定
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = 在其他裝置登入 { -brand-firefox } 完成設定
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = 想要在其他台裝置上，也能獲得相同的分頁、書籤、網站密碼等資料嗎？
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = 連結其他裝置
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = 現在不要
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = 登入 { -brand-firefox } for Android 完成設定
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = 登入 { -brand-firefox } for iOS 完成設定
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = 連結其他裝置

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = 必須開啟本機儲存空間與 Cookie 功能
cookies-disabled-enable-prompt-2 = 請開啟瀏覽器的 Cookie 與本機儲存空間功能，才能使用 { -product-mozilla-account }。這麼做可讓帳號系統在每次使用時記住您的登入狀態。
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = 重試
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = 了解更多
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = 必須開啟 Cookie 與本機儲存空間功能

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = 登入或註冊帳號
index-header = 輸入您的電子郵件地址
index-sync-header = 繼續前往您的 { -product-mozilla-account }
index-sync-subheader = 在使用 { -brand-firefox } 的所有地方同步您的密碼、分頁、書籤。
index-relay-header = 建立新轉寄信箱
index-relay-subheader = 請提供要實際收到轉寄信件的電子郵件信箱。
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = 繼續前往 { $serviceName }
index-subheader-default = 繼續前往帳號設定
index-cta = 註冊或登入
index-account-info = 註冊 { -product-mozilla-account }，即可使用 { -brand-mozilla } 更多隱私保護相關產品。
index-email-input =
    .label = 輸入您的電子郵件地址
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = 已成功刪除帳號
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = 已從 { -brand-mozilla } 的伺服器刪除您同步的資料。
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = 已從 { -brand-mozilla } 的伺服器刪除您的同步資料。若您保持登入，資料仍會同步回伺服器。
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = 您的確認信被退了，是不是輸錯電子郵件地址了？

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = 下次要略過密碼嗎？
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = 您已登入，同步功能已開啟
inline-passwordless-sync-setup-heading = 下次要略過密碼嗎？
inline-passwordless-sync-setup-description = 使用這把 Passkey 可以更快登入。
inline-passwordless-sync-setup-enable-button = 啟用 Passkey
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = 啟用中…
inline-passwordless-sync-setup-not-now-button = 現在不要
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = 這把 Passkey 已可用於登入 Sync
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Passkey 確認未完成
inline-passwordless-sync-setup-error-cancelled-description = 使用 Passkey 確認後，下次即可免輸入密碼。
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = 無法啟用此 Passkey 登入 Sync，下次登入 Sync 時仍須使用密碼。

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = 抱歉！無法建立您的帳號救援金鑰，請稍候再試一次。
inline-recovery-key-setup-recovery-created = 已建立帳號救援金鑰
inline-recovery-key-setup-download-header = 讓您的帳號更安全
inline-recovery-key-setup-download-subheader = 立即下載保存
inline-recovery-key-setup-download-info = 未來無法再回到這個頁面，請務必將這把金鑰保存在之後還找得到的地方。
inline-recovery-key-setup-hint-header = 安全性建議
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = 產生帳號救援金鑰
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = 下載您的帳號救援金鑰
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = 新增救援金鑰提示
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = 選擇救援方式
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = 儲存您的備用驗證碼
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = 確認備用驗證碼
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = 新增救援電話號碼
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = 確認您的救援電話號碼
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = 已開啟兩階段驗證

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = 取消設定
inline-totp-setup-continue-button = 繼續
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = 透過需要多輸入一組由<authenticationAppsLink>驗證程式</authenticationAppsLink>所產生的驗證碼，加強您的帳號安全性。
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = 開啟兩階段驗證<span>即可繼續前往帳號設定</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = 開啟兩階段驗證<span>即可繼續前往 { $serviceName }</span>
inline-totp-setup-ready-button = 準備就緒
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = 掃描驗證碼<span>即可繼續前往 { $serviceName }</span>
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = 輸入驗證碼<span>即可繼續前往 { $serviceName }</span>
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = 掃描驗證碼<span>即可繼續前往帳號設定</span>
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = 輸入驗證碼<span>即可繼續前往帳號設定</span>
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = 請在您的驗證器應用程式輸入下列私鑰。<toggleToQRButton>要改成掃描 QR Code 嗎？</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = 請在您的驗證器應用程式掃描下列 QR Code，然後輸入驗證器產生的安全碼。<toggleToManualModeButton>無法掃描 QR Code 嗎？</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = 完成後，就會自動開始產生驗證碼讓您登入。
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = 驗證碼
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = 需要輸入驗證碼
tfa-qr-code-alt = 使用代碼 { $code } 在支援的應用程式中設定兩階段驗證。
inline-totp-setup-page-title = 兩階段驗證
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = 設定兩階段驗證
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = 連結您的驗證程式

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = 找不到頁面
page-not-found-description = 找不到您想開啟的頁面。我們已經通知開發團隊來檢查網頁。
page-not-found-home-button = 首頁
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = 找不到頁面

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = 您剛登入 { -brand-firefox } 嗎？
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = 是我，確認此裝置
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = 如果您沒有登入，<a>請立即更改密碼</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = 核准 { -brand-firefox } 登入

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = 裝置已連線
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = 開始與下列裝置同步：{ $deviceOS } 上的 { $deviceFamily }
pair-auth-complete-sync-benefits-text = 您現在可以在所有裝置使用您開啟的分頁、密碼、書籤資料了。
pair-auth-complete-see-tabs-button = 顯示來自已同步裝置的分頁
pair-auth-complete-manage-devices-link = 管理裝置

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = 已經準備就緒，可以傳送分頁
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = 已連結 { $deviceOS } 上的 { $deviceFamily }。
pair-auth-complete-send-tab-benefits = 您可在不同裝置間，自由且即時地傳送開啟分頁、密碼與書籤。
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = 裝置已連線
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = 已可傳送分頁

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = 輸入驗證碼<span>即可繼續前往帳號設定</span>
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = 輸入驗證碼<span>即可繼續前往 { $serviceName }</span>
auth-totp-instruction = 請開啟您的兩階段驗證程式，並輸入其提供的驗證碼。
auth-totp-input-label = 請輸入六位數的驗證碼
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = 確認
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = 需要輸入驗證碼
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = 與兩階段驗證程式配對

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = 請到另一台裝置進行確認
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = 到您的另一台裝置上核准

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = 裝置配對失敗
pair-failure-message-v2 = 無法完成設定，請使用您的信箱登入。
pair-failure-try-again-link = 重試
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = 裝置配對失敗

## Pair index page

pair-sync-header = 與手機或平板電腦上的 { -brand-firefox } 同步
pair-cad-header-v2 = 連結其他裝置
pair-already-have-firefox-paragraph = 手機或平板電腦上也有 { -brand-firefox } 嗎？
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = 同步您的裝置
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = 或下載
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = 掃描即可下載 { -brand-firefox } 行動版，或者將<linkExternal>下載鏈結</linkExternal>寄給自己。
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = 現在不要
pair-take-your-data-message = 將您的 { -brand-firefox } 分頁、書籤、網站密碼隨身帶著走。
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = 開始使用
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR code

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = 同步您的 { -brand-firefox } 使用體驗
# Description shown on the choice screen
pair-choice-description = 在您的所有裝置都能檢視儲存的密碼、分頁、瀏覽紀錄等資訊。
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = 在您想要傳送分頁的裝置上下載或開啟 { -brand-firefox }
# Legend for the radio button fieldset
pair-choice-legend = 請選擇一個選項繼續：
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = 我已經安裝 { -brand-firefox } 行動版
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = 如果您已經在行動裝置上安裝 { -brand-firefox }，就可以立即進行同步。
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = 我還沒安裝 { -brand-firefox } 行動版
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = 在您的行動裝置下載 { -brand-firefox }，然後進行同步。
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = 繼續
# Success banner shown after signing in
pair-signed-in-successfully = 登入成功！
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = 已建立帳號，開始同步。
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = 已建立密碼，開始同步。

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = 下載 { -brand-firefox } 行動版
# Description for the download screen
pair-download-description = 若要與您的手機或平板電腦同步 { -brand-firefox }，首先需要下載安裝 { -brand-firefox } 行動版，以下是操作方式：
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>第 { $stepNumber } 步</b>：使用行動裝置上的攝影機掃描下列 QR Code，下載 { -brand-firefox }：
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>第 { $stepNumber } 步</b>：選擇「繼續同步」後，即可在您的行動裝置上同步 { -brand-firefox } 使用體驗。
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = 繼續同步
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = 連結另一部裝置
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = 將分頁傳送至其他裝置
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = 下載 { -brand-firefox } 行動版

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = 裝置已連線
pair-success-message-2 = 配對成功。
pair-success-tab-close-message = { -brand-firefox } 會自動關閉此分頁。
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = 裝置已連線

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = 確認配對 <span>{ $email }</span>
pair-supp-allow-confirm-button = 確認配對
pair-supp-allow-cancel-link = 取消
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = 確認配對

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = 請到另一台裝置進行確認
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = 到您的另一台裝置上核准

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = 使用應用程式配對
pair-unsupported-message = 您用的是系統相機嗎？必須透過 { -brand-firefox } 程式中的相機配對。
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = 喔喔，看來您使用的不是 { -brand-firefox }。
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = 切換至 { -brand-firefox } 並開啟此頁面，即可連結另一台裝置。
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = 喔喔，看來您使用的不是 { -brand-firefox }。
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = 使用您的 { -product-mozilla-account }連線到行動裝置
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = 於您的電腦使用 { -brand-firefox }，造訪 <b>firefox.com/pair</b>，然後依照畫面上的指示連結您的行動裝置。
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = 更多資訊
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = 喔喔，有些東西不對勁！
pair-unsupported-desktop-firefox-fallback-message-v2 = 請關閉這個分頁然後再試一次。
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = 必須使用 { -brand-firefox }
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = 使用應用程式配對
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = 連結您的行動裝置
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = 有些東西不對勁

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = 要允許登入嗎？
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = 好，允許登入
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = 不是您操作的？<changePassword>請更改密碼</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = 核准登入

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = 到您的行動裝置繼續
pair2-authority-continue-on-mobile-description = 請到手機或平板電腦上進行下列操作。
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = 取消
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = 到您的行動裝置繼續

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = 開啟 { -brand-firefox } 即可同步
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = 若要與其他裝置同步，請在此裝置開啟 { -brand-firefox }，然後造訪 <b>firefox.com/pair</b>。
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = 下載 { -brand-firefox }
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = 開啟 { -brand-firefox } 即可同步

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = 掃描後即可連結您的行動裝置
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = 使用您的手機或平板電腦掃描 QR Code，即可同步您的 { -brand-firefox } 書籤、分頁與更多資料。
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = 連結您行動裝置的 QR Code
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = 其他登入方式
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = 先略過
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = 掃描後即可連結您的行動裝置

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = 已連結您的裝置
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = 正在同步中。可能需要一些時間才會顯示同步過來的資料，請繼續上網。
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = 管理同步設定
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = 裝置已連線

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = 還想要連結其他裝置嗎？
pair2-authority-timeout-and-cancel-timeout-description = 看來動作超出時間限制了。若您還想要連結行動裝置，並且同步 { -brand-firefox } 資料的話，請重試。
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = 已取消
pair2-authority-timeout-and-cancel-canceled-description = 若您改變心意，或想要連結另一台裝置，請重試。
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = 重試
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = 同步設定
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = 連線逾時
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = 已取消配對

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = 完成最後一步即可開始同步
pair2-supplicant-approve-sign-in-instruction = 請到您的電腦上確認登入。
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = 取消
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = 完成最後一步即可開始同步

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = 要將此裝置連結到您的帳號嗎？
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = 連線
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = 取消
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = 連結此裝置

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = 到此裝置開啟 { -brand-firefox }
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = 下載 { -brand-firefox }，即可跨裝置同步書籤、瀏覽紀錄與更多資料。
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = 到 { -brand-firefox } 繼續
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = 正在開啟 { -brand-firefox }…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = 下載 { -brand-firefox }
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = 我已經安裝 { -brand-firefox }
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = 更多資訊
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = 到此裝置開啟 { -brand-firefox }

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = 到 App 中完成配對

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = 連結裝置
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = 於您的電腦使用 { -brand-firefox }，造訪 <b>firefox.com/pair</b>，然後依照畫面上的指示連結您的行動裝置。
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = 更多資訊
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = 準備好了，開始掃描！

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = 已連結您的裝置
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = 正在同步中。可能需要一些時間才會顯示同步過來的資料，請繼續上網。
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = 裝置已連線

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = 看來超出時間限制了。
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = 若要連結您的行動裝置並同步 { -brand-firefox } 資料，請在您的電腦造訪 <b>firefox.com/pair</b>。
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = 已取消
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = 歡迎隨時在您的電腦開啟 <b>firefox.com/pair</b> 連結其他裝置。
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = 此裝置已經登入
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = 若要連結您的桌面版帳號，請先在此裝置登出 { -brand-firefox }，再使用電腦開啟 <b>firefox.com/pair</b> 完成登入。
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = 連線逾時
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = 已取消配對
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = 裝置已登入

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } 想要存取：
permissions-label-email = 電子郵件地址
permissions-label-display-name = 顯示名稱
permissions-label-avatar = 帳號圖片
permissions-continue-button = 繼續
permissions-cancel-button = 取消
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = 確認權限

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = 請更改密碼
force-password-change-info = 我們偵測到您的 { -product-mozilla-account }有可疑活動。為了保護您的帳號，請更改密碼。之後必須使用這組密碼重新登入所有 { -product-mozilla-account }相關服務。
force-password-change-data-info = 不會失去同步的瀏覽紀錄、書籤、登入資訊與其他個人資料。
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = 更改密碼

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } 已確認
service-welcome-signin-success-banner = 登入成功！
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = 下一步：開啟 VPN
service-welcome-vpn-description = 讓您瀏覽器的隱私保護再進一步。請到開啟的面板中打開此功能。
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = 開啟 VPN

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = 設定同步密碼
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = 將會加密您的資料，必須與您的 { -brand-google } 或 { -brand-apple } 帳號密碼不同。

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = 此密碼用於加密同步資料，確保資料安全。
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = 設定同步密碼

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = 請稍後，將帶您前往要登入的應用程式。

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = 輸入您的帳號救援金鑰
account-recovery-confirm-key-instruction = 使用這把金鑰，可從 { -brand-firefox } 伺服器救回您加密過的密碼、書籤等瀏覽資料。
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = 請輸入您的 32 字元帳號救援金鑰
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = 您當時設定的保存提示是：
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = 繼續
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = 找不到您的帳號救援金鑰嗎？
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = 使用救援金鑰重設密碼

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = 建立新密碼
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = 已設定密碼
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = 很抱歉，設定您的密碼時發生問題
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = 使用帳號救援金鑰
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = 您的密碼已重設成功。
reset-password-complete-banner-message = 別忘記到 { -product-mozilla-account } 設定中產生一把新的帳號救援金鑰，避免未來遇到登入問題。
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = 設定新密碼
confirm-backup-code-reset-password-input-label = 請輸入 10 字元長的驗證碼
confirm-backup-code-reset-password-confirm-button = 確認
confirm-backup-code-reset-password-subheader = 請輸入備用驗證碼
confirm-backup-code-reset-password-instruction = 請輸入設定兩階段驗證時保存的任一組備用驗證碼。
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = 被鎖住了嗎？
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = 使用備用驗證碼重設密碼

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = 請收信確認
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = 我們已將確認碼寄到 <span>{ $email }</span>。
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = 請在 10 分鐘內輸入 8 位數的代碼
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = 繼續
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = 重寄確認碼
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = 使用另一個帳號
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = 請收信來重設密碼

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = 重設您的密碼
confirm-totp-reset-password-subheader-v2 = 請輸入兩階段驗證碼
confirm-totp-reset-password-instruction-v2 = 請使用您的<strong>驗證程式</strong>以重設密碼。
confirm-totp-reset-password-trouble-code = 輸入代碼時遇到問題嗎？
confirm-totp-reset-password-confirm-button = 確認
confirm-totp-reset-password-input-label-v2 = 請輸入六位數的驗證碼
confirm-totp-reset-password-use-different-account = 使用另一個帳號
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = 使用兩階段驗證重設密碼

## ResetPassword start page

password-reset-flow-heading = 重設您的密碼
password-reset-forgot-heading = 忘記密碼了嗎？
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>可試著改用 { -brand-google }、{ -brand-apple } 帳號或 Passkey 登入。</signInLink>或輸入您的電子郵件地址，我們會傳送重設密碼用的驗證碼。
password-reset-email-input =
    .label = 請輸入您的電子郵件地址
password-reset-submit-button-2 = 繼續
# Small print below the Continue button. <learnMoreLink> links to a support article about password resets.
password-reset-data-recovery-warning = 重設密碼可能會影響您能否復原已同步的瀏覽器資料。<learnMoreLink>更多資訊</learnMoreLink>
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = 重設您的密碼

## ResetPasswordConfirmed

reset-password-complete-header = 已重設您的密碼
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = 繼續前往 { $serviceName }
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = 密碼重設完成

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = 重設您的密碼
password-reset-recovery-method-subheader = 選擇救援方式
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = 請使用您原先設定的救援方式確認身分。
password-reset-recovery-method-phone = 救援電話號碼
password-reset-recovery-method-code = 備用驗證碼
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info = 剩餘 { $numBackupCodes } 組備用驗證碼
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = 傳送代碼到您的救援電話號碼時遇到問題
password-reset-recovery-method-send-code-error-description = 請稍後再試，或使用您的備用驗證碼。
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = 透過帳號救援方式重設密碼

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = 重設您的密碼
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = 請輸入救援碼
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = 已透過簡訊將六位數救援碼發送至尾碼為 <span>{ $lastFourPhoneDigits }</span> 的門號，此驗證碼將於 5 分鐘後失效，請勿將此驗證碼提供給任何人。
reset-password-recovery-phone-input-label = 請輸入六位數的救援碼
reset-password-recovery-phone-code-submit-button = 確認
reset-password-recovery-phone-resend-code-button = 重船救援碼
reset-password-recovery-phone-resend-success = 已傳送救援碼
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = 被鎖住了嗎？
reset-password-recovery-phone-send-code-error-heading = 傳送救援碼時遇到問題
reset-password-recovery-phone-code-verification-error-heading = 確認您輸入的救援碼時遇到問題
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = 請稍候再試。
reset-password-recovery-phone-invalid-code-error-description = 此救援碼無效，或已失效。
reset-password-recovery-phone-invalid-code-error-link = 要改用備用驗證碼嗎？
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = 透過救援電話號碼重設密碼
reset-password-with-recovery-key-verified-page-title = 密碼重設成功
reset-password-complete-new-password-saved = 已儲存新密碼！
reset-password-complete-recovery-key-created = 已建立新的帳號救援金鑰，請立即下載並儲存。
reset-password-complete-recovery-key-download-info = 萬一您忘記密碼時，必須使用這把金鑰才可以救回資料。<b>本頁面之後不會再顯示，請立即下載金鑰，並儲存在安全的地方。</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = 新增救援金鑰提示

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = 500 錯誤
server-error-description = 抱歉，有些東西怪怪的，我們已經通知相關人員，將會修復此問題。
server-error-home-button = 首頁
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = 伺服器錯誤

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = 錯誤：
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = 正在驗證登入…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = 確認過程發生錯誤
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = 驗證鏈結已失效
signin-link-expired-message-2 = 您點擊的鏈結已失效，或已經被使用過。
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = 登入確認錯誤
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = 正在確認登入

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = 請輸入您的密碼
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = 登入
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = 選擇登入方式
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = 請輸入您的密碼 <span>{ -product-mozilla-account }</span>
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = 開始同步
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = 繼續前往 { $serviceName }
signin-subheader-without-logo-default = 繼續前往帳號設定
signin-button = 登入
signin-header = 登入
signin-use-a-different-account-link = 使用另一個帳號
signin-forgot-password-link = 忘記密碼？
signin-password-button-label = 密碼
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。
signin-code-expired-error = 驗證碼已失效，請重新登入。
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = 某些東西不對勁，請重新登入。
signin-account-locked-banner-heading = 重設您的密碼
signin-account-locked-banner-description = 已鎖定您的帳號，避免遭受可疑活動影響。
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = 請重設密碼即可登入

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = 您點擊的鏈結可能缺少了一些字元，或您的郵件軟體修改了鏈結文字。請確認您複製了完整的網址，再次開啟確認鏈結。
report-signin-header = 要回報未經授權的登入嗎？
report-signin-body = 您將會收到嘗試登入帳號的相關資訊的電子郵件。您想要將該筆登入回報為可疑行為嗎？
report-signin-submit-button = 回報可疑行為
report-signin-support-link = 為什麼會發生？
report-signin-error = 很抱歉，送出報告時發生問題。
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = 回報未經授權的登入
signin-bounced-header = 抱歉，我們鎖定了您的帳號。
# $email (string) - The user's email.
signin-bounced-message = 先前寄到 { $email } 的確認信被退回。為了保護您 { -brand-firefox } 的資料，已暫時鎖定您的帳號。
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = 若這是有效的電子郵件地址，<linkExternal>請讓我們知道</linkExternal>，我們將協助您解鎖帳號。
signin-bounced-create-new-account = 那個信箱已經停用了嗎？請註冊新帳號
back = 返回
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = 帳號已鎖定

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = 完成登入
signin-passkey-fallback-heading = 請輸入您的密碼以進行同步
signin-passkey-fallback-body = 為了確保您的資料安全，使用這把 Passkey 時需要輸入您的密碼。
signin-passkey-fallback-password-label = 密碼
signin-passkey-fallback-continue = 繼續
signin-passkey-fallback-forgot-password-link = 忘記密碼？
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = 需在此裝置輸入密碼
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync.
signin-passkey-fallback-no-prf-description = 此瀏覽器或裝置無法使用您的 Passkey 登入 Sync。
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync, so the user must enter their password this time.
signin-passkey-fallback-unwrap-failed-heading = 無法使用您的 Passkey 來解鎖 Sync
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = 某些東西怪怪的，這次需要輸入密碼。
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = 更多資訊
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = 請輸入您的密碼以進行同步

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = 請輸入確認碼
signin-passwordless-code-subheading = 使用這組代碼，只需要簡單一步即可完成登入。
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction = 請在 { $expirationMinutes } 分鐘內輸入寄送到 <email>{ $email }</email> 的代碼。
signin-passwordless-code-input-label-v2 = 請輸入六位數的驗證碼
signin-passwordless-code-confirm-button = 確認
signin-passwordless-code-required-error = 請輸入確認碼
signin-passwordless-code-expired = 驗證碼失效？
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown = { $seconds } 秒後可寄送新驗證碼郵件
signin-passwordless-code-resend-link = 重寄新驗證碼。
signin-passwordless-code-resend-error = 有些東西怪怪的，無法寄出新的確認碼。
signin-passwordless-code-other-account-link = 使用另一個帳號

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = 使用這組代碼，只需要簡單一步即可完成註冊。

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = 您的帳號已開啟兩階段驗證，請使用密碼登入。
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = 使用電子郵件接收代碼登入
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = 使用電子郵件接收代碼註冊

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = 登入
signin-recovery-method-subheader = 選擇救援方式
signin-recovery-method-details = 請使用您原先設定的救援方式確認身分。
signin-recovery-method-phone = 救援電話號碼
signin-recovery-method-code-v2 = 備用驗證碼
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 = 剩餘 { $numBackupCodes } 組備用驗證碼
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = 傳送代碼到您的救援電話號碼時遇到問題
signin-recovery-method-send-code-error-description = 請稍後再試，或使用您的備用驗證碼。
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = 使用救援方式登入

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = 登入
signin-recovery-code-sub-heading = 請輸入備用驗證碼
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = 請輸入設定兩階段驗證時保存的任一組備用驗證碼。
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = 請輸入 10 字元長的備用驗證碼
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = 確認
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = 使用救援電話號碼
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = 被鎖住了嗎？
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = 需要使用備用驗證碼
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = 傳送代碼到您的救援電話號碼時遇到問題
signin-recovery-code-use-phone-failure-description = 請稍候再試。
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = 使用備用驗證碼登入

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = 登入
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = 請輸入救援碼
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = 已透過簡訊將六位數驗證碼發送至尾碼為 <span>{ $lastFourPhoneDigits }</span> 的門號，此驗證碼將於 5 分鐘後失效，請勿將此驗證碼提供給任何人。
signin-recovery-phone-input-label = 請輸入六位數的驗證碼
signin-recovery-phone-code-submit-button = 確認
signin-recovery-phone-resend-code-button = 重寄驗證碼
signin-recovery-phone-resend-success = 已傳送驗證碼
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = 被鎖住了嗎？
signin-recovery-phone-send-code-error-heading = 傳送驗證碼時遇到問題
signin-recovery-phone-code-verification-error-heading = 確認您輸入的驗證碼時遇到問題
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = 請稍候再試。
signin-recovery-phone-invalid-code-error-description = 此驗證碼無效，或已失效。
signin-recovery-phone-invalid-code-error-link = 要改用備用驗證碼嗎？
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = 成功登入。若您再次使用救援電話號碼登入，可能會遇到帳號限制。
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = 使用救援電話號碼登入

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = 感謝您提高警覺
signin-reported-message = 已通知我們的營運團隊。像這樣的回報可以幫助我們阻擋入侵者。
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = 已回報可疑登入

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = 請輸入您的確認碼 <span>{ -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = 請在 5 分鐘內輸入寄送到 <email>{ $email }</email> 的代碼。
signin-token-code-input-label-v2 = 請輸入六位數的安全碼
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = 確認
signin-token-code-code-expired = 驗證碼失效？
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = 重寄新驗證碼。
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown = { $seconds } 秒後可寄送新驗證碼郵件
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = 請輸入確認碼
signin-token-code-resend-error = 有些東西怪怪的，無法寄出新的確認碼。
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = 使用電子郵件接收代碼確認登入

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = 登入
signin-totp-code-subheader-v2 = 請輸入兩階段驗證碼
signin-totp-code-instruction-v4 = 請使用您的<strong>驗證程式</strong>確認登入動作。
signin-totp-code-input-label-v4 = 請輸入六位數的驗證碼
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = 為什麼會要求您進行驗證？
signin-totp-code-aal-banner-content = 您為帳號設定了兩階段驗證，但還沒有在此裝置上使用驗證碼登入過。
signin-totp-code-aal-sign-out = 登出此裝置
signin-totp-code-aal-sign-out-error = 很抱歉，將您登出時發生問題
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = 確認
signin-totp-code-other-account-link = 使用另一個帳號
signin-totp-code-recovery-code-link = 輸入代碼時遇到問題嗎？
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = 需要輸入驗證碼
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = 透過兩階段驗證登入

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = 授權此登入
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = 請到 { $email } 收信，取得授權碼。
signin-unblock-code-input = 輸入授權碼
signin-unblock-submit-button = 繼續
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = 需要輸入授權碼
signin-unblock-code-incorrect-length = 授權碼必須包含 8 個字元
signin-unblock-code-incorrect-format-2 = 授權碼僅可包含字母或數字
signin-unblock-resend-code-button = 沒在收件匣或垃圾信件匣中找到嗎？點此重送
signin-unblock-support-link = 為什麼會發生？
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = 核准此次登入

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = 確認您的電子郵件地址
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = 請輸入您的確認碼 <span>{ -product-mozilla-account }</span>
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = 請在 5 分鐘內輸入寄送到 <email>{ $email }</email> 的代碼。
confirm-signup-code-input-label = 請輸入六位數的驗證碼
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = 確認
confirm-signup-code-sync-button = 開始同步
confirm-signup-code-code-expired = 驗證碼失效？
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = 重寄新驗證碼。
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown = { $seconds } 秒後可寄送新驗證碼郵件
confirm-signup-code-success-alert = 成功確認帳號
# Error displayed in tooltip.
confirm-signup-code-is-required-error = 需要輸入確認碼
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = 登入後，{ -brand-firefox } 將嘗試使用您的轉寄信箱帶您回到原網站。

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = 設定密碼
signup-relay-info = 需要設定密碼，才能安全地管理轉寄信箱，並使用 { -brand-mozilla } 的安全工具。
signup-sync-info = 在使用 { -brand-firefox } 的所有地方同步您的密碼、書籤與更多資料。
signup-sync-info-with-payment = 在使用 { -brand-firefox } 的所有地方同步您的密碼、付款方式、書籤與更多資料。
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = 更改電子郵件地址
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = 註冊帳號

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = 已開啟同步
signup-confirmed-sync-success-banner = { -product-mozilla-account } 已確認
signup-confirmed-sync-button = 開始上網
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = 隨時隨地使用 { -brand-firefox } 都可同步使用您的密碼、付款方式、地址、書籤、上網紀錄與更多資訊。
signup-confirmed-sync-description-v2 = 隨時隨地使用 { -brand-firefox } 都可同步使用您的密碼、地址、書籤、上網紀錄與更多資訊。
signup-confirmed-sync-add-device-link = 新增另一台裝置
signup-confirmed-sync-manage-sync-button = 管理同步
signup-confirmed-sync-set-password-success-banner = 已設定同步密碼
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = 已開啟同步

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = 需要更新 { -brand-firefox }
update-firefox-description = { -product-mozilla-account }需要用到您目前版本的 { -brand-firefox } 仍不支援的功能，請下載安裝最新版 { -brand-firefox } 再繼續。
update-firefox-download-button = 下載最新版本
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = 需要更新 { -brand-firefox }
