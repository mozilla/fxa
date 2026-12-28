# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.


## Badge component
## A small inline label for a short status or descriptor.

# Label of a badge that marks a feature as in beta
badge-beta = Beta
# Label of a badge that marks a feature as new
badge-new = Yeni

## Banner component

resend-code-success-banner-heading = E-postanıza yeni bir kod gönderildi.
resend-link-success-banner-heading = E-postanıza yeni bir bağlantı gönderildi.
# $accountsEmail is the Mozilla accounts sender email address (e.g. accounts@firefox.com)
resend-success-banner-description = Sorunsuz ulaşması için { $accountsEmail } adresini kişi listenize ekleyebilirsiniz.

## ButtonBack component
## Allows users to click a back arrow to navigate to the previous page

button-back-aria-label = Geri
button-back-title = Geri

## ButtonDownloadRecoveryKey
## Clicking on this button downloads a plain text file that contains the user's account recovery key
## The account recovery key can be used to recover data when users forget their account password

# Button to download the account recovery key as a plain text file and navigate to the next step
# The next (and final) step is an optional prompt to save a storage hint
recovery-key-download-button-v4 = İndir ve devam et
# Error message shown in a banner if the account recovery key download failed.
# The id keeps "pdf" from when this was a PDF, to preserve existing translations.
recovery-key-pdf-download-error = Hesap kurtarma anahtarınız indirilirken bir sorun oluştu.

## ButtonPasskeySignin

button-passkey-signin = Geçiş anahtarıyla giriş yap
# This is a loading state indicating that we are waiting for the user to
# interact with their authenticator to approve the sign-in. They should see a
# device prompt/pop-up with authentication options (or message indicating that
# no passkeys are available).
button-passkey-signin-loading = Güvenli giriş yapılıyor…

## Dark mode toggle

dark-mode-toggle-light = Açık
dark-mode-toggle-dark = Koyu
dark-mode-toggle-system = Sistem
dark-mode-toggle-label = Temayı değiştir

## Tooltip notifications for actions performed on account recovery keys or one-time use codes

datablock-download =
    .message = İndirildi
datablock-copy =
    .message = Kopyalandı
datablock-print =
    .message = Yazdırıldı

## Success banners for datablock actions.
## $count – number of codes

datablock-copy-success =
    { $count ->
        [one] Kod kopyalandı
       *[other] Kodlar kopyalandı
    }
datablock-download-success =
    { $count ->
        [one] Kod indirildi
       *[other] Kodlar indirildi
    }
datablock-print-success =
    { $count ->
        [one] Kod yazdırıldı
       *[other] Kodlar yazdırıldı
    }

##

# Tooltip notification when an account recovery key or one-time use code is copied.
datablock-inline-copy =
    .message = Kopyalandı

## DeviceInfoBlock component
## The strings here are used to display information about the origin of activity happening on a user's account
## For example, when connecting another device to the user's account

# Variables { $city }, { $region }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, British Columbia, Canada (estimated)'
device-info-block-location-city-region-country = { $city }, { $region }, { $country } (tahmini)
# Variables { $region }, { $country } represent the estimated location of the user's device
# For example, 'British Columbia, Canada (estimated)'
device-info-block-location-region-country = { $region }, { $country } (tahmini)
# Variables { $city }, { $country } represent the estimated location of the user's device
# For example, 'Vancouver, Canada (estimated)'
device-info-block-location-city-country = { $city }, { $country } (tahmini)
# Variable { $country } represent the estimated location of the user's device
# For example, 'Canada (estimated)'
device-info-block-location-country = { $country } (tahmini)
# When an approximate location for the user's device could not be determined
device-info-block-location-unknown = Bilinmeyen konum
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $genericOSName } is the name of the operating system that created the request (e.g., MacOS, Windows, iOS)
device-info-browser-os = { $browserName } - { $genericOSName }
# Variable { $browserName } is the browser that created the request (e.g., Firefox)
# Variable { $deviceName } is the user-chosen name of the device that created the request (e.g., Laurel's MacBook Pro)
device-info-browser-device = { $browserName } - { $deviceName }
# Variable { $ipAddress } represents the IP address where the request originated
# The IP address is a string of numbers separated by periods (e.g., 192.158.1.38)
device-info-ip-address = IP adresi: { $ipAddress }

## Firefox Promo Banner component
## Shown at the top of settings to promote installing Firefox on mobile (when
## the user is on Firefox) or switching to Firefox (on other browsers).

firefox-promo-banner-mobile-heading = Nerede olursanız olun { -brand-firefox } yanınızda
firefox-promo-banner-mobile-description = Sekmelerinizi, yer imlerinizi ve parolalarınızı tüm cihazlarınız arasında eşitleyin. Üstelik tüm verileriniz güvenle şifrelenmiş olarak saklanır.
firefox-promo-banner-mobile-cta = Cihaz bağlayın
firefox-promo-banner-switch-heading = Hızlıca geçiş yapın, kolayca alışın.
firefox-promo-banner-switch-description = { -brand-firefox }’a geçtiğinizde yer imlerinizi, parolalarınızı, geçmişinizi ve diğer verilerinizi aktararak hiç ara vermeden gezinmeye devam edebilirsiniz.
firefox-promo-banner-switch-cta = { -brand-firefox }’a geçin

## Footer

# Accessible name of the navigation landmark that holds the footer links
footer-nav-label = Altbilgi
# Link to the Mozilla accounts help site
footer-help-link = Yardım
# Hidden text on the button that opens the language and theme settings. A screen reader says it before the name of the current language.
footer-preferences-button = Dil ve tema
# Hidden text on the settings button when it only opens the language setting. A screen reader says it before the name of the current language.
footer-preferences-button-language = Dil
# Hidden text on the settings button when it only opens the theme setting. A screen reader says it before the name of the current theme.
footer-preferences-button-theme = Tema
# Label for the group of theme choices: System, Light, Dark
footer-theme-legend = Tema

## FormPasswordInlineCriteria

form-password-with-inline-criteria-signup-new-password-label =
    .label = Parola
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Parola tekrarı
form-password-with-inline-criteria-signup-submit-button = Hesap oluştur
form-password-with-inline-criteria-reset-new-password =
    .label = Yeni parola
form-password-with-inline-criteria-confirm-password =
    .label = Parolayı onaylayın
form-password-with-inline-criteria-reset-submit-button = Yeni parola oluştur
form-password-with-inline-criteria-old-password-label =
    .label = Eski parola
form-password-with-inline-criteria-change-password-submit-button = Parolayı değiştir
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Parola
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Parola tekrarı
form-password-with-inline-criteria-set-password-submit-button = Eşitlemeyi başlat
form-password-with-inline-criteria-match-error = Parolalar uyuşmuyor
form-password-with-inline-criteria-sr-too-short-message = Parola en az 8 karakterden oluşmalıdır.
form-password-with-inline-criteria-sr-not-email-message = Parolanız e-posta adresinizi içeremez.
form-password-with-inline-criteria-sr-not-common-message = Parolanız yaygın olarak kullanılan bir parola olmamalıdır.
form-password-with-inline-criteria-sr-requirements-met = Girdiğiniz parola tüm parola gereksinimlerine uygun.
form-password-with-inline-criteria-sr-passwords-match = Girilen parolalar eşleşiyor.

## FormVerifyCode

# Fallback default localized error message for empty input field
form-verify-code-default-error = Bu alanı doldurmalısınız

## FormVerifyTotp component
## Form to enter a time-based one-time-passcode (e.g., 6-digit numeric code or 8-digit alphanumeric code)

# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may only contain numbers
# $codeLength : number of digits in a valid code
form-verify-totp-disabled-button-title-numeric = Devam etmek için { $codeLength } haneli kodu yazın
# Information explaining why button is disabled, also read to screen readers
# Submit button is disabled unless a valid code format is entered
# Used when the code may contain numbers and/or letters
# $codeLength : number of characters in a valid code
form-verify-totp-disabled-button-title-alphanumeric = Devam etmek için { $codeLength } karakterlik kodu yazın
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } hesap kurtarma anahtarı
get-data-trio-title-backup-verification-codes = Yedek kimlik doğrulama kodları
get-data-trio-download-2 =
    .aria-label = İndir
    .title = İndir
get-data-trio-copy-2 =
    .aria-label = Kopyala
    .title = Kopyala
get-data-trio-print-2 =
    .aria-label = Yazdır
    .title = Yazdır

## Images - these are all aria labels used for illustrations
## Aria labels are used as alternate text that can be read aloud by screen readers.

# Aria-label option for an alert symbol
alert-icon-aria-label =
    .aria-label = Uyarı
# Aria-label option for an alert symbol
icon-attention-aria-label =
    .aria-label = Dikkat
# Aria-label option for an alert symbol
icon-warning-aria-label =
    .aria-label = Uyarı
authenticator-app-aria-label =
    .aria-label = Kimlik doğrulayıcı uygulaması
backup-codes-icon-aria-label-v2 =
    .aria-label = Yedek kimlik doğrulama kodları etkinleştirildi
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Yedek kimlik doğrulama kodları devre dışı bırakıldı
# An icon of phone with text message. A back recovery phone number
backup-recovery-sms-icon-aria-label =
    .aria-label = Kurtarma kısa mesajı etkin
# Disabled version of backup-recovery-sms-icon-aria-label
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Kurtarma kısa mesajı devre dışı
# Used to select Canada as country code for phone number
canadian-flag-icon-aria-label =
    .aria-label = Kanada bayrağı
# Used to  indicate a general checkmark, as in something checked off in a list!
checkmark-icon-aria-label =
    .aria-label = İşaretle
# Used to  indicate a check mark for a successful state/action
checkmark-success-icon-aria-label =
    .aria-label = Başarılı
# Used to indicate a check mark for an enabled state/option
checkmark-enabled-icon-aria-label =
    .aria-label = Etkin
# Used to indicate that an action will navigate forward or open a detail view
chevron-right-icon-aria-label =
    .aria-label = Sağ ok
# Used on X icon to dismiss a message such as an alert or banner
close-icon-aria-label =
    .aria-label = Mesajı kapat
# Used to decorate a code you enter for verification purposes
code-icon-aria-label =
    .aria-label = Kod
# Used to decorate an edit or rename control
edit-icon-aria-label =
    .aria-label = Düzenle
error-icon-aria-label =
    .aria-label = Hata
# Used as information icon for informative messaging
info-icon-aria-label =
    .aria-label = Bilgi
# Used to select United States as a country code for phone number
usa-flag-icon-aria-label =
    .aria-label = Amerika Birleşik Devletleri bayrağı
# Used for loading arrow icon
icon-loading-arrow-aria-label =
    .aria-label = Yükleniyor
# Used for passkey icon
icon-passkey-aria-label =
    .aria-label = Geçiş anahtarı
hearts-broken-image-aria-label =
    .aria-label = Her birinde kırık bir kalp olan bir bilgisayar ve bir cep telefonu
hearts-verified-image-aria-label =
    .aria-label = Her birinde kalp atışları olan bir bilgisayar, cep telefonu ve tablet
signin-recovery-code-image-description =
    .aria-label = Gizli metin içeren belge.
signin-totp-code-image-label =
    .aria-label = 6 basamaklı gizli kodu olan bir cihaz.
# Used for an image of a key on a shield surrounded by 5 other icons representing information that can be recovered with the account recovery key.
# Other icons and their meaning: Gear (settings), star (favorites), clock (history), magnifying glass (search) and lock (passwords).
security-shield-aria-label =
    .aria-label = Bir hesap kurtarma anahtarını betimleyen resim.
# Used for an image of a single key.
recovery-key-image-aria-label =
    .aria-label = Bir hesap kurtarma anahtarını betimleyen resim.
password-image-aria-label =
    .aria-label = Parola girmeyi betimleyen bir çizim.
lightbulb-aria-label =
    .aria-label = Saklama ipucu oluşturmayı betimleyen çizim.
email-code-image-aria-label =
    .aria-label = Kod içeren bir e-postayı betimleyen çizim.
recovery-phone-image-description =
    .aria-label = Kısa mesajla kod alan bir mobil cihaz.
recovery-phone-code-image-description =
    .aria-label = Bir mobil cihaza ulaşan kod.
backup-recovery-phone-image-aria-label =
    .aria-label = SMS mesajı özelliğine sahip mobil cihaz
backup-authentication-codes-image-aria-label =
    .aria-label = Kodlar görünen cihaz ekranı
sync-clouds-image-aria-label =
    .aria-label = Eşitleme simgesi olan bulutlar
confetti-falling-image-aria-label =
    .aria-label = Düşen konfeti animasyonu
# In this context, “VPN” is a VPN service built into the Firefox browser, and generally isn't localized differently than “VPN”
vpn-welcome-image-aria-label =
    .aria-label = VPN’in etkin olduğunu gösteren “VPN” yazısını ve yeşil onay işaretli dairesel bir rozet içeren { -brand-firefox } penceresi.
sync-devices-image-aria-label =
    .aria-label = Eşitleme yapan bir masaüstü tarayıcı penceresi ve cep telefonu, yanlarında { -brand-firefox } maskotu
# Aria label for the Firefox logo and wordmark shown together as a brand lockup
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } logosu
# This id is referenced by `PasswordSuccessImage` but was never added here, so
# the aria-label has been falling back to English in every locale.
password-success-image-aria-label =
    .aria-label = Parolanın başarıyla değiştirildiğini gösteren çizim.

## InlineRecoveryKeySetupCreate component
## Users see this view when we prompt them to generate an account recovery key
## after signing in.

inline-recovery-key-setup-signed-in-firefox-2 = { -brand-firefox }’a giriş yaptınız.
inline-recovery-key-setup-create-header = Hesabınızın güvenliğini sağlayın
# This is a subheader asking users to create an account recovery key, indicating it will only take a moment to complete.
inline-recovery-key-setup-create-subheader = Verilerinizi korumak için bir dakikanızı ayırır mısınız?
inline-recovery-key-setup-info = Parolanızı unutursanız eşitlenmiş gezinti verilerinizi kurtarabilmek için bir hesap kurtarma anahtarı oluşturun.
inline-recovery-key-setup-start-button = Hesap kurtarma anahtarı oluşturun
inline-recovery-key-setup-later-button = Daha sonra oluşturacağım

## Input Password

# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will hide the password.
input-password-hide = Parolayı gizle
# Tooltip displayed on a password input visibility toggle. Expresses the toggle action, where clicking on the toggle will show the password.
input-password-show = Parolayı göster
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (visible) state of the textbox content.
input-password-hide-aria-2 = Parolanız şu anda ekranda görülebilir durumda.
# Message read by screen readers when focus is on a password input visibility toggle. Expresses current (hidden) state of the textbox content.
input-password-show-aria-2 = Parolanız şu anda gizli.
# Message read by screen readers after clicking on a password input visibility toggle to show the password. Expresses the new (visible) state of the textbox content.
input-password-sr-only-now-visible = Parolanız artık ekranda görülebilir.
# Message read by screen readers after clicking on a password input visibility toggle to hide the password. Expresses the new (hidden) state of the textbox content.
input-password-sr-only-now-hidden = Parolanız gizlendi.

## Phone number component

# This is an aria-label available to screen readers for a selection list that includes country flags, country name and country code
input-phone-number-country-list-aria-label = Ülke seçin
input-phone-number-enter-number = Telefon numarasını yazın
input-phone-number-country-united-states = Amerika Birleşik Devletleri
input-phone-number-country-canada = Kanada

## LinkDamaged component

# The user followed a password reset link that was received by email
# but the link is damaged (for example mistyped or broken by the email client)
reset-pwd-link-damaged-header = Parolayı sıfırlama bağlantısı hasarlı
# The user followed a link to signin that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
signin-link-damaged-header = Onay bağlantısı zarar görmüş
# The user followed a link to report an invalid signin attempt that was received by email
# but the link was damaged (for example mistyped or broken by the email client).
report-signin-link-damaged-header = Bozuk bağlantı
# The user followed a link received by email, but the link was damaged.
reset-pwd-link-damaged-message = Tıkladığınız bağlantıda bazı karakterler eksikti. Bağlantı, e-posta istemciniz tarafından bozulmuş olabilir. Adresi dikkatle kopyalayıp tekrar deneyin.

## LinkExpired component

# Button to request a new link if the previous link that was emailed to the user is expired
link-expired-new-link-button = Yeni bağlantı iste

## LinkRememberPassword component

# immediately before remember-password-signin-link
remember-password-text = Parolanızı hatırladınız mı?
# shown in the password reset flow when the account may have a passkey; immediately before remember-password-signin-link
remember-password-passkey-text = Geçiş anahtarınız var mı veya parolanızı hatırladınız mı?
# link navigates to the sign in page
remember-password-signin-link = Giriş yap

## Locale Toggle Component

locale-toggle-select-label = Dil seçin
locale-toggle-browser-default = Tarayıcı varsayılanı
# Users will see this heading when the URL or network request is malformed, e.g. a query parameter is required and is invalid
error-bad-request = Hatalı istek
# Browser tab title for the page shown when the URL or network request is malformed, e.g. a required query parameter is invalid.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
error-bad-request-page-title = Hatalı istek

## PairUnsupportedHint - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when they open the pairing link
## outside the Firefox app. It tells them how to finish pairing in Firefox.

pair-unsupported-hint-heading = Eşleştirmeyi uygulamada tamamlayın
# Shown first when the page is open inside another app, which the user must close
pair-unsupported-hint-step-close-page = Bu sayfayı kapatın
# <b> emphasises the name of the button the user taps in Firefox
pair-unsupported-hint-step-app-menu = <b>Uygulama menüsüne</b> dokunun
# <b> emphasises the name of the menu item the user taps in Firefox
pair-unsupported-hint-step-sign-in = <b>Giriş yapın</b>, ardından kodu tarayın
# Opens a Mozilla support article about connecting a device without a QR code
pair-unsupported-hint-learn-more-link = Daha fazla bilgi al

## PasswordStrengthInline component
## These strings are conditions that need to be met to qualify as a strong password

password-strength-long-instruction = Başka sitelerde kullanmadığınız, güçlü bir parola seçin. Güvenlik gereksinimlerini karşıladığından emin olun:
password-strength-short-instruction = Güçlü bir parola seçin:
password-strength-inline-min-length = En az 8 karakter
password-strength-inline-not-email = E-posta adresiniz olmamalı
password-strength-inline-not-common = Yaygın olarak kullanılan bir parola olmamalı
password-strength-inline-confirmed-must-match = Onay yeni parola ile eşleşiyor
password-strength-inline-passwords-match = Parolalar eşleşiyor

## PromoQrMobile component
## Promotional aside encouraging users to download the Firefox mobile app via QR code.

# "Your phone. Your rules." refers to the user being able to control what browser they use on their own phone.
promo-qr-mobile-heading = Sizin telefonunuz, sizin kurallarınız.
# Value proposition variant. Refers to resuming browsing on another device.
promo-qr-mobile-heading-treatment-a = Nereye giderseniz gidin, kaldığınız yerden devam edin
# Value proposition variant. "tabs" are the open pages in a browser.
promo-qr-mobile-heading-treatment-b = Sekmeleriniz ve diğer verileriniz telefonunuzda sizi bekliyor
# Value proposition variant. Refers to using the same trusted browser on a phone.
promo-qr-mobile-heading-treatment-c = Güvendiğiniz tarayıcı artık telefonunuzda
# Value proposition variant. "Different screen" refers to the phone rather than the desktop.
promo-qr-mobile-heading-treatment-d = Aynı { -brand-firefox }, başka ekran.
# Value proposition variant. "stop here" means privacy protection should continue onto the phone.
promo-qr-mobile-heading-treatment-e = Gizliliğiniz burada sona ermemeli
# Value proposition variant. Refers to keeping browsing activity private.
promo-qr-mobile-heading-treatment-f = İnternette yaptıklarınız size özel kalsın
# Value proposition variant. "noise" refers to distractions and clutter.
promo-qr-mobile-heading-treatment-g = Telefonunuzda dikkat dağıtıcı unsurları azaltın
# Value proposition variant. Refers to a calmer browsing experience on the phone.
promo-qr-mobile-heading-treatment-h = Daha sakin bir gezinme deneyimini yanınızda taşıyın
# Appears below a QR code that a user can scan to download the Firefox mobile app
promo-qr-mobile-description-v2 = Mobil uygulamayı indirmek için okutun
# Note that for RTL languages, this should be translated as "the lower-left corner of your screen," instead of "the lower-right corner."
promo-qr-mobile-qr-alt =
    .alt = { -brand-firefox } mobil uygulamasını indirmek için QR kodu. Kodu okutmak için telefonunuzun kamerasını ekranınızın sağ alt köşesine doğrultun.

## Notification Promo Banner component

account-recovery-notification-cta = Oluştur
account-recovery-notification-header-value = Parolanızı unutursanız verileriniz kaybolmasın
account-recovery-notification-header-description = Parolanızı unutursanız eşitlenmiş gezinti verilerinizi kurtarmak için bir hesap kurtarma anahtarı oluşturun.
recovery-phone-promo-cta = Kurtarma telefonu ekleyin
recovery-phone-promo-heading = Kurtarma telefonuyla hesabınıza ekstra koruma ekleyin
recovery-phone-promo-description = İki aşamalı kimlik doğrulama uygulamanızı kullanamıyorsanız artık SMS yoluyla tek kullanımlık parolayla giriş yapabilirsiniz.
recovery-phone-promo-info-link = Kurtarma ve SIM swap saldırısı hakkında daha fazla bilgi alın
promo-banner-dismiss-button =
    .aria-label = Bildirimi kapat

## Ready component

ready-complete-set-up-instruction = Yeni parolanızı diğer { -brand-firefox } cihazlarınıza girerek kurulumu tamamlayın.
manage-your-account-button = Hesabınızı yönetin
# This is a string that tells the user they can use whatever service prompted them to reset their password or to verify their email
# Variables:
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
ready-use-service = { $serviceName } artık kullanıma hazır
# The user successfully accomplished a task (password reset, confirm email) that lets them use their account
ready-use-service-default = Artık hesap ayarlarını kullanmaya hazırsınız
# Message shown when the account is ready but the user is not signed in
ready-account-ready = Hesabınız hazır!
ready-continue = Devam et
sign-in-complete-header = Giriş onaylandı
sign-up-complete-header = Hesap onaylandı
primary-email-verified-header = Ana e-posta onaylandı
# Browser tab title for the page confirming the user’s sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-in-complete-page-title = Giriş onaylandı
# Browser tab title for the page confirming the user’s new account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
sign-up-complete-page-title = Hesap onaylandı
# Browser tab title for the page confirming the user’s primary email address.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
primary-email-verified-page-title = Ana e-posta onaylandı

## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

# This heading is shown above a list of options for storing the account recovery key
# "key" here refers to "account recovery key"
flow-recovery-key-download-storage-ideas-heading-v2 = Anahtarınızı saklayabileceğiniz yerler:
flow-recovery-key-download-storage-ideas-folder-v2 = Güvenli bir cihazdaki bir klasör
flow-recovery-key-download-storage-ideas-cloud = Güvenilir bulut depolama
flow-recovery-key-download-storage-ideas-print-v2 = Yazdırılmış fiziksel kopya
flow-recovery-key-download-storage-ideas-pwd-manager = Parola yöneticisi

## RecoveryKeySetupHint
## This is the final step in the account recovery key creation flow after a Sync signin or in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# The header of the last step in the account recovery key creation flow
# "key" here refers to the "account recovery key"
flow-recovery-key-hint-header-v2 = Anahtarınızı bulmanıza yardımcı olacak bir ipucu ekleyin
# This message explains why saving a storage hint can be helpful. The account recovery key could be "stored" in a physical (e.g., printed) or virtual location (e.g., in a device folder or in the cloud).
# "it" here refers to the storage hint, NOT the "account recovery key"
flow-recovery-key-hint-message-v3 = Bu ipucu, hesap kurtarma anahtarınızı nerede sakladığınızı size hatırlatmalı. Verilerinizi kurtarmak için parola sıfırlama esnasında bu ipucunu size gösterebiliriz.
# The label for the text input where the user types in the storage hint they want to save.
# The storage hint is optional, and users can leave this blank.
flow-recovery-key-hint-input-v2 =
    .label = İpucunuzu yazın (isteğe bağlı)
# The text of the "submit" button. Clicking on this button will save the hint (if provided) and exit the account recovery key creation flow.
# "Finish" refers to "Finish the account recovery key creation process"
flow-recovery-key-hint-cta-text = Bitir
# Error displayed in a tooltip if the hint entered by the user exceeds the character limit.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-char-limit-error = İpucu 255 karakterden kısa olmalıdır.
# Error displayed in a tooltip if the user included unsafe unicode characters in their hint.
# "Hint" refers to "storage hint"
flow-recovery-key-hint-unsafe-char-error = İpucu güvensiz unicode karakterler içeremez. Yalnızca harf, sayı, noktalama işareti ve simge içerebilir.

## ResetPasswordWarning component
## Warning shown to users resetting their password without an account recovery key,
## surfacing options to keep their browser data

password-reset-warning-icon = Uyarı
password-reset-chevron-expanded = Uyarıyı daralt
password-reset-chevron-collapsed = Uyarıyı genişlet
password-reset-warning-review-sign-in-options = Tarayıcı verilerinizi korumak için giriş seçeneklerini inceleyin
password-reset-warning-have-key = Hesap kurtarma anahtarınız var mı?
# "it" refers to the user's account recovery key.
password-reset-warning-use-key-link-v2 = Parolanızı sıfırlarken tarayıcı verilerinizi korumak için kurtarma anahtarınızı kullanın
password-reset-warning-signed-in-device = Hâlâ başka bir cihazdan giriş yapmış durumda mısınız?
password-reset-warning-signed-in-device-description = Tarayıcı verilerinize erişebilirsiniz. Parolanızı sıfırladıktan sonra verilerinizi geri yükleyip eşitlemek için o cihazdan giriş yapın.
password-reset-warning-restore-data-link = Giriş yapmış bir cihazdan tarayıcı verilerinizi geri yüklemeyi öğrenin
password-reset-warning-new-device = Yeni bir cihaza geçtiniz ama eskilerine artık erişemiyor musunuz?
password-reset-warning-new-device-description = Parolanızı sıfırladıktan sonra { -brand-firefox } sunucularındaki şifrelenmiş tarayıcı verilerinizi bu cihazda kullanamazsınız.

## Alert Bar

alert-bar-close-message = Mesajı kapat

## User's avatar

avatar-your-avatar =
    .alt = Avatarınız
avatar-default-avatar =
    .alt = Varsayılan avatar

##

bento-menu-title-3 = { -brand-mozilla } ürünleri
bento-menu-tagline = Gizliliğinizi koruyan diğer { -brand-mozilla } ürünleri
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Bilgisayarlar için { -brand-firefox } tarayıcısı
bento-menu-firefox-mobile = Mobil cihazlar için { -brand-firefox } tarayıcısı
bento-menu-made-by-mozilla = { -brand-mozilla } güvencesiyle

## Connect another device promo

connect-another-fx-mobile = { -brand-firefox }’u mobil cihazınıza veya tabletinize indirin
connect-another-find-fx-mobile-2 = { -brand-firefox } tarayıcısını { -google-play } ve { -app-store }’da bulabilirsiniz.
# Alt text for Google Play and Apple App store images that will be shown if the image can't be loaded.
# These images are used to encourage users to download Firefox on their mobile devices.
connect-another-play-store-image-2 =
    .alt = { -brand-firefox }’u { -google-play }’den indir
connect-another-app-store-image-3 =
    .alt = { -brand-firefox }’u { -app-store }’dan indir

## Connected services section

cs-heading = Bağlı hizmetler
cs-description = Kullandığınız ve giriş yaptığınız her şey.
cs-cannot-refresh =
    Üzgünüz, bağlı hizmetlerin listesi yenilenirken bir
    sorun oluştu.
cs-cannot-disconnect = İstemci bulunamadı, bağlantı kesilemiyor
# This string is used in a notification message near the top of the page.
# Variables:
#   $service (String) - the name of a device or service that uses Mozilla accounts
#                       (for example: "Firefox Lockwise")
cs-logged-out-2 = { $service } oturumu kapatıldı
cs-refresh-button =
    .title = Bağlı hizmetleri yenile
# Button under the "Connected services" header that starts the flow to pair
# another device to the user's account.
cs-connect-device-button = Cihaz bağla
# Link text to a support page on missing or duplicate devices
cs-missing-device-help = Eksik veya çift kayıtlar mı var?
cs-disconnect-sync-heading = Sync bağlantısını kes

## This string is used in a modal dialog when the user starts the disconnect from
## Sync process.
## Variables:
##   $device (String) - the name of a device using Mozilla accounts
##                      (for example: "Firefox Nightly on Google Pixel 4a")

cs-disconnect-sync-content-3 =
    Gezinti verileriniz <span>{ $device }</span> cihazında kalacak,
    ancak artık hesabınızla eşitlenmeyecek.
cs-disconnect-sync-reason-3 = <span>{ $device }</span> cihazının bağlantısını kesme nedeniniz nedir?

## The following are the options for selecting a reason for disconnecting the
## device

cs-disconnect-sync-opt-prefix = Cihaz:
cs-disconnect-sync-opt-suspicious = Şüpheli
cs-disconnect-sync-opt-lost = Kayboldu veya çalındı
cs-disconnect-sync-opt-old = Eski veya değiştirildi
cs-disconnect-sync-opt-duplicate = Çift kopya
cs-disconnect-sync-opt-not-say = Söylemek istemiyorum

##

cs-disconnect-advice-confirm = Tamam, anladım
cs-disconnect-lost-advice-heading = Kayıp veya çalınan cihazın bağlantısı kesildi
cs-disconnect-lost-advice-content-3 = Cihazınız kaybolduysa veya çalındıysa bilgilerinizi güvende tutmak için hesap ayarlarınızdan { -product-mozilla-account } parolanızı değiştirmelisiniz. Ayrıca verilerinizi uzaktan silme konusunda cihaz üreticinizden bilgi almanızı öneririz.
cs-disconnect-suspicious-advice-heading = Şüpheli cihazın bağlantısı kesildi
cs-disconnect-suspicious-advice-content-2 = Bağlantısını kestiğiniz cihaz gerçekten şüpheliyse bilgilerinizi güvende tutmak için hesap ayarlarınızdan { -product-mozilla-account } parolanızı değiştirmelisiniz. { -brand-firefox } tarayıcınıza kaydettiğiniz ve adres çubuğuna about:logins yazarak görebileceğiniz parolaları da değiştirmenizi öneririz.
cs-sign-out-button = Çıkış yap

## Sub-rows shown beneath a connected browser entry to indicate which Mozilla
## services that browser is currently authorized to access via its refresh token.

# Shown as a read-only sub-row under a browser device entry to indicate that
# the device's refresh token is authorized for Firefox’s built-in VPN.
# In this context, "VPN" is a VPN service built into the Firefox browser, and
# generally isn’t localized differently than "VPN".
cs-scope-firefox-vpn = { -brand-firefox }’un VPN özelliği

## Data collection section

dc-heading = Veri toplanması ve kullanımı
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } tarayıcısı
dc-subheader-content-2 = { -product-mozilla-accounts }nın teknik verileri ve etkileşim verilerini { -brand-mozilla }'ya göndermesine izin veriyorum.
dc-subheader-ff-content = { -brand-firefox } tarayıcınızın teknik veri ve etkileşim verisi ayarlarını incelemek veya güncellemek isterseniz { -brand-firefox } ayarlarını açıp Gizlilik ve Güvenlik bölümüne gidin.
dc-opt-out-success-2 = Ayrılma işlemi başarılı. { -product-mozilla-accounts } artık teknik verileri ve etkileşim verilerini { -brand-mozilla }'ya göndermeyecek.
dc-opt-in-success-2 = Teşekkürler! Bu verileri paylaşmanız { -product-mozilla-accounts }nı geliştirmemize yardımcı oluyor.
dc-opt-in-out-error-2 = Üzgünüz, veri toplama tercihiniz değiştirilirken bir sorun oluştu
dc-learn-more = Daha fazla bilgi al

## Synced data row

dc-subheader-synced-data = Eşitlenmiş veriler
# <accountSettingsLink> opens Firefox's "Account and sync" settings on Firefox Desktop, and is plain text elsewhere.
dc-synced-data-content = { -brand-mozilla } sunucularında depolanan eşitlenmiş verileri silebilirsiniz. Bu işlem, cihazlarınızdaki verileri otomatik olarak silmez ve eşitlemeyi kapatmaz. Bu cihazda nelerin eşitleneceğini yönetmek için { -brand-firefox } Ayarları’nda <accountSettingsLink>Hesap ve eşitleme bölümüne gidin</accountSettingsLink>.
dc-synced-data-delete-button = Eşitlenmiş verileri sil
drop-down-menu-title-2 = { -product-mozilla-account } menüsü
# This is displayed in the Settings menu after user's click on their profile icon.
# Following this string on a new line will be their display name (user's name or email)
drop-down-menu-signed-in-as-v2 = Giriş yapan kullanıcı
drop-down-menu-sign-out = Çıkış yap
drop-down-menu-sign-out-error-2 = Üzgünüz, çıkış yapılırken bir sorun oluştu

## Flow Container

flow-container-back = Geri dön

## Delete synced data flow, step 1: confirm password

delete-sync-data-step-1 = Adım 1/2
delete-sync-data-confirm-pwd-heading = Güvenliğiniz için parolanızı yeniden yazın
delete-sync-data-confirm-pwd-input-label = Parolanızı girin
delete-sync-data-confirm-pwd-submit-button = Devam et

## Delete synced data flow, step 2: confirm deletion and choose devices to sign out of

delete-sync-data-step-2 = Adım 2/2
delete-sync-data-heading = Eşitlenmiş veriler silinsin mi?
delete-sync-data-content = Bu işlem, eşitlenmiş verilerinizi cihazlarınızdan değil, { -brand-mozilla } sunucularından siler. Eşitleme açıksa verileriniz yeniden { -brand-mozilla } sunucularına eşitlenir. Eşitleme işlemi giriş yaptığınız her yerde devam eder.
# $deviceName (String) - the name of the device the user is currently using
delete-sync-data-this-device = { $deviceName } (bu cihaz)
# Shown in place of a device name when the device didn't report one
delete-sync-data-unknown-device = Bilinmeyen cihaz
# Heading above the list of devices the user can choose to sign out of
delete-sync-data-sign-out-heading = Veri eşitlemeyi durdurmak için çıkış yapın
# Shown beside a device the user checked to sign out of
delete-sync-data-sign-out-badge = Çıkış yap
delete-sync-data-cancel = Vazgeç
delete-sync-data-delete = Sil
delete-sync-data-delete-and-sign-out = Sil ve çıkış yap

## FlowRecoveryKeyConfirmPwd - Second view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen asks the user to confirm their password before generating a new key

flow-recovery-key-confirm-pwd-heading-v2 = Güvenliğiniz için parolanızı yeniden yazın
flow-recovery-key-confirm-pwd-input-label = Parolanızı girin
# Clicking on this button will check the password and create an account recovery key
flow-recovery-key-confirm-pwd-submit-button = Hesap kurtarma anahtarı oluştur
# For users with an existing account recovery key, clicking on this button will
# check the password, delete the existing key and create a new account recovery key
flow-recovery-key-confirm-pwd-submit-button-change-key = Yeni hesap kurtarma anahtarı oluştur

## FlowRecoveryKeyDownload - Third view in the PageRecoveryKeyCreate flow
## Users see this view when they are generating a new account recovery key
## This screen displays the generated key and allows users to download or copy the key

flow-recovery-key-download-heading-v2 = Hesap kurtarma anahtarı oluşturuldu. Hemen indirip saklayın
# The "key" here refers to the term "account recovery key"
flow-recovery-key-download-info-v2 = Parolanızı unutursanız bu anahtarı kullanarak verilerinizi kurtarabilirsiniz. Şimdi bu anahtarı indirin ve unutmayacağınız bir yerde saklayın. Daha sonra bu sayfaya geri dönemezsiniz.
# This link allows user to proceed to the next step without clicking the download button
flow-recovery-key-download-next-link-v2 = İndirmeden devam et

## FlowRecoveryKeyHint
## This is the fourth and final step in the account recovery key creation flow in account settings
## Prompts the user to save an (optional) storage hint about the location of their account recovery key.

# Success message displayed in alert bar after the user has finished creating an account recovery key.
flow-recovery-key-success-alert = Hesap kurtarma anahtarı oluşturuldu

## FlowRecoveryKeyInfo - First view in the PageRecoveryKeyCreate flow

# The header of the first view in the Recovery Key Create flow
flow-recovery-key-info-header = Parolanızı unutursanız kullanabileceğiniz bir hesap kurtarma anahtarı oluşturun
# The header of the first view in the Recovery Key Create flow when replacing an existing recovery key
flow-recovery-key-info-header-change-key = Hesap kurtarma anahtarınızı değiştirin
# In the first view of the PageRecoveryKeyCreate flow, this is the first of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-shield-bullet-point-v2 = Gezinti verilerinizi, parolalarınızı, yer imlerini ve diğer bilgilerinizi şifreliyoruz. Gizlilik açısından en doğrusu bu, ama parolanızı unutursanız verilerinizi kaybedebilirsiniz.
# In the first view of the PageRecoveryKeyCreate flow, this is the second of two bullet points explaining why the user should create an account recovery key
flow-recovery-key-info-key-bullet-point-v2 = Bu yüzden hesap kurtarma anahtarı oluşturmanız çok önemli. Verilerinizi geri getirmek istediğinizde anahtarınızı kullanabilirsiniz.
# The text of the "submit" button to start creating (or changing) an account recovery key
flow-recovery-key-info-cta-text-v3 = Başla
# Link to cancel account recovery key change and return to settings
flow-recovery-key-info-cancel-link = İptal

## FlowSetup2faApp

flow-setup-2fa-qr-heading = Kimlik doğrulama uygulamanıza bağlanın
# DEV NOTE: "2a" in the id should be "2fa". This typo is kept intentionally to
# avoid losing existing translations; fix it when creating a new version of
# this string.
flow-setup-2a-qr-instruction = <strong>1. adım:</strong> Duo veya Google Authenticator gibi bir kimlik doğrulama uygulamasına bu QR kodunu okutun.
# Alt text for the QR-code image shown during two-step authentication setup.
# “setup secret key” refers to the long code you can copy instead of scanning.
# Not to be confused with the 6-digit codes generated by the authenticator app.
flow-setup-2fa-qr-alt-text =
    .alt = İki aşamalı doğrulamayı ayarlamak için QR kodu. Kodu okutun veya onun yerine gizli anahtarı görmek için “QR kodunu okutamıyor musunuz?”u seçin.
flow-setup-2fa-cant-scan-qr-button = QR kodunu okutamıyor musunuz?
flow-setup-2fa-manual-key-heading = Kodu kendiniz yazın
flow-setup-2fa-manual-key-instruction = <strong>1. adım:</strong> Bu kodu istediğiniz bir kimlik doğrulama uygulamasına yazın.
flow-setup-2fa-scan-qr-instead-button = Bunun yerine QR kodu okutulsun mu?
# links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication#w_step-one
flow-setup-2fa-more-info-link = Kimlik doğrulama uygulamaları hakkında daha fazla bilgi alın
flow-setup-2fa-button = İleri
flow-setup-2fa-step-2-instruction = <strong>2. adım:</strong> Kimlik doğrulama uygulamanızdaki kodu yazın.
flow-setup-2fa-input-label = 6 basamaklı kodu yazın
flow-setup-2fa-code-error = Kod geçersiz veya süresi dolmuş. Kimlik doğrulama uygulamanızı kontrol edip yeniden deneyin.

## The step to choose the two step authentication method in the two step
## authentication setup flow.

flow-setup-2fa-backup-choice-heading = Bir kurtarma yöntemi seçin
flow-setup-2fa-backup-choice-description = Bu yöntem, mobil cihazınıza veya kimlik doğrulama uygulamanıza erişemiyorsanız giriş yapmanızı sağlar.
flow-setup-2fa-backup-choice-phone-title = Kurtarma telefonu
flow-setup-2fa-backup-choice-phone-badge = En kolay
flow-setup-2fa-backup-choice-phone-info = SMS ile kurtarma kodu alın. yalnızca Şu anda ABD ve Kanada’da kullanılabilir.
flow-setup-2fa-backup-choice-code-title = Yedek kimlik doğrulama kodları
flow-setup-2fa-backup-choice-code-badge = En güvenli
flow-setup-2fa-backup-choice-code-info = Tek kullanımlık kimlik doğrulama kodları oluşturup kaydedin.
# This link points to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
flow-setup-2fa-backup-choice-learn-more-link = Kurtarma ve SIM swap saldırısı hakkında bilgi alın

## The backup code confirm step of the setup 2 factor authentication flow,
## where the user confirm that they have saved their backup authentication codes
## by entering one of them.

flow-setup-2fa-backup-code-confirm-heading = Yedek kimlik doğrulama kodunu yazın
# codes here refers to backup authentication codes
flow-setup-2fa-backup-code-confirm-confirm-saved = Kodları kaydettiğinizi onaylamak için kodlardan birini yazın. Kimlik doğrulama uygulamanıza erişemediğinizde bu kodlar olmadan giriş yapamayabilirsiniz.
flow-setup-2fa-backup-code-confirm-code-input = 10 karakterli kodu yazın
# Clicking on this button finishes the whole flow upon success.
flow-setup-2fa-backup-code-confirm-button-finish = Bitir

## The backup codes download step of the setup 2 factor authentication flow

flow-setup-2fa-backup-code-dl-heading = Yedek kimlik doğrulama kodlarını kaydedin
flow-setup-2fa-backup-code-dl-save-these-codes = Bunları unutmayacağınız bir yerde saklayın. Kimlik doğrulama uygulamanıza erişiminiz olmadığında giriş yapmak için bu kodlardan birini girmeniz gerekecek.
flow-setup-2fa-backup-code-dl-button-continue = İleri

##

flow-setup-2fa-inline-complete-success-banner = İki aşamalı kimlik doğrulama etkinleştirildi
flow-setup-2fa-inline-complete-success-banner-description = Bağlı cihazlarınızın hepsini korumak için bu hesabı kullandığınız her yerde oturumunuzu kapatmalı ve ardından yeni iki aşamalı kimlik doğrulamanızla yeniden giriş yapmalısınız.
flow-setup-2fa-inline-complete-backup-code = Yedek kimlik doğrulama kodları
flow-setup-2fa-inline-complete-backup-phone = Kurtarma telefonu
# $count (Number) - an integer representing the number of backup
# authentication codes remaining
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kod kaldı
       *[other] { $count } kod kaldı
    }
flow-setup-2fa-inline-complete-backup-code-description = Mobil cihazınızla veya kimlik doğrulama uygulamanızla giriş yapamıyorsanız bu en güvenli kurtarma yöntemidir.
flow-setup-2fa-inline-complete-backup-phone-description = Kimlik doğrulama uygulamanızla giriş yapamıyorsanız bu en kolay kurtarma yöntemidir.
flow-setup-2fa-inline-complete-learn-more-link = İki aşamalı kimlik doğrulama, hesabınızı nasıl korur?
# $serviceName (String) - the name of the product that the user will be
# redirected to.
flow-setup-2fa-inline-complete-continue-button = { $serviceName } hizmetine devam et
flow-setup-2fa-prompt-heading = İki aşamalı kimlik doğrulamayı ayarla
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-description = { $serviceName }, hesabınızı güvende tutmak için iki aşamalı kimlik doğrulamasını ayarlamanızı gerektiriyor.
# Success banner shown at the top of the page when the user signed in with a passkey.
flow-setup-2fa-prompt-passkey-success-banner = Geçiş anahtarıyla başarıyla giriş yapıldı
# Body copy shown when the user signed in with a passkey and the service still
# requires two-step authentication setup.
# Variable { $serviceName } is the name of the product (e.g. Firefox Add-ons)
# that requests two-step authentication setup.
flow-setup-2fa-prompt-passkey-description = { $serviceName }, { -product-mozilla-account }nız için ayrıca iki aşamalı kimlik doğrulama gerektirir. Kurulumdan sonra geçiş anahtarıyla giriş yaptığınızda iki aşamalı kimlik doğrulamaya artık ihtiyacınız olmayacak.
# "these authenticator apps" links to https://support.mozilla.org/kb/secure-firefox-account-two-step-authentication
flow-setup-2fa-prompt-use-authenticator-apps = Devam etmek için <authenticationAppsLink>bu kimlik doğrulama uygulamalarından</authenticationAppsLink> herhangi birini kullanabilirsiniz.
flow-setup-2fa-prompt-continue-button = Devam et

## FlowSetupPhoneConfirmCode

# verification code refers to a code sent by text message to confirm phone number ownership
# and complete setup
flow-setup-phone-confirm-code-heading = Doğrulama kodunu girin
# $phoneNumber is a partially obfuscated phone number with only the last 4 digits showing (e.g., *** *** 1234)
# span element applies formatting to ensure the number is always displayed left-to-right
flow-setup-phone-confirm-code-instruction = <span>{ $phoneNumber }</span> numarasına kısa mesajla altı haneli bir kod gönderdik. Bu kodun geçerlilik süresi 5 dakikadır.
flow-setup-phone-confirm-code-input-label = 6 basamaklı kodu girin
flow-setup-phone-confirm-code-button = Onayla
# button to resend a code by text message to the user's phone
# followed by a button to resend a code
flow-setup-phone-confirm-code-expired = Kodun süresi mi doldu?
flow-setup-phone-confirm-code-resend-code-button = Kodu yeniden gönder
flow-setup-phone-confirm-code-resend-code-success = Kod gönderildi
flow-setup-phone-confirm-code-success-message-v2 = Kurtarma telefonu eklendi
flow-change-phone-confirm-code-success-message = Kurtarma telefonu değiştirildi
flow-setup-phone-submit-number-heading = Telefon numaranızı doğrulayın
# The code is a 6-digit code send by text message/SMS
flow-setup-phone-verify-number-instruction = { -brand-mozilla }’dan numaranızı doğrulamak için bir kod içeren bir SMS alacaksınız. Bu kodu kimseyle paylaşmayın.
# The initial rollout of the recovery phone is only available to users with US and Canada mobile phone numbers.
# Voice over Internet Protocol (VoIP), is a technology that uses a broadband Internet connection instead of a regular (or analog) phone line to make calls.
# Phone mask services (for example Relay) provide a temporary virtual number to avoid providing a real phone number.
# Both VoIP and phone masks can be unreliable for one-time-passcode (OTP) verification
flow-setup-phone-submit-number-info-message-v2 = Kurtarma telefonu yalnızca Amerika Birleşik Devletleri ve Kanada’da kullanılabilir. VoIP numaraları ve telefon maskeleri önerilmez.
flow-setup-phone-submit-number-legal = Numaranızı verdiğinizde, yalnızca hesabınızı doğrulama amacıyla size kısa mesaj gönderebilmemiz için numaranızı saklamamızı kabul etmiş olursunuz. Mesaj ve veri ücretleri uygulanabilir.
# cliking on the button sends a code by text message to the phone number typed in by the user
flow-setup-phone-submit-number-button = Kodu gönder

## HeaderLockup component, the header in account settings

header-menu-open = Menüyü kapat
header-menu-closed = Site gezinti menüsü
header-back-to-top-link =
    .title = Başa dön
header-back-to-settings-link =
    .title = { -product-mozilla-account } ayarlarına dön
header-title-2 = { -product-mozilla-account }
header-help = Yardım

## Linked Accounts section

la-heading = Bağlı hesaplar
la-description = Aşağıdaki hesaplara erişim izni verdiniz.
la-unlink-button = Bağlantıyı kes
la-unlink-account-button = Bağlantıyı kes
la-set-password-button = Parola belirle
la-unlink-heading = Üçüncü taraf hesabıyla bağlantıyı kes
la-unlink-content-3 = Hesabınızın bağlantısını kesmek istediğinizden emin misiniz? Hesabınızın bağlantısını kesmeniz bağlı hizmetlerden otomatik olarak çıkış yapmanızı sağlamaz. Bunu yapmak için "Bağlı hizmetler" bölümünden manuel olarak çıkış yapmanız gerekecektir.
la-unlink-content-4 = Hesabınızın bağlantısını kaldırmadan önce bir parola belirlemelisiniz. Hesabınızın bağlantısını kaldırdıktan sonra parolanız olmadan giriş yapamazsınız.
nav-linked-accounts = { la-heading }

## Modal - Default values for a message directed at the user where the user can typically Confirm or Cancel.

modal-close-title = Kapat
modal-cancel-button = İptal
modal-default-confirm-button = Onayla

## ModalMfaProtected

modal-mfa-protected-title = Onay kodunu girin
modal-mfa-protected-subtitle = Hesap bilgilerinizi değiştirenin siz olduğunuzu kontrol etmeliyiz
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationTime (Number) - the expiration time in minutes
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] <email>{ $email }</email> adresine gönderdiğimiz kodu { $expirationTime } dakika içinde girin.
       *[other] <email>{ $email }</email> adresine gönderdiğimiz kodu { $expirationTime } dakika içinde girin.
    }
modal-mfa-protected-input-label = 6 basamaklı kodu girin
modal-mfa-protected-cancel-button = Vazgeç
modal-mfa-protected-confirm-button = Onayla
modal-mfa-protected-code-expired = Kodun süresi mi doldu?
# Link to resend a new code to the user's email.
modal-mfa-protected-resend-code-link = E-posta ile yeni kod gönder.
# Error shown when the code is correct but the device clock is too far ahead of the server time.
modal-mfa-protected-clock-skew-error = Cihazınızın saati yanlış. Cihazınızın tarih ve saatini düzeltip yeniden deneyin.

## Modal Verify Session

mvs-verify-your-email-2 = E-postanızı onaylayın
mvs-enter-verification-code-2 = Onay kodunuzu girin
# This string is used to show a notification to the user for them to enter confirmation code to confirm their email.
# Variables:
#   email (String) - the user's email
mvs-enter-verification-code-desc-2 = Lütfen <email>{ $email }</email> adresine gönderilen onay kodunu 5 dakika içinde girin.
msv-cancel-button = İptal
msv-submit-button-2 = Onayla

## Settings Nav

nav-settings = Ayarlar
nav-profile = Profil
nav-security = Güvenlik
nav-connected-services = Bağlı hizmetler
nav-data-collection = Veri toplanması ve kullanımı
nav-paid-subs = Ücretli abonelikler
nav-email-prefs = E-posta tercihleri

## Page2faChange

page-2fa-change-title = İki aşamalı doğrulamayı değiştir
page-2fa-change-success = İki aşamalı kimlik doğrulama güncellendi
page-2fa-change-success-additional-message = Bağlı cihazlarınızın hepsini korumak için bu hesabı kullandığınız her yerde oturumunuzu kapatmalı ve ardından yeni iki aşamalı kimlik doğrulamanızla yeniden giriş yapmalısınız.
page-2fa-change-totpinfo-error = İki aşamalı kimlik doğrulama uygulamanız değiştirilirken bir hata oluştu. Daha sonra yeniden deneyin.
page-2fa-change-qr-instruction = <strong>1. adım:</strong> Bu QR kodunu Duo veya Google Authenticator gibi bir kimlik doğrulama uygulamasıyla tarayın. Bu işlem yeni bir bağlantı oluşturur. Eski bağlantılar artık çalışmayacaktır.

## Two Step Authentication - replace backup authentication code

# Page title
tfa-backup-codes-page-title = Yedek kimlik doğrulama kodları
# Error shown when API call fails while replacing existing backup codes
tfa-replace-code-error-3 = Yedek kimlik doğrulama kodlarınız değiştirilirken bir sorun oluştu
# Error shown when API call fails while creating new backup codes (user had none)
tfa-create-code-error = Yedek kimlik doğrulama kodlarınız oluşturulurken bir sorun oluştu
# Success message shown in alert bar after successfully replacing existing backup codes
tfa-replace-code-success-alert-4 = Yedek kimlik doğrulama kodları güncellendi
# Success message shown after creating backup codes for the first time
tfa-create-code-success-alert = Yedek kimlik doğrulama kodları oluşturuldu
# Custom messaging for users replacing existing backup codes - Download step (1 of 2)
# On this step, the codes are not yet replaced in the database - the old codes are still valid until step 2 is completed.
tfa-replace-code-download-description = Bu kodları unutmayacağınız bir yerde saklayın. Sonraki adımı tamamladığınızda eski kodlarınız iptal olacaktır.
# Custom messaging for users replacing existing backup codes - Confirm step (2 of 2)
# Until this confirmation step is successfully completed, the old codes are still active and the new codes are not saved in the database.
tfa-replace-code-confirm-description = Kodlarınızı kaydettiğinizi onaylamak için kodlardan birini girin. Bu adımı tamamladığınızda eski yedek kimlik doğrulama kodlarınız devre dışı bırakılacaktır.
# Error shown when the entered backup code does not match any of the generated codes
tfa-incorrect-recovery-code-1 = Yanlış yedek kimlik doğrulama kodu

## Page2faSetup

page-2fa-setup-title = İki aşamalı doğrulama
page-2fa-setup-totpinfo-error = İki aşamalı doğrulama ayarlanırken bir hata oluştu. Daha sonra yeniden deneyin.
# code here refers to "backup authentication code"
page-2fa-setup-incorrect-backup-code-error = Bu kod doğru değil. Yeniden deneyin.
page-2fa-setup-success = İki aşamalı kimlik doğrulama etkinleştirildi
page-2fa-setup-success-additional-message = Bağlı cihazlarınızın hepsini korumak için bu hesabı kullandığınız her yerde oturumunuzu kapatmalı ve ardından iki aşamalı kimlik doğrulamayla yeniden giriş yapmalısınız.

## Avatar change page

avatar-page-title =
    .title = Profil fotoğrafı
avatar-page-add-photo = Fotoğraf ekle
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fotoğraf çek
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Fotoğrafı kaldır
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Yeniden fotoğraf çek
avatar-page-cancel-button = İptal
avatar-page-save-button = Kaydet
avatar-page-saving-button = Kaydediliyor…
avatar-page-zoom-out-button =
    .title = Uzaklaştır
avatar-page-zoom-in-button =
    .title = Yakınlaştır
avatar-page-rotate-button =
    .title = Döndür
avatar-page-camera-error = Kamera başlatılamadı
avatar-page-new-avatar =
    .alt = yeni profil fotoğrafı
avatar-page-file-upload-error-3 = Profil fotoğrafınız yüklenirken bir sorun oluştu
avatar-page-delete-error-3 = Profil fotoğrafınız silinirken bir sorun oluştu
avatar-page-image-too-large-error-2 = Resim dosyası boyutu yüklenemeyecek kadar büyük

## Password change page

pw-change-header =
    .title = Parolayı değiştir
pw-8-chars = En az 8 karakter olmalı
pw-not-email = E-posta adresiniz olmamalı
pw-change-must-match = Yeni parola eşleşme onayı
pw-commonly-used = Yaygın olarak kullanılan bir parola olmamalı
# linkExternal is a link to a mozilla.org support article on password strength
pw-tips = Güvende kalın: Aynı parolaları farklı yerlerde kullanmayın. <linkExternal>Güçlü parolalar oluşturmak</linkExternal> için daha fazla ipucu görün.
pw-change-cancel-button = İptal
pw-change-save-button = Kaydet
pw-change-forgot-password-link = Parolanızı unuttunuz mu?
pw-change-current-password =
    .label = Mevcut parolanızı yazın
pw-change-new-password =
    .label = Yeni parolanızı yazın
pw-change-confirm-password =
    .label = Yeni parolanızı doğrulayın
pw-change-success-alert-2 = Parola güncellendi

## Password create page

pw-create-header =
    .title = Parola oluştur
pw-create-success-alert-2 = Parola ayarlandı
pw-create-error-2 = Üzgünüz, parolanız ayarlanırken bir sorun oluştu

## Delete account page

delete-account-header =
    .title = Hesabı sil
delete-account-step-1-2 = Adım 1/2
delete-account-step-2-2 = Adım 2/2
delete-account-confirm-title-4 = { -product-mozilla-account }nızı, internette güvenliğinizi ve verimliliğinizi artıran aşağıdaki { -brand-mozilla } ürün ve hizmetlerine bağlamış olabilirsiniz:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = { -brand-firefox } verilerini eşitleme
delete-account-product-firefox-addons = { -brand-firefox } Eklentileri
delete-account-acknowledge = Hesabınızı sildiğinizde aşağıdakileri de kabul etmiş olursunuz:
delete-account-chk-box-1-v4 =
    .label = Sahip olduğunuz tüm ücretli abonelikler iptal edilecektir
delete-account-chk-box-2 =
    .label = { -brand-mozilla } ürünlerinde kayıtlı bilgilerinizi ve özellikleri kaybedebilirsiniz
delete-account-chk-box-3 =
    .label = Bu e-postayı yeniden etkinleştirseniz bile kayıtlı bilgileriniz geri gelmeyecektir
delete-account-chk-box-4 =
    .label = addons.mozilla.org’da yayımladığınız tüm eklentiler ve temalar silinecektir
delete-account-continue-button = Devam
delete-account-delete-button-passwordless = Hesabı sil
delete-account-password-input =
    .label = Parolanızı yazın
delete-account-cancel-button = İptal
delete-account-delete-button-2 = Sil

## Delete synced data flow
## Reached from the "Synced data" row in Settings > Data Collection and Use.

delete-sync-data-page-title = Eşitlenmiş verileri sil
delete-sync-data-back-button-title = Ayarlara dön
# Shown in Settings after the user deletes their synced data and signs out of every device
delete-sync-data-success = Eşitlenmiş verileriniz { -brand-mozilla } sunucularından silindi.
# Shown in Settings after the user deletes their synced data but stays signed in on at least one device
delete-sync-data-success-still-signed-in = Eşitlenmiş verileriniz { -brand-mozilla } sunucularından silindi. Giriş yapmış olduğunuz cihazlardaki veriler yeniden eşitlenecek.
delete-sync-data-error = { -brand-mozilla } sunucularındaki eşitlenmiş verilerinizi silemedik. Daha sonra yeniden deneyin.
delete-sync-data-sign-out-error = Eşitlenmiş verileriniz { -brand-mozilla } sunucularından silindi. Ancak bazı cihazlardaki oturumlarınız kapatılamadı. Daha sonra tekrar deneyin.

## Display name page

display-name-page-title =
    .title = Görünen ad
display-name-input =
    .label = Görünen adı yazın
submit-display-name = Kaydet
cancel-display-name = İptal
display-name-update-error-2 = Görünen adınız güncellenirken bir sorun oluştu
display-name-success-alert-2 = Görünen ad güncellendi

## PagePasskeyAdd - Loading page shown during passkey creation

page-passkey-add-creating-heading = Geçiş anahtarı oluşturuluyor…
page-passkey-add-follow-prompts = Cihazınızdaki yönergeleri izleyin.
page-passkey-add-cancel = Vazgeç

## Success / Error messages (shown in alert bar after returning to settings)

page-passkey-add-success = Geçiş anahtarı oluşturuldu
page-passkey-add-error-system-v3 = Geçiş anahtarı kurulumu tamamlanamadı. Daha sonra tekrar deneyin.

## Recent account activity
## All strings except title indicate an event that occurred from the user's account
## These are displayed as a list with the date when the event occured

recent-activity-title = Son hesap etkinlikleri
# Clicking this button reveals the older account activity that is hidden at first.
recent-activity-show-more-button = Daha fazla göster
recent-activity-account-create-v2 = Hesap oluşturuldu
recent-activity-account-disable-v2 = Hesap devre dışı bırakıldı
recent-activity-account-enable-v2 = Hesap etkinleştirildi
recent-activity-account-login-v2 = Hesap girişi başlatıldı
recent-activity-account-reset-v2 = Parola sıfırlama başlatıldı
# This string appears under recent account activity when there were email bounces associated with the account, but those were recently cleared (i.e. removed/deleted).
# An email bounce is when an email is sent to an email address and fails/receives a non-delivery receipt from the recipient's mail server.
recent-activity-emails-clearBounces-v2 = Geri dönen e-postalar temizlendi
recent-activity-account-login-failure = Hesaba giriş denemesi başarısız oldu
recent-activity-account-two-factor-added = İki aşamalı kimlik doğrulama etkinleştirildi
recent-activity-account-two-factor-requested = İki aşamalı kimlik doğrulama istendi
recent-activity-account-two-factor-failure = İki aşamalı kimlik doğrulama başarısız oldu
recent-activity-account-two-factor-success = İki aşamalı doğrulama başarılı oldu
recent-activity-account-two-factor-removed = İki aşamalı kimlik doğrulama kaldırıldı
recent-activity-account-password-reset-requested = Parola sıfırlama istendi
recent-activity-account-password-reset-success = Hesap parolası başarıyla sıfırlandı
recent-activity-account-recovery-key-added = Hesap kurtarma anahtarı etkinleştirildi
recent-activity-account-recovery-key-verification-failure = Hesap kurtarma anahtarı doğrulanamadı
recent-activity-account-recovery-key-verification-success = Hesap kurtarma anahtarı başarıyla doğrulandı
recent-activity-account-recovery-key-removed = Hesap kurtarma anahtarı kaldırıldı
recent-activity-account-password-added = Yeni parola eklendi
recent-activity-account-password-changed = Parola değiştirildi
recent-activity-account-secondary-email-added = İkinci e-posta adresi eklendi
recent-activity-account-secondary-email-removed = İkinci e-posta adresi kaldırıldı
recent-activity-account-emails-swapped = Birinci ve ikinci e-postalar birbirleriyle değiştirildi
recent-activity-session-destroy = Oturum kapatıldı
recent-activity-account-recovery-phone-send-code = Kurtarma telefon kodu gönderildi
recent-activity-account-recovery-phone-setup-complete = Kurtarma telefonu kurulumu tamamlandı
recent-activity-account-recovery-phone-signin-complete = Kurtarma telefonuyla giriş tamamlandı
recent-activity-account-recovery-phone-signin-failed = Kurtarma telefonuyla giriş başarısız oldu
recent-activity-account-recovery-phone-removed = Kurtarma telefonu kaldırıldı
recent-activity-account-recovery-codes-replaced = Kurtarma kodları değiştirildi
recent-activity-account-recovery-codes-created = Kurtarma kodları oluşturuldu
recent-activity-account-recovery-codes-signin-complete = Kurtarma kodlarıyla giriş tamamlandı
recent-activity-password-reset-otp-sent = Parola sıfırlama onay kodu gönderildi
recent-activity-password-reset-otp-verified = Parola sıfırlama onay kodu doğrulandı
recent-activity-must-reset-password = Parola sıfırlama gerekli
recent-activity-account-recovery-phone-replace-complete = Kurtarma telefonu değiştirildi
recent-activity-account-recovery-phone-replace-failure = Kurtarma telefonu değiştirilemedi
recent-activity-account-two-factor-replace-success = İki aşamalı kimlik doğrulama değiştirildi
recent-activity-account-two-factor-replace-failure = İki aşamalı kimlik doğrulama değiştirilemedi
recent-activity-account-recovery-phone-setup-failed = Kurtarma telefonu kurulumu başarısız oldu
recent-activity-account-recovery-phone-reset-password-complete = Kurtarma telefonu kullanılarak parola sıfırlandı
recent-activity-account-recovery-phone-reset-password-failed = Kurtarma telefonu kullanılarak parola sıfırlanamadı
# A code was emailed to the user to authorize a sensitive account change (e.g. removing 2FA, deleting the account).
recent-activity-account-mfa-otp-sent = Hesap değiştirme izni istendi
# The user successfully entered the code emailed to authorize a sensitive account change.
recent-activity-account-mfa-otp-verified = Hesap değiştirmeye izin verildi
# The user entered an incorrect or expired code when trying to authorize a sensitive account change.
recent-activity-account-mfa-otp-failed = Hesap değiştirme yetkilendirmesi başarısız oldu
recent-activity-account-passkey-registration-success = Geçiş anahtarı eklendi
recent-activity-account-passkey-registration-failure = Geçiş anahtarı kaydı başarısız
recent-activity-account-passkey-removed = Geçiş anahtarı kaldırıldı
recent-activity-account-passkey-authentication-success = Geçiş anahtarıyla giriş tamamlandı
recent-activity-account-passkey-authentication-failure = Geçiş anahtarıyla giriş başarısız oldu
recent-activity-account-passwordless-login-otp-sent = Parolasız giriş kodu gönderildi
recent-activity-account-passwordless-login-otp-failed = Parolasız giriş kodu kullanılamadı
recent-activity-account-passwordless-login-otp-verified = Parolasız giriş kodu doğrulandı
recent-activity-account-passwordless-registration-complete = Parolasız hesap kaydı tamamlandı
recent-activity-account-recovery-codes-set = Kurtarma kodları ayarlandı
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey was set up so it can also unlock the user's synced browser data (bookmarks, history, open tabs), which previously required their password.
recent-activity-account-passkey-wrap-created = Eşitleme için geçiş anahtarı etkinleştirildi
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to set a passkey up to unlock the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-creation-failure = Geçiş anahtarıyla eşitleme kurulamadı
# A passkey is a sign-in method that replaces a password. This string is shown when a passkey that could unlock the user's synced browser data had that access turned off, leaving the passkey itself usable for signing in.
recent-activity-account-passkey-wrap-deleted = Geçiş anahtarının eşitleme erişimi kaldırıldı
# A passkey is a sign-in method that replaces a password. This string is shown when an attempt to turn off a passkey's access to the user's synced browser data did not complete.
recent-activity-account-passkey-wrap-deletion-failure = Geçiş anahtarının eşitleme erişimi kaldırılamadı
# A passkey is a sign-in method that replaces a password. Resetting a forgotten password re-encrypts the user's synced browser data, which their passkeys can no longer unlock. This string is shown when that happened and the passkeys need to be set up for syncing again.
recent-activity-account-passkey-wrap-invalidated = Parola sıfırlandıktan sonra geçiş anahtarlarının eşitleme erişimi kaldırıldı
# Security event was recorded, but the activity details are unknown or not shown to user
recent-activity-unknown = Diğer hesap etkinlikleri

## PageRecoveryKeyCreate

# The page title displayed at the top of the flow container
recovery-key-create-page-title = Hesap kurtarma anahtarı
# Tooltip text and aria label for back arrow that takes users out of the account recovery key generation flow
# and back to account settings
recovery-key-create-back-button-title = Ayarlara dön

## PageRecoveryPhoneRemove
## Users reach this page from account settings when they want to remove a backup phone number.

recovery-phone-remove-header = Kurtarma telefon numarasını kaldır
# Variables:
#   $formattedFullPhoneNumber (String) - the user's full phone number
settings-recovery-phone-remove-info = Bu işlem <strong>{ $formattedFullPhoneNumber }</strong> numaralı kurtarma telefonunuzu kaldıracaktır.
settings-recovery-phone-remove-recommend = Yedek kimlik doğrulama kodlarını kaydetmekten daha kolay olduğu için bu yöntemi kullanmanızı öneriyoruz.
# "Saved backup authentication codes" refers to previously saved backup authentication codes
settings-recovery-phone-remove-recovery-methods = Telefon numaranızı silseniz bile kayıtlı yedek kimlik doğrulama kodlarınız olduğundan emin olun. <linkExternal>Kurtarma yöntemlerini karşılaştırın</linkExternal>
settings-recovery-phone-remove-button = Telefon numarasını kaldır
settings-recovery-phone-remove-cancel = Vazgeç
settings-recovery-phone-remove-success = Kurtarma telefonu kaldırıldı

## PageSetupRecoveryPhone

page-setup-recovery-phone-heading = Kurtarma telefonu ekle
page-change-recovery-phone = Kurtarma telefonunu değiştir
page-setup-recovery-phone-back-button-title = Ayarlara dön
# Back arrow to return to step 1 of recovery phone setup flow
page-setup-recovery-phone-step2-back-button-title = Telefon numarasını değiştir

## Add secondary email page

add-secondary-email-step-1 = Adım 1/2
add-secondary-email-error-2 = Bu e-posta oluşturulurken bir sorun oluştu
add-secondary-email-page-title =
    .title = İkinci e-posta
add-secondary-email-enter-address =
    .label = E-posta adresinizi yazın
add-secondary-email-cancel-button = İptal
add-secondary-email-save-button = Kaydet
# This message is shown when a user tries to add a secondary email that is a
# Firefox Relay email mask (generated email address that can be used in place of
# your real email address)
add-secondary-email-mask = İkinci e-posta olarak e-posta maskesi kullanılamaz

## Verify secondary email page

add-secondary-email-step-2 = Adım 2/2
verify-secondary-email-page-title =
    .title = İkinci e-posta
verify-secondary-email-verification-code-2 =
    .label = Onay kodunuzu girin
verify-secondary-email-cancel-button = İptal
verify-secondary-email-verify-button-2 = Onayla
# This string is an instruction in a form.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-please-enter-code-2 = Lütfen <strong>{ $email }</strong> adresine gönderilen onay kodunu 5 dakika içinde girin.
# This string is a confirmation message shown after verifying an email.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
verify-secondary-email-success-alert-2 = { $email } başarıyla eklendi
verify-secondary-email-resend-code-button = Onay kodunu yeniden gönder

##

# Link to delete account on main Settings page
delete-account-link = Hesabı sil
# Success message displayed in alert bar after the user has successfully confirmed their account is not inactive.
inactive-update-status-success-alert = Başarıyla giriş yapıldı. { -product-mozilla-account }nız ve verileriniz aktif kalacak.

## Product promotion

product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Kişisel bilgilerinizin nerede ele geçirildiğini öğrenin
# Links out to the Monitor site
product-promo-monitor-cta = Ücretsiz taramayı başlat
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Anonim gezinti ve korumayı keşfedin.
# Links out to the VPN site
product-promo-vpn-cta = { -product-mozilla-vpn-short }’i edinin

## Profile section

profile-heading = Profil
profile-picture =
    .header = Fotoğraf
profile-display-name =
    .header = Görünen ad
profile-primary-email =
    .header = Birinci e-posta

## Progress bar

# This is the aria-label text for the progress bar. The progress bar is meant to visually show the user how much progress they have made through the steps of a given flow.
# Variables:
#   $currentStep (number) - the step which the user is currently on
#   $numberOfSteps (number) - the total number of steps in a given flow
progress-bar-aria-label-v2 = Adım { $currentStep }/{ $numberOfSteps }.

## Security section of Setting

security-heading = Güvenlik
security-password =
    .header = Parola
# This is a string that shows when the user's password was created.
# Variables:
#   $date (String) - a localized date and time string
security-password-created-date = Oluşturma: { $date }
security-not-set = Ayarlanmamış
security-action-create = Oluştur
security-set-password = Eşitleme yapmak ve belirli hesap güvenlik özelliklerini kullanmak için parolanızı belirleyin.
# Link opens a list of recent account activity (e.g., login attempts, password changes, etc.)
security-recent-activity-link = Son hesap etkinliklerini görüntüle
signout-sync-header = Oturumun süresi doldu
signout-sync-session-expired = Bir şeyler yanlış gitti. Lütfen tarayıcı menüsünden çıkış yapıp yeniden deneyin.
# Browser tab title for the page telling the user their session expired and they need to sign out from the browser menu.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signout-sync-page-title = Oturumun süresi doldu

## SubRow component

tfa-row-backup-codes-title = Yedek kimlik doğrulama kodları
# Only shown for users that have 2FA enabled and verified, but all backup authentication codes have been consumed
# Users that have not enabled or verified 2FA will not see this
tfa-row-backup-codes-not-available = Hiç kod kalmamış
# $numCodesRemaining - the number of backup authentication codes that have not yet been used (generally between 1 to 5)
# A different message is shown when no codes are available
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kod kaldı
       *[other] { $numCodesAvailable } kod kaldı
    }
# Shown to users who have backup authentication codes - this will allow them to generate new codes to replace the previous ones
tfa-row-backup-codes-get-new-cta-v2 = Yeni kodlar oluştur
# Shown to users who have no backup authentication codes
# Button to add backup authentication codes when none are configured
tfa-row-backup-codes-add-cta = Ekle
# 'This' refers to 'backup authentication codes', used as a recovery method for two-step authentication
tfa-row-backup-codes-description-2 = Mobil cihazınızı veya kimlik doğrulama uygulamanızı kullanamıyorsanız bu en güvenli kurtarma yöntemidir.
# Recovery phone is a recovery method for two-step authentication
# A recovery code can be sent to the user's phone
tfa-row-backup-phone-title-v2 = Kurtarma telefonu
# Shown with an alert icon to indicate that no recovery phone is configured
tfa-row-backup-phone-not-available-v2 = Telefon numarası eklemediniz
# button to change the configured recovery phone
tfa-row-backup-phone-change-cta = Değiştir
# button to add/configure a recovery phone
tfa-row-backup-phone-add-cta = Ekle
# Button to remove a recovery phone from the user's account
tfa-row-backup-phone-delete-button = Kaldır
# Shown in tooltip on delete button or delete icon
tfa-row-backup-phone-delete-title-v2 = Kurtarma telefonunu kaldır
tfa-row-backup-phone-delete-restriction-v2 = Kurtarma telefonunuzu kaldırmak istiyorsanız hesabınızın kilitlenmesini önlemek için öncelikle yedek kimlik doğrulama kodlarını ekleyin veya iki aşamalı kimlik doğrulamayı devre dışı bırakın.
# "this" refers to recovery phone
tfa-row-backup-phone-description-v2 = Kimlik doğrulama uygulamanızı kullanamıyorsanız bu en kolay kurtarma yöntemidir.
# A SIM swap attack is a type of identity theft where an attacker tricks or bribes a mobile carrier
# into transferring a victim's phone number to their own SIM card, enabling access to accounts secured
# with SMS-based two-factor authentication.
tfa-row-backup-phone-sim-swap-risk-link = SIM swap saldırısı bilgi alın
# This is a string that shows when the user's passkey was created.
# Variables:
#   $createdDate (String) - a localized date string
passkey-sub-row-created-date = Oluşturma: { $createdDate }
# This is a string that shows when the user's passkey was last used.
# Variables:
#   $lastUsedDate (String) - a localized date string
passkey-sub-row-last-used-date = Son kullanım: { $lastUsedDate }
passkey-sub-row-delete-title = Geçiş anahtarını sil
# Screen reader label for the icon button that deletes a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-delete-label = { $nickname } geçiş anahtarını sil
# Button to remove a passkey from the user's account, shown on narrow screens
passkey-sub-row-remove-button = Kaldır
passkey-delete-modal-heading = Geçiş anahtarınız silinsin mi?
passkey-delete-modal-content-v3 = Bu geçiş anahtarı hesabınızdan silinecektir. Giriş yapmak için parola, başka bir geçiş anahtarı veya bağlı bir hesap kullanmanız gerekecektir.
passkey-delete-modal-cancel-button = Vazgeç
passkey-delete-modal-confirm-button = Geçiş anahtarını sil
passkey-delete-success = Geçiş anahtarı silindi
passkey-delete-error = Geçiş anahtarınız silinirken bir sorun oluştu. Birkaç dakika sonra yeniden deneyin.
passkey-sub-row-rename-title = Geçiş anahtarını yeniden adlandır
# Screen reader label for the icon button that renames a passkey.
# Variables:
#   $nickname (String) - the name the user gave the passkey
passkey-sub-row-rename-label = { $nickname } geçiş anahtarını yeniden adlandır
passkey-rename-modal-heading = Geçiş anahtarını yeniden adlandır
passkey-rename-modal-description = Bu geçiş anahtarına yeni bir ad verin.
passkey-rename-input-label = Geçiş anahtarı adı
passkey-rename-save-button = Kaydet
passkey-rename-cancel-button = Vazgeç
passkey-rename-error-empty = Bu geçiş anahtarına bir ad verin
passkey-rename-error-too-long = Ad 256 karakterden kısa olmalıdır.
passkey-rename-error-invalid = Yalnızca harfler, rakamlar, noktalama işaretleri ve simgeler kullanılabilir.
passkey-rename-error-duplicate = Bu adı kullanan bir geçiş anahtarı zaten mevcut
passkey-rename-success = Geçiş anahtarının adı değiştirildi
passkey-rename-error = Geçiş anahtarınız yeniden adlandırılırken bir sorun oluştu. Birkaç dakika sonra yeniden deneyin.

## Switch component

# Used as "title" attribute when the switch is "on" and interaction turns the switch to "off"
switch-turn-off = Kapat
# Used as "title" attribute when the switch is "off" and interaction turns the switch to "on"
switch-turn-on = Aç
# Used as "title" attribute when switch has been interacted with and form is submitting
switch-submitting = Gönderiliyor…
switch-is-on = açık
switch-is-off = kapalı

## Sub-section row Defaults

row-defaults-action-add = Ekle
row-defaults-action-change = Değiştir
row-defaults-action-disable = Devre dışı bırak
row-defaults-status = Yok

## UnitRowPasskey

passkey-row-header = Geçiş anahtarları
passkey-row-enabled = Etkin
passkey-row-not-set = Ayarlanmamış
passkey-row-action-create = Oluştur
# Screen reader label for the button that creates a passkey. Must start with the passkey-row-action-create text.
passkey-row-action-create-label = Geçiş anahtarı oluştur
passkey-row-description = Telefonunuzu veya desteklenen başka bir cihazı kullanarak hesabınıza daha kolay ve güvenli giriş yapın.
# External link to a support article about passkeys.
passkey-row-info-link-2 = Daha fazla bilgi alın
# Shown as a warning banner when the user has registered the maximum number of passkeys.
# Variables:
#   $count (Number) - the maximum number of passkeys allowed (defaults to 10 allowed)
passkey-row-max-limit-banner =
    { $count ->
        [one] { $count } geçiş anahtarı sınırına ulaştınız. Yeni bir geçiş anahtarı oluşturmak için mevcut anahtarlardan birini silin.
       *[other] { $count } geçiş anahtarı sınırına ulaştınız. Yeni bir geçiş anahtarı oluşturmak için mevcut anahtarlardan birini silin.
    }
# Tooltip shown on the disabled Create button when the passkey limit is reached
passkey-row-max-limit-disabled-reason = Maksimum geçiş anahtarı sayısına ulaştınız.

## Account recovery key sub-section on main Settings page

rk-header-1 = Hesap kurtarma anahtarı
rk-enabled = Etkin
rk-not-set = Ayarlanmamış
rk-action-create = Oluştur
# Button to delete the existing account recovery key and create a new one
rk-action-change-button = Değiştir
rk-action-remove = Kaldır
rk-key-removed-2 = Hesap kurtarma anahtarı silindi
rk-cannot-remove-key = Hesap kurtarma anahtarınız silinemedi.
rk-refresh-key-1 = Hesap kurtarma anahtarını yenile
rk-content-explain = Parolanızı unutursanız bilgilerinizi geri yüklemenizi sağlar.
rk-cannot-verify-session-4 = Oturumunuz onaylanırken bir sorun oluştu
rk-remove-modal-heading-1 = Hesap kurtarma anahtarı kaldırılsın mı?
rk-remove-modal-content-1 = Parolanızı sıfırlarsanız verilerinize tekrar erişmek için hesap kurtarma anahtarınızı kullanamayacaksınız. Bu işlemi geri alamazsınız.
rk-remove-error-2 = Hesap kurtarma anahtarınız kaldırılamadı
# Icon button to delete user's account recovery key. Text appears in tooltip on hover and as alt text for screen readers.
unit-row-recovery-key-delete-icon-button-title = Hesap kurtarma anahtarını sil

## Secondary email sub-section on main Settings page

se-heading = İkinci e-posta
    .header = İkinci e-posta
se-cannot-refresh-email = Üzgünüz, bu e-posta yenilenirken bir sorun oluştu.
se-cannot-resend-code-3 = Onay kodu yeniden gönderilirken bir sorun oluştu
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-set-primary-successful-2 = { $email } artık birinci e-postanız
se-set-primary-error-2 = Üzgünüz, birinci e-postanız değiştirilirken bir sorun oluştu
# This string is used in a notification message near the top of the page.
# Variables:
#   $email (String) - the user's email address, which does not need translation.
se-delete-email-successful-2 = { $email } başarıyla silindi
se-delete-email-error-2 = Üzgünüz, bu e-posta silinirken bir sorun oluştu
se-verify-session-3 = Bu işlemi gerçekleştirmek için mevcut oturumunuzu onaylamalısınız
se-verify-session-error-3 = Oturumunuz onaylanırken bir sorun oluştu
# Button to remove the secondary email
se-remove-email =
    .title = E-postayı kaldır
# Button to refresh secondary email status
se-refresh-email =
    .title = E-postayı yenile
se-unverified-2 = onaylanmamış
# Badge shown next to a secondary email that is not confirmed yet
se-unverified-3 = Onaylanmamış
se-resend-code-2 = Onay gerekiyor. Onay kodu gelen kutunuzda ve spam klasörünüzde görünmüyorsa <button>tekrar gönderebilirsiniz</button>.
# Button to make secondary email the primary
se-make-primary = Birinci yap
se-default-content = Birinci e-postanıza ulaşamasanız bile hesabınıza erişmenizi sağlar.
se-content-note-1 = Not: İkinci e-postanızı kullandığınızda bilgileriniz geri yüklenmeyecektir. Bilgilerinizi geri yüklemek için <a>hesap kurtarma anahtarına</a> ihtiyacınız olacak.
# Default value for the secondary email
se-secondary-email-none = Yok

## Two Step Auth sub-section on Settings main page

tfa-row-header = İki aşamalı doğrulama
tfa-row-enabled = Etkin
tfa-row-disabled-status = Devre dışı
tfa-row-action-add = Ekle
tfa-row-action-disable = Devre dışı bırak
tfa-row-action-change = Değiştir
tfa-row-button-refresh =
    .title = İki aşamalı doğrulamayı yenile
tfa-row-cannot-refresh =
    Üzgünüz, iki aşamalı doğrulama yenilenirken
    bir sorun oluştu.
tfa-row-enabled-description = Hesabınız iki aşamalı doğrulamayla korunuyor. { -product-mozilla-account }nıza giriş yaparken kimlik doğrulama uygulamanızdan alacağınız tek kullanımlık kodu girmeniz gerekecektir.
# "this" refers to two-step authentication
# Link goes to https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication
tfa-row-enabled-info-link = İki aşamalı kimlik doğrulama, hesabınızı nasıl korur?
tfa-row-disabled-description-v2 = Giriş yaparken ikinci adım olarak üçüncü taraf bir kimlik doğrulama uygulaması kullanarak hesabınızın güvenliğini sağlayın.
tfa-row-cannot-verify-session-4 = Oturumunuz onaylanırken bir sorun oluştu
tfa-row-disable-modal-heading = İki aşamalı doğrulama devre dışı bırakılsın mı?
tfa-row-disable-modal-confirm = Devre dışı bırak
tfa-row-disable-modal-explain-1 = Bu işlemi geri alamazsınız. İsterseniz <linkExternal>yedek kimlik doğrulama kodlarınızı değiştirebilirisiniz</linkExternal>.
# Shown in an alert bar after two-step authentication is disabled
tfa-row-disabled-2 = İki aşamalı kimlik doğrulama kapatıldı
tfa-row-cannot-disable-2 = İki aşamalı doğrulama devre dışı bırakılamadı
tfa-row-verify-session-info = İki aşamalı doğrulamayı ayarlamak için mevcut oturumunuzu onaylamalısınız

## TermsPrivacyAgreement
## These terms are used in signin and signup for Firefox account

# This message is followed by a bulleted list of <serviceName>: Terms of Service, Privacy Notice
terms-privacy-agreement-intro-3 = Devam ettiğinizde aşağıdakileri kabul etmiş olursunuz:
# This item is part of a bulleted list and follows terms-privacy-agreement-intro
# $serviceName (String) - The name of the service (e.g., "Mozilla Subscription Services")
# $serviceName is customizable via Strapi and will be localized separately
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Hizmet Koşulları</termsLink> ve <privacyLink>Gizlilik Bildirimi</privacyLink>
# links to Mozilla Accounts Terms of Service and Privacy Notice, part of a bulleted list
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>Hizmet Koşulları</mozillaAccountsTos> ve <mozillaAccountsPrivacy>Gizlilik Bildirimi</mozillaAccountsPrivacy>
# links to Mozilla Account's Terms of Service and Privacy Notice
terms-privacy-agreement-default-2 = Devam ederek <mozillaAccountsTos>Hizmet Koşulları</mozillaAccountsTos>’nı ve <mozillaAccountsPrivacy>Gizlilik Bildirimi</mozillaAccountsPrivacy>’ni kabul etmiş olursunuz.

## ThirdPartyAuth component
## This is a component that is used to display a list of third party providers (Apple, Google, etc.)

# This appears when a user has the option to authenticate via third party accounts in addition to their Firefox account.
# Firefox account login appears on top, and third party options appear on bottom.
# This string appears as a separation between the two, in the following order: "Enter your password" "Or"(this string) (continue-with-google-button) / (continue-with-apple-button). The two buttons show their label as visible text.
third-party-auth-options-or = veya
continue-with-google-button = { -brand-google } ile devam et
continue-with-apple-button = { -brand-apple } ile devam et

## Auth-server based errors that originate from backend service

auth-error-102 = Bilinmeyen hesap
auth-error-103 = Parola yanlış
auth-error-105-2 = Geçersiz onay kodu
auth-error-110 = Geçersiz jeton
# Error shown to users when they have attempted a request (e.g., requesting a password reset) too many times
# and their requests have been throttled, but the specific amount of time before they can retry is unknown.
auth-error-114-generic = Çok fazla deneme yaptınız. Lütfen daha sonra yeniden deneyin.
# This string is the amount of time required before a user can attempt another request.
# Variables:
#   $retryAfter (String) - Time required before retrying a request. The variable is localized by our
#                          formatting library (momentjs) as a "time from now" and automatically includes
#                          the prefix as required by the current locale (for example, "in 15 minutes", "dans 15 minutes").
auth-error-114 = Çok fazla deneme yaptınız. { $retryAfter } yeniden deneyin.
auth-error-125 = Bu istek güvenlik nedeniyle engellendi
auth-error-129-2 = Geçersiz bir telefon numarası yazdınız. Lütfen kontrol edip yeniden deneyin.
auth-error-138-2 = Onaylanmamış oturum
auth-error-139 = İkinci e-posta, hesap e-posta adresinizden farklı olmalıdır
# (Email) address has been added as a secondary email for another account and cannot be used to register a new account.
# The reservation may be temporary. If the reservation is not confirmed before the reservation expires (~10 min), the email will become available again.
auth-error-144 = Bu e-posta başka bir hesapta kayıtlı. Daha sonra yeniden deneyin veya başka bir e-posta adresi kullanın.
auth-error-155 = TOTP jetonu bulunamadı
# Error shown when the user submits an invalid backup authentication code
auth-error-156 = Yedek kimlik doğrulama kodu bulunamadı
auth-error-159 = Geçersiz hesap kurtarma anahtarı
auth-error-183-2 = Geçersiz veya süresi dolmuş onay kodu
auth-error-202 = Özellik etkin değil
auth-error-203 = Sistem şu an kullanılamıyor, daha sonra yeniden deneyin
auth-error-206 = Parola zaten belirlenmiş olduğu için parola oluşturulamıyor
auth-error-214 = Kurtarma telefon numarası zaten mevcut
auth-error-215 = Kurtarma telefon numarası mevcut değil
auth-error-216 = SMS sınırına ulaşıldı
auth-error-218 = Yedek kimlik doğrulama kodları eksik olduğu için kurtarma telefonu kaldırılamadı.
auth-error-219 = Bu telefon numarası çok fazla hesaba kayıtlı. Lütfen farklı bir numara deneyin.
auth-error-224 = Geçiş anahtarı bulunamadı
auth-error-225 = Geçiş anahtarı zaten kayıtlı
# "one" means one of the user's existing passkeys, which they can delete in account settings.
auth-error-226-2 = Geçiş anahtarı sınırına ulaşıldı. Yeni bir tane oluşturmak için geçiş anahtarlarınızdan birini silin.
auth-error-227 = Geçiş anahtarı doğrulaması başarısız oldu
auth-error-228 = Geçiş anahtarı kaydı başarısız
auth-error-233 = Geçiş anahtarı oluşturmak için cihazınızda veya güvenlik anahtarınızda ekran kilidi, PIN, parmak izi ya da yüz tanıma özelliğini ayarlayın. Ardından tekrar deneyin.
auth-error-238 = Geçiş anahtarı doğrulaması başarısız oldu
auth-error-239 = Üzgünüz, hesabınız silinemedi. Lütfen yeniden deneyin veya sorun devam ederse destek ekibiyle iletişime geçin.
auth-error-240 = Bu hesap devre dışı bırakıldı
auth-error-999 = Beklenmeyen hata
auth-error-1001 = Giriş denemesi iptal edildi
auth-error-1002 = Oturum zaman aşımına uğradı. Devam etmek için giriş yapın.
auth-error-1003 = Yerel depolama veya çerezler hâlâ devre dışı
auth-error-1008 = Yeni parolanız farklı olmalıdır
auth-error-1010 = Geçerli parola gerekli
auth-error-1011 = Geçerli bir e-posta gerekiyor
auth-error-1018 = Onay e-postanız geri döndü. E-posta adresinizi yanlış yazmış olabilir misiniz?
auth-error-1020 = E-postanızı yanlış mı yazdınız? firefox.com geçerli bir e-posta servisi değildir
auth-error-1031 = Kaydolmak için yaşınızı belirtmelisiniz
auth-error-1032 = Kaydolmak için geçerli bir yaş belirtmelisiniz
auth-error-1054 = İki aşamalı kimlik doğrulama kodu geçersiz
auth-error-1056 = Geçersiz yedek kimlik doğrulama kodu
auth-error-1062 = Geçersiz yönlendirme
# Shown when a user tries to sign up with an email address with a domain that doesn't receive emails
auth-error-1064 = E-postanızı yanlış mı yazdınız? { $domain } geçerli bir e-posta servisi değildir
auth-error-1066 = Hesap oluşturmak için e-posta maskeleri kullanılamaz.
auth-error-1067 = Adresinizi yanlış mı yazdınız?
# Displayed when we want to reference a user's previously set up recovery phone
# number, but they are not completely signed in yet. We'll only show the last 4 digits.
# Variables:
#  $lastFourPhoneNumber (Number) - The last 4 digits of the user's recovery phone number
recovery-phone-number-ending-digits = { $lastFourPhoneNumber } ile biten numara
oauth-error-1000 = Bir şeyler yanlış gitti. Lütfen bu sekmeyi kapatıp yeniden deneyin.

## Passkey error messages
## Surfaced when a WebAuthn ceremony (registration or sign-in) fails.

# Shown as a warning when the user cancels passkey setup, from the page or the browser prompt.
passkey-registration-canceled-v3 = Geçiş anahtarı kurulumu iptal edildi. Tekrar deneyin.
# Shown as a warning when the browser prompt was dismissed, verification failed, or no authenticator was available.
# Also shown as an error when the authenticator stopped responding partway through setup.
passkey-registration-error-try-again = Geçiş anahtarı kurulumu tamamlanamadı. Tekrar deneyin.
# Shown as a warning when the account already has passkeys and the browser prompt fails. Some browsers
# report a duplicate passkey and a cancelled prompt the same way, so either may be the cause.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-not-allowed-existing-v2 = Geçiş anahtarı kurulumu tamamlanamadı. Bu geçiş anahtarı zaten kayıtlı olabilir.
# Shown as a warning when the browser prompt was left open until it expired.
passkey-registration-error-timeout-v2 = Geçiş anahtarı kurulumu zaman aşımına uğradı. Tekrar deneyin.
# Shown before setup starts, when the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-registration-error-not-supported-v3 = Tarayıcınız ya da cihazınız geçiş anahtarlarını desteklemiyor olabilir.
# Link label appended after passkey-registration-error-not-supported-v3, opens a SUMO support article.
passkey-registration-error-not-supported-link = Daha fazla bilgi al
# Shown when passkey setup fails and retrying is unlikely to help.
passkey-registration-error-could-not-complete-v2 = Geçiş anahtarı kurulumu tamamlanamadı.
# Link label appended after a passkey setup error message, opens a SUMO support article.
passkey-registration-error-could-not-complete-link = Daha fazla bilgi alın
# Shown when this device already holds a passkey for this account.
# "Registered" means already saved to this Mozilla account. "This passkey" is the passkey that the
# device or password manager already holds for the account.
passkey-registration-error-invalid-state-v2 = Geçiş anahtarı kurulumu tamamlanamadı. Bu geçiş anahtarı zaten kayıtlı.
# Shown when the chosen authenticator (for example, a security key or password manager) can’t meet the passkey requirements.
# "Authenticator" means whatever stores the passkey (a device, security key, or password manager),
# not an authenticator app that generates two-step authentication codes.
passkey-registration-error-constraint-v2 = Geçiş anahtarı kurulumu tamamlanamadı. Farklı bir kimlik doğrulayıcı ile tekrar deneyin.
# Heading of the banner shown when passkey sign-in fails or is cancelled.
passkey-authentication-trouble-heading = Geçiş anahtarıyla giriş yapılamadı
# Shown when a passkey sign-in doesn't complete. "Try again" means retry signing in with the
# passkey; "another sign-in option" means one of the other sign-in methods offered alongside it.
passkey-authentication-trouble-description = Yeniden deneyin veya farklı bir giriş yöntemi kullanın.
# Label for the support link in passkey sign-in warning and error messages; opens a SUMO article
# about using passkeys.
passkey-authentication-trouble-link = Geçiş anahtarları nasıl kullanılır?
# Shown in a warning (not error) banner when the passkey sign-in ceremony times out.
passkey-authentication-error-timeout-v2 = Geçiş anahtarıyla giriş zaman aşımına uğradı. Yeniden deneyin.
# Shown when the user tries to sign in with a passkey and the browser reports no passkey support.
# "may" expresses uncertainty, not permission.
passkey-authentication-error-not-supported-v3 = Tarayıcınız ya da cihazınız geçiş anahtarlarını desteklemiyor olabilir.
# Shown when the passkey the user picked no longer exists on their account
# (for example, they deleted it in account settings but it is still on their device).
# "method" means another sign-in option on the page, such as a password.
passkey-authentication-error-not-found-v2 = Geçiş anahtarı tanınamadı. Başka bir yöntemle giriş yapmayı deneyin.

## Connect Another Device page

# A user will only see this header if they are signed in. The header will be preceded by a green checkmark (rtl/ltr sensitive)
connect-another-device-signed-in-header = { -brand-firefox }’a giriş yaptınız
# A "success" message visible to users who verified via email
connect-another-device-email-confirmed-banner = E-posta onaylandı
# A "success" message visible to users who verified via sign-in
connect-another-device-signin-confirmed-banner = Giriş onaylandı
# A message prompts the user to sign in to this instance of the Firefox browser so as to complete device sync. This is followed by a link labeled "Sign in"
connect-another-device-signin-to-complete-message = Kurulumu tamamlamak için bu { -brand-firefox }’a giriş yapın
# A link for the user to sign in to the current Firefox browser, preceded by a message prompting the user to sign in so as to complete the device sync setup
connect-another-device-signin-link = Giriş yap
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-still-adding-devices-message = Hâlâ cihaz mı ekliyorsunuz? Kurulumu tamamlamak için başka bir cihazdan { -brand-firefox }’a giriş yapın
# A message prompting the user to sign in via a different device than the current one so as to complete the device-syncing process
connect-another-device-signin-another-device-to-complete-message = Kurulumu tamamlamak için başka bir cihazdan { -brand-firefox }’a giriş yapın
# This message is a value-proposition prompting the user to sync another device so as to get tabs, bookmarks, and passwords shared between devices
connect-another-device-get-data-on-another-device-message = Sekmelerinizi, yer imlerinizi ve parolalarınızı başka cihazlarda da kullanmak ister misiniz?
# This link leads the user back to the `/pair` page so as to connect another device
connect-another-device-cad-link = Başka bir cihaz bağla
# This link cancels the process of connecting another device, and takes the user back to Account Settings
connect-another-device-not-now-link = Şimdi değil
# This is a message for Firefox Android users, prompting them to complete the process of connecting another device by signing into Firefox for Android
connect-another-device-android-complete-setup-message = Kurulumu tamamlamak için Android için { -brand-firefox }’a giriş yapın
# This is a message for Firefox iOS users, prompting them to complete the process of connecting another device by signing into Firefox for iOS
connect-another-device-ios-complete-setup-message = Kurulumu tamamlamak için iOS için { -brand-firefox }’a giriş yapın
# Browser tab title for the page that invites the user to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
connect-another-device-page-title = Başka bir cihaz bağla

## Cookies disabled page
## Users will see this page if they have local storage or cookies disabled.

cookies-disabled-header = Yerel depolama ve çerezler gereklidir
cookies-disabled-enable-prompt-2 = { -product-mozilla-account }nıza erişmek için lütfen tarayıcınızda çerezleri ve yerel depolamayı etkinleştirin. Bu sayede oturumlar arasında sizi hatırlama gibi işlevleri kullanabileceğiz.
# A button users may click to check if cookies and local storage are enabled and be directed to the previous page if so.
cookies-disabled-button-try-again = Tekrar dene
# An external link going to: https://support.mozilla.org/kb/cookies-information-websites-store-on-your-computer
cookies-disabled-learn-more = Daha fazla bilgi al
# Browser tab title for the page shown when cookies or local storage are disabled in the browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
cookies-disabled-page-title = Çerezler ve yerel depolama gereklidir

## Index / home page

# Browser tab title for the page where the user enters their email to sign in or create an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
index-page-title = Giriş yapın veya hesap açın
index-header = E-posta adresinizi yazın
index-sync-header = { -product-mozilla-account }nıza devam edin
index-sync-subheader = { -brand-firefox }’u kullandığınız her yerde parolalarınızı, sekmelerinizi ve yer imlerinizi eşitleyin.
index-relay-header = E-posta maskesi oluştur
index-relay-subheader = Lütfen maskeli e-posta adresinize gelen e-postaların iletileceği e-posta adresini girin.
# $serviceName - the service (e.g., Pontoon) that the user is signing into with a Mozilla account
index-subheader-with-servicename = { $serviceName } hizmetine devam et
index-subheader-default = Hesap ayarlarına devam et
index-cta = Kaydol veya giriş yap
index-account-info = { -product-mozilla-account }, gizliliğinizi koruyan diğer { -brand-mozilla } ürünlerine de erişmenizi sağlar.
index-email-input =
    .label = E-posta adresinizi yazın
# When users delete their Mozilla account inside account Settings, they are redirected to this page with a success message
index-account-delete-success = Hesap başarıyla silindi
# When users delete their synced data inside account Settings and sign out of this device, they are redirected to this page with a success message
index-delete-sync-data-success = Eşitlenmiş verileriniz { -brand-mozilla } sunucularından silindi.
# Like index-delete-sync-data-success, shown when the user kept at least one other syncing device signed in
index-delete-sync-data-success-still-signed-in = Eşitlenmiş verileriniz { -brand-mozilla } sunucularından silindi. Veriler, giriş yapmış olduğunuz cihazlarda yeniden eşitlenecek.
# Displayed when users try to sign up for an account and their confirmation code email bounces
index-email-bounced = Onay e-postanız geri döndü. E-posta adresinizi yanlış yazmış olabilir misiniz?

## Page offering to store a passkey so that later Firefox Sync sign-ins skip the password.

# Browser tab title.
inline-passwordless-sync-setup-page-title = Bir dahaki sefere parolayı atlamak ister misiniz?
# Success banner after signing in.
inline-passwordless-sync-setup-success-banner-v2 = Giriş yaptınız ve eşitleme açık
inline-passwordless-sync-setup-heading = Bir dahaki sefere parolayı atlamak ister misiniz?
inline-passwordless-sync-setup-description = Daha hızlı giriş yapmak için bu geçiş anahtarını kullanın.
inline-passwordless-sync-setup-enable-button = Geçiş anahtarını etkinleştir
# Button label while the passkey is stored.
inline-passwordless-sync-setup-enabling = Etkinleştiriliyor…
inline-passwordless-sync-setup-not-now-button = Şimdi değil
# Success message shown in the Settings alert bar after the passkey was stored with the ability to sign-in and also sync data without a password.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-success-alert-v2 = Bu geçiş anahtarı, eşitleme özellikli giriş için etkinleştirildi
# Error banner shown on the page when the passkey confirmation prompt was dismissed or timed out. The button below it tries again.
inline-passwordless-sync-setup-error-cancelled = Geçiş anahtarı doğrulaması tamamlanmadı
inline-passwordless-sync-setup-error-cancelled-description = Daha sonra parola girmemek için geçiş anahtarınızı onaylayın.
# Error shown in the Settings alert bar when storing the passkey failed for password-free sign-in for sync. The user will be able to sign-in with the passkey but still need to enter their password to sync.
# "sync sign-in" refers to a sign-in with the additional ability to sync data without entering a password.
inline-passwordless-sync-setup-error-generic-v2 = Bu geçiş anahtarını eşitleme özellikli giriş için etkinleştiremedik. Bir sonraki oturum açışınızda şifrenizi girmeniz gerekecek.

## InlineRecoveryKeySetup page component

inline-recovery-key-setup-create-error = Hesap kurtarma anahtarınızı oluşturamadık. Lütfen daha sonra yeniden deneyin.
inline-recovery-key-setup-recovery-created = Hesap kurtarma anahtarı oluşturuldu
inline-recovery-key-setup-download-header = Hesabınızın güvenliğini sağlayın
inline-recovery-key-setup-download-subheader = Hemen indirip saklayın
inline-recovery-key-setup-download-info = Bu anahtarı unutmayacağınız bir yerde saklayın. Daha sonra bu sayfaya geri dönemeyeceksiniz.
inline-recovery-key-setup-hint-header = Güvenlik önerisi
# Browser tab title for the page where the user creates an account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-create-page-title = Hesap kurtarma anahtarı oluştur
# Browser tab title for the page where the user downloads their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-download-page-title = Hesap kurtarma anahtarını indir
# Browser tab title for the page where the user adds a hint for their account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-key-setup-hint-page-title = Kurtarma anahtarı ipucu ekle
# Browser tab title for the page where the user chooses a recovery method during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-choice-page-title = Kurtarma yöntemi seç
# Browser tab title for the page where the user saves their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-download-codes-page-title = Yedek kodlarınızı kaydedin
# Browser tab title for the page where the user confirms one of their backup authentication codes.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-confirm-code-page-title = Yedek kodu onaylayın
# Browser tab title for the page where the user enters a phone number to use as a recovery phone.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-number-page-title = Kurtarma telefonu ekle
# Browser tab title for the page where the user enters the code sent to their recovery phone to confirm it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-phone-code-page-title = Kurtarma telefonunu doğrula
# Browser tab title for the page confirming that two-step authentication is now on for the account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-recovery-setup-complete-page-title = İki aşamalı doğrulama açık

## InlineTotpSetup page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).

inline-totp-setup-cancel-setup-button = Kurulumu iptal et
inline-totp-setup-continue-button = Devam et
# <authenticationAppsLink> links to a list of security apps
inline-totp-setup-add-security-link = <authenticationAppsLink>Bu kimlik doğrulama uygulamalarından</authenticationAppsLink> biriyle kimlik doğrulama kodları oluşturarak hesabınızın güvenliğini artırın.
#  The <enable2StepDefaultSpan> elements are just visual separation here
inline-totp-setup-enable-two-step-authentication-default-header-2 = <span>Hesap ayarlarına devam etmek için</span> iki aşamalı kimlik doğrulamayı etkinleştirin
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enable2StepCustomServiceSpan> elements are just visual separation
inline-totp-setup-enable-two-step-authentication-custom-header-2 = <span>{ $serviceName } hizmetine devam etmek için</span> iki aşamalı kimlik doğrulamayı etkinleştirin
inline-totp-setup-ready-button = Hazır
# The authentication code a user is scanning is a QR code.
# { $serviceName } is the name of the service which the user wants to authenticate to. The <scanAuthCodeHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-custom-service-header-2 = <span>{ $serviceName } hizmetine devam etmek için</span> kimlik doğrulama kodunu tarayın
# { $serviceName } is the name of the service which the user wants to authenticate to. The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-custom-service-header-2 = <span>{ $serviceName } hizmetine devam etmek için</span> kodu girin
# The authentication code a user is scanning is a QR code.
# The <scanAuthHeaderSpan> elements are just visual separation
inline-totp-setup-show-qr-default-service-header-2 = <span>Hesap ayarlarına devam etmek için</span> kimlik doğrulama kodunu okutun
# The <enterCodeManuallyHeaderSpan> elements are just visual separation
inline-totp-setup-no-qr-default-service-header-2 = <span>Hesap ayarlarına devam etmek için</span> kodu girin
# The <toggleToQRButton> allows the user to use a QR code instead of manually entering a secret key
inline-totp-setup-enter-key-or-use-qr-instructions = Bu anahtarı kimlik doğrulama uygulamanıza yazın. <toggleToQRButton>Bunun yerine QR kodunu da okutabilirsiniz.</toggleToQRButton>
# The <toggleToManualModeButton> allows the user to manually enter a secret key instead of scanning a QR code
inline-totp-setup-use-qr-or-enter-key-instructions = Kimlik doğrulama uygulamanıza QR kodunu okutun ve karşısına gelen kimlik doğrulama kodunu buraya girin. <toggleToManualModeButton>Kodu okutamıyor musunuz?</toggleToManualModeButton>
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-on-completion-description = İşlem tamamlandığında kimlik doğrulama kodları oluşturulmaya başlanacaktır.
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-security-code-placeholder = Kimlik doğrulama kodu
# The "authentication code" here refers to the code provided by an authentication app.
inline-totp-setup-code-required-error = Kimlik doğrulama kodu gerekli
tfa-qr-code-alt = Desteklenen uygulamalarda iki aşamalı doğrulamayı kurmak için { $code } kodunu kullanın.
inline-totp-setup-page-title = İki aşamalı doğrulama
# Browser tab title for the first page of two-step authentication setup, which introduces the feature.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-intro-page-title = İki aşamalı kimlik doğrulamayı kurun
# Browser tab title for the page where the user connects an authenticator app to their account during two-step authentication setup.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
inline-totp-setup-enrol-page-title = Kimlik doğrulama uygulamanızı bağlayın

## PageNotFound page
## Shown when the requested page does not exist

page-not-found-heading = Sayfa bulunamadı
page-not-found-description = İstediğiniz sayfa bulunamadı. Kırık olabilecek bağlantıları düzeltmeleri için durumu site yöneticilerimize bildirdik.
page-not-found-home-button = Ana sayfa
# Browser tab title for the page shown when the requested page does not exist.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
page-not-found-page-title = Sayfa bulunamadı

## AuthAllow page - Part of the device pairing flow

pair-auth-allow-heading-text = Az önce { -brand-firefox }’a giriş yaptınız mı?
# Submit button to confirm that the user initiated the device pairing
# and that they approve of the new device being added to their account
pair-auth-allow-confirm-button = Evet, cihazı onayla
# "If this wasn't you" means "If it wasn't you that just signed in to Firefox"
# The text with the <link> tags links to a `reset password` page
pair-auth-allow-refuse-device-link = Giriş yapan siz değilseniz <a>parolanızı değiştirin</a>
# Browser tab title for the page where the user approves a { -brand-firefox } sign-in on a new device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-allow-page-title = { -brand-firefox } girişini onaylayın

## PairAuthComplete page - part of the device pairing flow

# Heading to confirm the successful pairing of a new device with the user's account
# Device here is non specific (could be a laptop, tablet, phone, etc.)
pair-auth-complete-heading = Cihaz bağlandı
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-now-syncing-device-text = Artık { $deviceOS } üzerindeki { $deviceFamily } ile eşitleme yapıyorsunuz
pair-auth-complete-sync-benefits-text = Artık açık sekmelerinize, parolalarınıza ve yer imlerinize tüm cihazlarınızdan erişebilirsiniz.
pair-auth-complete-see-tabs-button = Eşitlenmiş cihazlardan sekmeleri gör
pair-auth-complete-manage-devices-link = Cihazları yönet

## Alternate "Send Tab" variant — shown when the pair was initiated from a Send Tab entrypoint (toolbar icon, app menu, etc.)

# Heading
pair-auth-complete-send-tab-heading = Sekme göndermeye hazırsınız
# Variable { $deviceFamily } is generally a browser name, for example "Firefox"
# Variable { $deviceOS } is an operating system short name, for example "iOS", "Android"
pair-auth-complete-send-tab-device-connected = { $deviceOS } - { $deviceFamily } bağlandı.
pair-auth-complete-send-tab-benefits = Açık sekmeleri, parolaları ve yer imlerini cihazlarınız arasında anında gönderebilirsiniz.
# Browser tab title for the page shown when a device has been connected after pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-page-title = Cihaz bağlandı
# Browser tab title for the page shown when a device has been connected after pairing started from a send tab button.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-auth-complete-send-tab-page-title = Sekme göndermeye hazır

## AuthTotp page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during device pairing.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to account settings" can stand alone as "Continue to account settings"
auth-totp-heading-w-default-service = <span>Hesap ayarlarına devam etmek için</span> kimlik doğrulama kodunu yazın
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "to continue to { $serviceName }" can stand alone as "Continue to { $serviceName }"
# { $serviceName } represents a product name (e.g., Mozilla VPN) that will be passed in as a variable
auth-totp-heading-w-custom-service = <span>{ $serviceName } hizmetine devam etmek için</span> kimlik doğrulama kodunu yazın
auth-totp-instruction = Kimlik doğrulama uygulamanızı açın ve uygulamanın verdiği kimlik doğrulama kodunu yazın.
auth-totp-input-label = 6 basamaklı kodu yazın
# Form button to confirm if the authentication code entered by the user is valid
auth-totp-confirm-button = Onayla
# Error displayed in a tooltip when the form is submitted without a code
auth-totp-code-required-error = Kimlik doğrulama kodu gerekli
# Browser tab title for the page where the user enters a two-step authentication code to continue pairing a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
auth-totp-page-title = İki aşamalı doğrulama ile eşleştir

## WaitForSupp page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-supp-heading-text = Şimdi <span>diğer cihazınızdan</span> onay vermeniz gerekiyor
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-supp-page-title = Diğer cihazınızdan onaylayın

## PairFailure - a view which displays on failure of the device pairing process

# v2: Updated wording to align with the legacy Backbone pair/failure copy.
pair-failure-header-v2 = Cihaz eşleştirme başarısız oldu
pair-failure-message-v2 = Kurulum tamamlanamadı. Lütfen e-postanızla giriş yapın.
pair-failure-try-again-link = Yeniden dene
# Browser tab title for the page shown when device pairing fails.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-failure-page-title = Cihaz eşleştirme başarısız oldu

## Pair index page

pair-sync-header = { -brand-firefox }’u telefonunuz veya tabletinizle eşitleyin
pair-cad-header-v2 = Başka bir cihaz bağla
pair-already-have-firefox-paragraph = Telefonunuzda veya tabletinizde zaten { -brand-firefox } var mı?
# Clicking this button initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-sync-your-device-button = Cihazınızı eşitleyin
# This is a heading element immediately preceded by "Sync your device" and followed by a link and QR code to download Firefox
pair-or-download-subheader = veya indirin
# Directs user to scan a QR code to download Firefox. <linkExternal> is an anchor tag that directs the user to where they can download the { -brand-firefox } app
pair-scan-to-download-message = Mobil cihazlar için { -brand-firefox }’u indirmek için kodu tarayın veya kendinize bir <linkExternal>indirme bağlantısı</linkExternal> gönderin.
# This allows the user to exit the sync/pair flow, and redirects them back to Settings
pair-not-now-button = Şimdi değil
pair-take-your-data-message = Sekmelerinizi, yer imlerinizi ve parolalarınızı { -brand-firefox }’u kullandığınız her yere götürün.
# This initiates the pairing process, usually by directing the user to the `about:preferences` page in Firefox
pair-get-started-button = Başlayın
# This is the aria label on the QR code image
pair-qr-code-aria-label = QR Kodu

## Choice screen — "Do you have Firefox for mobile?"

# Subheader shown on the choice screen
pair-choice-subheader = { -brand-firefox } deneyiminizi eşitleyin
# Description shown on the choice screen
pair-choice-description = Kayıtlı parolalarınızı, sekmelerinizi, gezinti geçmişinizi ve daha fazlasını tüm cihazlarınızda görüntüleyin.
# Heading shown on the choice screen when the user arrived via a Send Tab entrypoint
pair-choice-header-send-tab = Sekmeleri göndermek istediğiniz cihazda { -brand-firefox }’u indirin veya açın
# Legend for the radio button fieldset
pair-choice-legend = Devam etmek için bir seçenek seçin:
# Radio option: user already has Firefox for mobile — title
pair-choice-has-mobile-title = Mobil cihazımda { -brand-firefox } zaten yüklü
# Radio option: user already has Firefox for mobile — description
pair-choice-has-mobile-description = Mobil cihazınızda { -brand-firefox } zaten yüklüyse eşitlemeyi hemen başlatabilirsiniz.
# Radio option: user does not have Firefox for mobile — title
pair-choice-needs-mobile-title = Mobil cihazımda { -brand-firefox } yüklü değil
# Radio option: user does not have Firefox for mobile — description
pair-choice-needs-mobile-description = Mobil cihazınıza { -brand-firefox }’u indirip eşitlemeyi başlatın.
# Continue button on choice screen (disabled until a radio option is selected)
pair-choice-continue-button = Devam et
# Success banner shown after signing in
pair-signed-in-successfully = Başarıyla giriş yapıldı!
# Success banner shown after signing up and verifying email via a Send Tab flow
pair-account-created-now-syncing = Hesap oluşturuldu. Artık eşitleme yapıyorsunuz.
# Success banner shown after creating a password for a passwordless account via a Send Tab flow
pair-password-created-now-syncing = Parola oluşturuldu. Artık eşitleme yapıyorsunuz.

## Download screen — shown after selecting "I don’t have Firefox for mobile"

# Subheader for the download screen
pair-download-subheader = Mobil cihazlar için { -brand-firefox }’u indirin
# Description for the download screen
pair-download-description = { -brand-firefox }’u telefonunuz veya tabletinizle eşitlemek için öncelikle mobil { -brand-firefox }’u indirmelisiniz. İndirmesi çok kolay:
# Step 1: scan QR code. $stepNumber is the step number (1)
pair-download-step-scan-qr = <b>{ $stepNumber }. adım</b>: Bu QR kodunu mobil cihazınızın kamerasına okutarak { -brand-firefox }’u indirin:
# Step 2: continue to sync. $stepNumber is the step number (2)
pair-download-step-continue-sync = <b>{ $stepNumber }. adım</b>: { -brand-firefox }’u mobil cihazınızla eşitlemek için “Eşitlemeye devam et”i seçin.
# Button on the download screen that opens about:preferences for pairing
pair-continue-to-sync-button = Eşitlemeye devam et
# Browser tab title for the page where the user chooses how to connect another device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-page-title = Başka bir cihaz bağla
# Browser tab title for the page where the user chooses how to set up another device to send tabs to.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-choice-send-tab-page-title = Sekmeleri başka bir cihaza gönder
# Browser tab title for the page that explains how to download { -brand-firefox } on a mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-download-page-title = Mobil cihazlar için { -brand-firefox }’u indirin

## PairSuccess - a view which displays  on successful completion of the device pairing process

pair-success-header-2 = Cihaz bağlandı
pair-success-message-2 = Eşleştirme başarılı.
pair-success-tab-close-message = Bu sekme { -brand-firefox } tarafından otomatik olarak kapatılacaktır.
# Browser tab title for the page shown when a device has been paired successfully.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-success-page-title = Cihaz bağlandı

## SuppAllow page - Part of the device pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be confirmed from both devices to succeed

# Strings within the <span> elements appear as a subheading.
# Variable $email is the user's email address
pair-supp-allow-heading-text = <span>{ $email }</span> için eşleştirmeyi onaylayın
pair-supp-allow-confirm-button = Eşleştirmeyi onayla
pair-supp-allow-cancel-link = Vazgeç
# Browser tab title for the page where the user confirms pairing a device with their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-supp-allow-page-title = Eşleştirmeyi onayla

## WaitForAuth page - Part of the devide pairing flow
## Users see this page when they have started to pair a second (or more) device to their account
## The pairing must be approved from both devices to succeed

# The "other device" is non-specific and could be a desktop computer, laptop, tablet, mobile phone, etc.
# Strings within the <span> elements appear as a subheading.
pair-wait-for-auth-heading-text = Şimdi <span>diğer cihazınızdan</span> onay vermeniz gerekiyor
# Browser tab title for the page that asks the user to approve device pairing on their other device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-wait-for-auth-page-title = Diğer cihazınızdan onaylayın

## PairUnsupported - a view which is shown when the user tries to scan the pairing QR code any way other than through a Firefox app

pair-unsupported-header = Uygulama kullanarak eşleştir
pair-unsupported-message = Sistem kamerasını mı kullandınız? Bir { -brand-firefox } uygulaması içinden eşleştirme yapmalısınız.
# Shown as heading when a desktop user visits from a non-Firefox browser
pair-unsupported-oops-header = Görünüşe göre { -brand-firefox } kullanmıyorsunuz.
# Shown below the heading on desktop non-Firefox, prompting the user to switch browsers
pair-unsupported-switch-to-firefox = { -brand-firefox }’a geçin ve başka bir cihaz bağlamak için bu sayfayı açın.
# Shown inline on mobile non-Firefox browsers before the download link
pair-unsupported-oops-mobile = Görünüşe göre { -brand-firefox } kullanmıyorsunuz.
# v2: Heading for the mobile instructional message, shown on all mobile devices
# (Firefox and non-Firefox) when the URL is NOT a system camera pair URL.
pair-unsupported-connecting-mobile-header-v2 = Mobil cihazınızı { -product-mozilla-account }nıza bağlama
# v2: Instructions shown below the mobile heading. `<b>` wraps the firefox.com/pair
# URL so the domain does not wrap to a new line on narrow screens.
pair-unsupported-connecting-mobile-instructions-v2 = Bilgisayarınızda { -brand-firefox }’u açın, <b>firefox.com/pair</b> adresine gidin ve mobil cihazınızı bağlamak için ekrandaki yönergeleri izleyin.
# v2: "Learn more" link below the mobile instructions; links to a Mozilla support article.
pair-unsupported-learn-more-link-v2 = Daha fazla bilgi al
# v2: Fallback shown to a desktop Firefox user who somehow reaches /pair/unsupported.
# Matches the legacy Backbone "Oops! Something went wrong." message.
pair-unsupported-desktop-firefox-fallback-header-v2 = Ne yazık ki bir hata oluştu.
pair-unsupported-desktop-firefox-fallback-message-v2 = Lütfen bu sekmeyi kapatıp yeniden deneyin.
# Browser tab title for the page shown to a desktop user who is not using { -brand-firefox } and must switch browsers to pair a device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } gerekli
# Browser tab title for the page shown when a mobile user scans the pairing code with the system camera and must pair from within a { -brand-firefox } app instead.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-system-camera-page-title = Uygulama kullanarak eşleştir
# Browser tab title for the page that explains how to connect a mobile device by starting from { -brand-firefox } on a computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-mobile-page-title = Mobil cihazınızı bağlayın
# Browser tab title for the page shown to a desktop { -brand-firefox } user when something went wrong and device pairing cannot continue.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair-unsupported-desktop-firefox-fallback-page-title = Bir şeyler ters gitti

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer, which is already signed in, after their
## mobile device scans the pairing QR code. It asks them to approve the
## sign-in, and shows the requesting device's details so they can verify it.

# Asks the user to confirm the sign-in that another one of their devices just started
pair2-authority-approve-sign-in-heading = Giriş onaylansın mı?
# Submit button confirming that the user started the pairing and approves the
# other device being added to their account
pair2-authority-approve-sign-in-confirm-button = Evet, girişi onayla
# "Not you?" asks whether someone other than the user started this sign-in.
# The text inside <changePassword> links to the page for changing the password.
pair2-authority-approve-sign-in-change-password = Siz değil misiniz? <changePassword>Parolanızı değiştirin</changePassword>
# Browser tab title for the page where the user approves a sign-in requested from their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-approve-sign-in-page-title = Girişi onayla

## ContinueOnMobile page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer after scanning the pairing QR code with
## their phone. It confirms the flow has moved to the mobile device and waits
## for the remaining steps to be completed there.

pair2-authority-continue-on-mobile-heading = Mobil cihazınızdan devam edin
pair2-authority-continue-on-mobile-description = Telefonunuzda veya tabletinizde gösterilen adımları izleyin.
# Dismisses the pairing attempt
pair2-authority-continue-on-mobile-cancel-button = Vazgeç
# Browser tab title for the page telling the user to continue connecting their device on their mobile device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-continue-on-mobile-page-title = Mobil cihazınızdan devam edin

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when Firefox is needed to continue pairing.
## It points them at firefox.com/pair and offers a download link for Firefox.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-download-firefox-heading = Eşitlemek için { -brand-firefox } tarayıcısını açın
# "firefox.com/pair" is a URL and should not be translated
pair2-authority-download-firefox-instruction-v2 = Cihazlar arasında eşitlemeyi kurmak için bu cihazda { -brand-firefox }’u açıp <b>firefox.com/pair</b> adresine gidin.
# Links out to the Firefox download page
pair2-authority-download-firefox-cta = { -brand-firefox }’u indir
# Browser tab title for the page telling the user to open { -brand-firefox } on this device to start syncing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-download-firefox-page-title = Eşitlemek için { -brand-firefox } tarayıcısını açın

## ScanQR page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer. It shows a QR code that they scan with
## their phone or tablet to connect the two devices and start syncing.

pair2-authority-scan-qr-heading = Mobil cihazınızı bağlamak için okutun
# "sync" is a verb here, referring to syncing data between the user's devices
pair2-authority-scan-qr-instruction = { -brand-firefox } yer imlerinizi, sekmelerinizi ve daha fazlasını eşitlemek için telefonunuz veya tabletinizle QR kodunu okutun.
# Accessible label describing the QR code image shown on this page
pair2-authority-scan-qr-code-aria-label = Mobil cihazınızı bağlamak için QR kodu
# Link to a support article on connecting a mobile device without scanning the QR code
pair2-authority-scan-qr-other-ways-link = Giriş yapmanın diğer yolları
# Button shown below the QR code card. Leaves the pairing flow and takes the user to their account settings.
pair2-authority-scan-qr-skip-button = Şimdilik geç
# Browser tab title for the page showing a QR code the user scans with their mobile device to connect it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-scan-qr-page-title = Mobil cihazınızı bağlamak için okutun

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer once the mobile device has been paired.
## It confirms that sync is on and links to sync settings.

pair2-authority-sync-success-heading-v2 = Cihazınız bağlandı
# "Syncing" here means copying data between the user's devices
pair2-authority-sync-success-description-v2 = Eşitleme sürüyor. Eşitlenen verilerinizin görünmesi biraz zaman alabilir. Bu sırada gezinmeye devam edebilirsiniz.
# Opens the browser settings that control what is synced
pair2-authority-sync-success-sync-settings-button-v2 = Eşitleme ayarlarını yönet
# Browser tab title for the page shown when a mobile device has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-sync-success-page-title = Cihaz bağlandı

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their computer when pairing stopped without succeeding,
## either because it timed out or because it was canceled. Both cases offer to
## start pairing over again.

# Shown when the pairing attempt expired before it was approved
pair2-authority-timeout-and-cancel-timeout-heading = Hâlâ cihaz bağlamak istiyor musunuz?
pair2-authority-timeout-and-cancel-timeout-description = Zaman aşımına uğradık. Hâlâ mobil cihazınızı bağlamak ve { -brand-firefox } verilerinizi eşitlemek istiyorsanız yeniden deneyin.
# Shown when the pairing attempt was canceled, on either device
pair2-authority-timeout-and-cancel-cancelled-heading = Vazgeçildi
pair2-authority-timeout-and-cancel-canceled-description = Fikrinizi değiştirirseniz veya başka bir cihaz bağlamak isterseniz yeniden deneyin.
# Restarts the pairing flow
pair2-authority-timeout-and-cancel-try-again-button = Yeniden dene
# Takes the user to their Sync settings. "Sync" names the Firefox feature here, not the action.
pair2-authority-timeout-and-cancel-sync-settings-button = Eşitleme ayarları
# Browser tab title for the page shown on the computer when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-timeout-page-title = Bağlantı zaman aşımına uğradı
# Browser tab title for the page shown on the computer when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-authority-timeout-and-cancel-cancelled-page-title = Eşleştirme iptal edildi

## ApproveSignIn page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It waits for them to approve the sign-in on the
## computer, and shows that computer's details so they can verify the request.

# "sync" is a verb here, referring to syncing data between the user's devices
pair2-supplicant-approve-sign-in-heading = Eşitlemek için son bir adım
pair2-supplicant-approve-sign-in-instruction = Girişi bilgisayarınızdan onaylayın.
# Dismisses the pairing attempt
pair2-supplicant-approve-sign-in-cancel-button = Vazgeç
# Browser tab title for the page shown on the mobile device while the user approves the sign-in on their computer. "sync" is a verb, referring to syncing data between the user’s devices.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-approve-sign-in-page-title = Eşitlemek için son bir adım

## ConnectThisDevice page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device after scanning the pairing QR code
## shown on their computer. It asks them to confirm connecting the mobile
## device to their account, and shows that computer's details so they can
## verify the request.

# "this device" is the mobile device the user is holding, not the computer
# whose details are shown below the heading
pair2-supplicant-connect-this-device-heading = Bu cihaz hesabınıza bağlansın mı?
# Confirms the pairing attempt
pair2-supplicant-connect-this-device-connect-button = Bağla
# Dismisses the pairing attempt
pair2-supplicant-connect-this-device-cancel-button = Vazgeç
# Browser tab title for the page shown on the mobile device where the user confirms connecting it to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-this-device-page-title = Bu cihazı bağla

## DownloadFirefox page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing reaches a browser that is
## not Firefox. It offers to open the Firefox app to finish pairing, and to
## install it first when the user does not have it yet.

pair2-supplicant-download-firefox-heading-v2 = Bu cihazda { -brand-firefox }’u açın
# "sync" is a verb here, referring to syncing data between the user's devices.
pair2-supplicant-download-firefox-description-v2 = Yer imlerinizi, geçmişinizi ve diğer verilerinizi cihazlarınız arasında eşitlemek için { -brand-firefox }’u indirin.
# Primary action. Opens the Firefox app to finish pairing, or sends the user to
# the Firefox download page when there is no pairing link to hand over.
pair2-supplicant-download-firefox-continue-button = { -brand-firefox } ile devam et
# Replaces the button label while waiting for the Firefox app to take over
pair2-supplicant-download-firefox-opening-button = { -brand-firefox } açılıyor…
# Primary action shown in Safari on iOS. Opens the App Store page for Firefox.
pair2-supplicant-download-firefox-download-button = { -brand-firefox }’u indir
# Secondary action shown in Safari on iOS, below the download button. Opens the
# Firefox app when it is already installed.
pair2-supplicant-download-firefox-have-firefox-button = { -brand-firefox } zaten yüklü
# Opens a page explaining what sync does
pair2-supplicant-download-firefox-learn-more-link = Daha fazla bilgi al
# Browser tab title for the page shown on the mobile device asking the user to open { -brand-firefox } on it to continue pairing.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-download-firefox-page-title = { -brand-firefox } tarayıcısını bu cihazda açın

## PairConnectHint page - Part of the desktop-to-mobile pairing flow

# Browser tab title for the page shown on the mobile device telling the user to finish pairing in the { -brand-firefox } app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-connect-hint-page-title = Eşleştirmeyi uygulamada tamamlayın

## ReadyToScan page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device before pairing starts. It tells them
## to open firefox.com/pair on their computer, which is where the QR code they
## scan with the mobile device comes from.

pair2-supplicant-ready-to-scan-heading = Cihaz bağlamak için
# <b> emphasises the address the user types on their computer. It is not a link,
# and the address itself must not be translated.
pair2-supplicant-ready-to-scan-instruction = Bu mobil cihazı bağlamak için bilgisayarınızda { -brand-firefox } tarayıcısını açın ve <b>firefox.com/pair</b> adresine gidip ekrandaki talimatları izleyin.
# Opens a Mozilla support article about setting up sync
pair2-supplicant-ready-to-scan-learn-more-link = Daha fazla bilgi al
# Browser tab title for the page shown on the mobile device before pairing starts, telling the user to open firefox.com/pair on their computer.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-ready-to-scan-page-title = Taramaya hazır

## SyncSuccess page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device once pairing has completed: the device
## is signed in and syncing with the computer they paired it with.

pair2-supplicant-sync-success-heading = Cihazınız bağlandı
# "Syncing" here means copying data between the user's devices
pair2-supplicant-sync-success-description-v2 = Eşitleme sürüyor. Eşitlenen verilerinizin görünmesi biraz zaman alabilir. Bu sırada gezinmeye devam edebilirsiniz.
# Browser tab title for the page shown on the mobile device when it has been connected and syncing has started.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-sync-success-page-title = Cihaz bağlandı

## TimeoutAndCancel page - Part of the desktop-to-mobile pairing flow
## Users see this on their mobile device when pairing ends without connecting,
## because the attempt timed out, was canceled, or the device is already signed
## in to an account. All states are informational and offer no on-screen action,
## so the copy points the user back to their computer to start again.

# Shown when the pairing attempt expired before it completed. "we" is Firefox.
pair2-supplicant-timeout-and-cancel-timeout-heading = Zaman aşımına uğradık
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-timeout-description = Mobil cihazınızı bağlamak ve { -brand-firefox } verilerinizi eşitlemek için bilgisayarınızdan <b>firefox.com/pair</b> adresine gidin.
# Shown after the pairing attempt was canceled
pair2-supplicant-timeout-and-cancel-cancelled-heading = Vazgeçildi
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-canceled-description = Dilediğiniz zaman cihaz bağlamak için bilgisayarınızdan <b>firefox.com/pair</b> adresini ziyaret edebilirsiniz.
# Shown when the mobile browser is already signed in to an account, so pairing cannot sign it in to another one
pair2-supplicant-timeout-and-cancel-signed-in-heading = Bu cihazdan zaten giriş yapılmış
# "firefox.com/pair" is a URL and should not be translated
pair2-supplicant-timeout-and-cancel-signed-in-description = Masaüstü hesabınızı bağlanmak için bu cihazdaki { -brand-firefox } oturumunuzu kapatın. Ardından bilgisayarınızdan <b>firefox.com/pair</b> adresine giderek giriş yapın.
# Browser tab title for the page shown on the mobile device when the device pairing attempt timed out.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Bağlantı zaman aşımına uğradı
# Browser tab title for the page shown on the mobile device when the device pairing attempt was cancelled.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Eşleştirme iptal edildi
# Browser tab title for the page shown on the mobile device when it is already signed in to an account and cannot be paired.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Cihaz zaten giriş yapmış

## Permissions page
## Users see this page during sign-in or sign-up when a relying party is not a
## trusted Mozilla application, or when it asks for consent explicitly.
## The page informs the user which profile information the relying party can
## read. It does not offer a choice.

# Variable $serviceName is the name of the relying party, e.g. "321Done"
permissions-heading = { $serviceName } şunlara erişmek istiyor:
permissions-label-email = E-posta adresi
permissions-label-display-name = Görünen ad
permissions-label-avatar = Hesap resmi
permissions-continue-button = Devam et
permissions-cancel-button = Vazgeç
# Browser tab title for the page where the user reviews the profile information an app or service is asking to access.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
permissions-page-title = İzinleri gözden geçir

## ForcePasswordChange page
## Users are sent here when suspicious activity on the account requires a new password before they can continue.

force-password-change-heading = Lütfen parolanızı değiştirin
force-password-change-info = { -product-mozilla-account }nızda şüpheli bir davranış tespit ettik. Hesabınızı korumak için lütfen yeni bir parola oluşturun. Tüm { -product-mozilla-account } hizmetlerinize tekrar giriş yapmak için bu parolayı kullanacaksınız.
force-password-change-data-info = Eşitlenmiş geçmiş, yer imleri, hesaplar ve diğer kişisel veriler kaybolmaz.
# Browser tab title for the page where the user must change their password because of suspicious activity on their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
force-password-change-page-title = Parolanızı değiştirin

## ServiceWelcome page
## Shown to users after signup/signin for services like VPN

service-welcome-signup-success-banner = { -product-mozilla-account } onaylandı
service-welcome-signin-success-banner = Başarıyla giriş yapıldı!
# In this context, "VPN" is a VPN service built into the Firefox browser, and generally isn't localized differently than "VPN"
service-welcome-vpn-heading = Sonraki: VPN’i açın
service-welcome-vpn-description = Tarayıcınızın gizliliğini güçlendirmek için son bir adım kaldı. Açık panele gidip VPN’i etkinleştirin.
# Browser tab title for the page telling the user to turn on VPN as their next step after signing up or signing in. "VPN" is a VPN service built into the Firefox browser.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
service-welcome-vpn-page-title = VPN’i aç

## SetPassword page
## Third party auth users that do not have a password set yet are prompted for a

set-password-heading-v2 = Eşitleme için parola oluşturun
# "This" refers to the heading, "Create password to sync"
set-password-info-v2 = Bu işlem verilerinizi şifreler. { -brand-google } veya { -brand-apple } hesabınızın parolasından farklı olmalıdır.

## SetPassword page for passwordless flow
## Users who signed in via passwordless OTP and need to create a password for Sync

set-password-passwordless-info = Bu parola, eşitlenen verilerinizi şifreleyerek güvende tutar.
# Browser tab title for the page where the user creates a password so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
set-password-page-title = Eşitleme için parola oluşturun

## ThirdPartyAuthCallback Page
## This page is called after a user completes the third party authentication flow from Google or Apple.

third-party-auth-callback-message = Lütfen bekleyin, yetkili uygulamaya yönlendiriliyorsunuz.

## AccountRecoveryConfirmKey page

account-recovery-confirm-key-heading = Hesap kurtarma anahtarınızı girin
account-recovery-confirm-key-instruction = Bu anahtar, { -brand-firefox } sunucularındaki parolalarınız ve yer imleriniz gibi şifrelenmiş gezinti verilerinizi kurtarır.
# Prompts the user to enter their account recovery key
# Account recovery key contains a mix of letters and numbers, no special characters
account-recovery-confirm-key-input-label =
    .label = 32 karakterli hesap kurtarma anahtarınızı girin
# When setting up an account recovery key, users have the option of storing an account recovery key hint that is shown during password reset
account-recovery-confirm-key-hint = Saklama ipucunuz:
# Clicking this button checks if the recovery key provided by the user is correct and associated with their account
account-recovery-confirm-key-button-2 = İleri
# Link that leads to the password reset page (without recovery code)
account-recovery-lost-recovery-key-link-2 = Hesap kurtarma anahtarınızı bulamıyor musunuz?
# Browser tab title for the page where the user enters their account recovery key to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
account-recovery-confirm-key-page-title = Kurtarma anahtarıyla parolayı sıfırla

## CompleteResetPassword component
## User followed a password reset link and is now prompted to create a new password

complete-reset-pw-header-v2 = Yeni parola oluşturun
# A new password was successfully set for the user's account
# Displayed in an alert bar
complete-reset-password-success-alert = Parola ayarlandı
# An error occurred while attempting to set a new password (password reset flow)
# Displayed in an alert bar
complete-reset-password-error-alert = Parolanız ayarlanırken bir sorun oluştu
# Link to go back and use an account recovery key before resetting the password
complete-reset-pw-recovery-key-link = Hesap kurtarma anahtarını kullan
# A message informing the user that the password reset was successful and reminding them to create another recovery key
# Displayed on the sign in page
reset-password-complete-banner-heading = Parolanız sıfırlandı.
reset-password-complete-banner-message = Gelecekte sorun yaşamamak için { -product-mozilla-account } ayarlarınızdan yeni bir hesap kurtarma anahtarı oluşturmayı unutmayın.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
complete-reset-password-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.
# Browser tab title for the page where the user creates a new password while resetting it.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-reset-password-page-title = Yeni parola oluşturun
confirm-backup-code-reset-password-input-label = 10 karakterli kodu yazın
confirm-backup-code-reset-password-confirm-button = Onayla
confirm-backup-code-reset-password-subheader = Yedek kimlik doğrulama kodunu yazın
confirm-backup-code-reset-password-instruction = İki aşamalı doğrulamayı kurarken kaydettiğiniz tek kullanımlık kodlardan birini girin.
# Link out to support article: https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
confirm-backup-code-reset-password-locked-out-link = Hesabınız kilitlendi mi?
# Browser tab title for the page where the user enters a backup authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-backup-code-reset-password-page-title = Yedek bir kodla parolayı sıfırlayın

## Confirm Reset Password With Code

confirm-reset-password-with-code-heading = E-postanızı kontrol edin
# Text within span appears in bold
# $email - email address for which a password reset was requested
confirm-reset-password-with-code-instruction = <span>{ $email }</span> adresine bir onay kodu gönderdik.
# Shown above a group of 8 single-digit input boxes
# Only numbers allowed
confirm-reset-password-code-input-group-label = 8 basamaklı kodu 10 dakika içinde yazın
# Clicking the button submits and verifies the code
# If succesful, continues to the next step of the password reset
confirm-reset-password-otp-submit-button = Devam
# Button to request a new reset password confirmation code
confirm-reset-password-otp-resend-code-button = Kodu yeniden gönder
# Link to cancel the password reset and sign in with a different account
confirm-reset-password-otp-different-account-link = Farklı bir hesap kullan
# Browser tab title for the page where the user enters the confirmation code emailed to them to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-reset-password-with-code-page-title = Parolanızı sıfırlamak için e-postanızı kontrol edin

## PasswordResetConfirmTotp Page

confirm-totp-reset-password-header = Parolanızı sıfırlayın
confirm-totp-reset-password-subheader-v2 = İki aşamalı kimlik doğrulama kodunu yazın
confirm-totp-reset-password-instruction-v2 = Parolanızı sıfırlamak için <strong>kimlik doğrulama uygulamanızı</strong> kontrol edin.
confirm-totp-reset-password-trouble-code = Kod girerken sorun mu yaşıyorsunuz?
confirm-totp-reset-password-confirm-button = Onayla
confirm-totp-reset-password-input-label-v2 = 6 basamaklı kodu yazın
confirm-totp-reset-password-use-different-account = Farklı bir hesap kullan
# Browser tab title for the page where the user enters a two-step authentication code to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-totp-reset-password-page-title = İki aşamalı kimlik doğrulama ile parolayı sıfırlayın

## ResetPassword start page

password-reset-flow-heading = Parolanızı sıfırlayın
password-reset-forgot-heading = Parolanızı mı unuttunuz?
# The text inside <signInLink> links to the email-first sign-in page.
password-reset-alternatives-body = <signInLink>{ -brand-google }, { -brand-apple } ya da geçiş anahtarıyla giriş yapmayı da deneyebilirsiniz.</signInLink> Alternatif olarak e-posta adresinizi girerseniz, parolanızı sıfırlamanız için size bir kod gönderebiliriz.
password-reset-email-input =
    .label = E-posta adresinizi yazın
password-reset-submit-button-2 = Devam et
# Browser tab title for the page where the user starts a password reset by entering their email.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-flow-page-title = Parolanızı sıfırlayın

## ResetPasswordConfirmed

reset-password-complete-header = Parolanız sıfırlandı
# $serviceName is a product name such as Monitor, Relay
reset-password-confirmed-cta = { $serviceName } hizmetine devam et
# Browser tab title for the page confirming that the user’s password was reset.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-confirmed-page-title = Parola sıfırlandı

## Reset password recovery method page
## This page is shown to users when they are having trouble resetting their

password-reset-recovery-method-header = Parolanızı sıfırlayın
password-reset-recovery-method-subheader = Bir kurtarma yöntemi seçin
# This is displayed to the user when they are choosing an alternative method to authenticate themself in the password reset process when they do not have access to their two-factor authenticator application
password-reset-recovery-method-details = Kurtarma yöntemlerinizi kullanan kişinin siz olduğunuzdan emin olmamız gerekiyor.
password-reset-recovery-method-phone = Kurtarma telefonu
password-reset-recovery-method-code = Yedek kimlik doğrulama kodları
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kod kaldı
       *[other] { $numBackupCodes } kod kaldı
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
password-reset-recovery-method-send-code-error-heading = Kurtarma telefonunuza kod gönderilirken bir sorun oluştu
password-reset-recovery-method-send-code-error-description = Lütfen daha sonra yeniden deneyin veya yedek kimlik doğrulama kodlarınızı kullanın.
# Browser tab title for the page where the user chooses a recovery method to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
password-reset-recovery-method-page-title = Kurtarma yöntemiyle parolayı sıfırla

## ResetPasswordRecoveryPhone page

reset-password-recovery-phone-flow-heading = Parolanızı sıfırlayın
# A recovery code in context of this page is a one time code sent to the user's phone
reset-password-recovery-phone-heading = Kurtarma kodunu girin
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
reset-password-recovery-phone-instruction-v3 = <span>{ $lastFourPhoneDigits }</span> ile biten telefon numarasına kısa mesajla 6 basamaklı bir kod gönderdik. Bu kodun geçerlilik süresi 5 dakikadır. Kodu hiç kimseyle paylaşmayın.
reset-password-recovery-phone-input-label = 6 basamaklı kodu yazın
reset-password-recovery-phone-code-submit-button = Onayla
reset-password-recovery-phone-resend-code-button = Kodu yeniden gönder
reset-password-recovery-phone-resend-success = Kod gönderildi
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
reset-password-recovery-phone-locked-out-link = Hesabınız kilitlendi mi?
reset-password-recovery-phone-send-code-error-heading = Kod gönderilirken bir sorun oluştu
reset-password-recovery-phone-code-verification-error-heading = Kodunuz doğrulanırken bir sorun oluştu
# Follows the error message (e.g, "There was a problem sending a code")
reset-password-recovery-phone-general-error-description = Lütfen daha sonra yeniden deneyin.
reset-password-recovery-phone-invalid-code-error-description = Kod geçersiz veya süresi dolmuş.
reset-password-recovery-phone-invalid-code-error-link = Bunun yerine yedek kimlik doğrulama kodları kullanılsın mı?
# Browser tab title for the page where the user enters a code sent to their recovery phone to reset their password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-recovery-phone-page-title = Kurtarma telefonuyla parolayı sıfırla
reset-password-with-recovery-key-verified-page-title = Parola başarıyla sıfırlandı
reset-password-complete-new-password-saved = Yeni parola kaydedildi!
reset-password-complete-recovery-key-created = Yeni hesap kurtarma anahtarı oluşturuldu. Hemen indirip saklayın.
reset-password-complete-recovery-key-download-info = Parolanızı unutursanız verilerinizi kurtarmak için bu anahtara sahip olmalısınız. <b>Şimdi indirip güvenli bir şekilde saklayın. Daha sonra bu sayfaya erişemeyeceksiniz.</b>
# Browser tab title for the page where the user adds a hint for their new account recovery key.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
reset-password-with-recovery-key-verified-hint-page-title = Kurtarma anahtarı ipucu ekle

## ServerError page
## Shown when the server fails to handle a request

server-error-heading = Hata 500
server-error-description = Ters giden bir şeyler var. Kendi kendimize haber verdik ve sorunu düzelteceğiz.
server-error-home-button = Ana sayfa
# Browser tab title for the page shown when the server fails to handle a request.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
server-error-page-title = Sunucu hatası

## CompleteSignin component

# This is a label that precedes any error which could arise from trying to validate the user's signin
error-label = Hata:
# This is a message that is shown to users along with a "Loading" spinner while the site tries to check their signin
validating-signin = Giriş doğrulanıyor…
# Shown above an error banner (e.g., invalid confirmation code, unexpected error)
complete-signin-error-header = Doğrulama hatası
# The user followed a signin confirmation link, but that link is expired and no longer valid
signin-link-expired-header = Onay bağlantısının süresi dolmuş
signin-link-expired-message-2 = Tıkladığınız bağlantının süresi dolmuş veya bağlantı daha önce kullanılmış.
# Browser tab title for the page shown when something went wrong while confirming a sign-in from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-error-page-title = Giriş onayı hatası
# Browser tab title for the page shown while a sign-in is being confirmed from an emailed link.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
complete-signin-validating-page-title = Giriş onaylanıyor

## Signin page

# Browser tab title for the page where the user enters their password to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-password-page-title = Parolanızı girin
# Browser tab title for the sign-in page shown when the user already has a saved session on this device.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-cached-page-title = Giriş yap
# Browser tab title for the page where the user picks how to sign in when their account has no password.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-alternative-auth-page-title = Giriş yöntemi seç
# Strings within the <span> elements appear as a subheading.
signin-password-needed-header-2 = <span>{ -product-mozilla-account }</span> parolanızı yazın
# Submit button label when the sign-in turns Sync on (user was sent here to set up Sync, e.g. from pairing)
signin-button-start-syncing = Eşitlemeyi başlat
# $serviceName - the name of the service which the user authenticating for
# For languages structured like English, the phrase can read "to continue to { $serviceName }"
signin-subheader-without-logo-with-servicename = { $serviceName } hizmetine devam et
signin-subheader-without-logo-default = Hesap ayarlarına devam et
signin-button = Giriş yap
signin-header = Giriş yap
signin-use-a-different-account-link = Farklı bir hesap kullan
signin-forgot-password-link = Parolanızı unuttunuz mu?
signin-password-button-label = Parola
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.
signin-code-expired-error = Kodun süresi doldu. Lütfen yeniden giriş yapın.
# Error message displayed when OAuth native flow recovery fails
signin-recovery-error = Bir şeyler yanlış gitti. Lütfen yeniden giriş yapın.
signin-account-locked-banner-heading = Parolanızı sıfırlayın
signin-account-locked-banner-description = Şüpheli etkinliklerden korumak için hesabınızı kilitledik.
# This link points to https://accounts.firefox.com/reset_password
signin-account-locked-banner-link = Giriş yapmak için parolanızı sıfırlayın

## ReportSignin Page
## When users receive an "Is this you signing in?" email with an unblock code,
## they can click "report it to us" if they did not attempt to sign in.
## This will be the page shown to users to block the sign in and report it.

report-signin-link-damaged-body = Tıkladığınız bağlantıda bazı karakterler eksikti. Bağlantı, e-posta istemciniz tarafından bozulmuş olabilir. Adresi dikkatle kopyalayıp tekrar deneyin.
report-signin-header = İzinsiz giriş rapor edilsin mi?
report-signin-body = Hesabınıza yapılan bir giriş denemesiyle ilgili bir e-posta aldınız. Bu denemeyi şüpheli etkinlik olarak rapor etmek ister misiniz?
report-signin-submit-button = Etkinliği rapor et
report-signin-support-link = Neden böyle bir şey oldu?
report-signin-error = Rapor gönderilirken bir sorun oluştu.
# Browser tab title for the page where the user can report a sign-in attempt to their account that they did not make.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
report-signin-page-title = İzinsiz giriş rapor et
signin-bounced-header = Kusura bakmayın, hesabınızı kilitledik.
# $email (string) - The user's email.
signin-bounced-message = { $email } adresine gönderdiğimiz onay e-postası geri döndüğü için { -brand-firefox } verilerinizi korumak amacıyla hesabınızı kilitledik.
# linkExternal is button which logs the user's action and navigates them to mozilla support
signin-bounced-help = Bu e-posta adresi geçerliyse <linkExternal>bize haber verirseniz</linkExternal> hesabınızı açmanıza yardımcı olabiliriz.
signin-bounced-create-new-account = Bu e-posta adresine artık ulaşamıyor musunuz? Yeni bir hesap açın
back = Geri dön
# Browser tab title for the page telling the user their account is locked because a confirmation email sent to them was returned.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-bounced-page-title = Hesap kilitlendi

## SigninPasskeyFallback page
## Users who authenticate with a passkey to access Sync must also enter their password.

signin-passkey-fallback-header = Girişi tamamla
signin-passkey-fallback-heading = Eşitlemek için parolanızı yazın
signin-passkey-fallback-body = Verilerinizi güvende tutmak için bu geçiş anahtarını kullanırken parolanızı da girmeniz gerekir.
signin-passkey-fallback-password-label = Parola
signin-passkey-fallback-continue = Devam et
signin-passkey-fallback-forgot-password-link = Parolanızı unuttunuz mu?
# Banner heading on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but this browser or device can’t use it to unlock sync, so the user must enter their password.
signin-passkey-fallback-no-prf-heading = Bu cihaz için parola gerekli
# Banner text on the enter-password page after a passkey sign-in to sync. The passkey is set up for sync, but an error stopped it from unlocking sync.
signin-passkey-fallback-unwrap-failed-description = Bir sorun oluştu. Bu seferlik parolanızı girmeniz gerekecek.
# Link in a banner explaining why a passkey couldn’t be used to sign in to sync. Opens a support article about troubleshooting passkeys.
signin-passkey-fallback-wrap-unusable-link = Daha fazla bilgi al
# Browser tab title for the page where the user enters their password after using a passkey to sign in, so they can sync.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passkey-fallback-page-title = Eşitlemek için parolanızı girin

## SigninPasswordlessCode page
## Users are prompted to enter a code sent to their email for passwordless authentication.

signin-passwordless-code-heading = Onay kodunu girin
signin-passwordless-code-subheading = Bu kodu kullanarak tek adımda giriş yapabilirsiniz.
# This string is used to show a notification to the user for them to enter
# email confirmation code to update their multi-factor-authentication-protected
# account settings
# Variables:
#   email (String) - the user's email
#   expirationMinutes (Number) - the expiration time in minutes
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] <email>{ $email }</email> adresine gönderdiğimiz kodu { $expirationMinutes } dakika içinde girin.
       *[other] <email>{ $email }</email> adresine gönderdiğimiz kodu { $expirationMinutes } dakika içinde girin.
    }
signin-passwordless-code-input-label-v2 = 6 basamaklı kodu girin
signin-passwordless-code-confirm-button = Onayla
signin-passwordless-code-required-error = Onay kodu gerekli
signin-passwordless-code-expired = Kodun süresi mi doldu?
# { $seconds } - countdown timer showing seconds until user can request a new code
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] { $seconds } saniye sonra e-postayla yeni kod gönder
       *[other] { $seconds } saniye sonra e-postayla yeni kod gönder
    }
signin-passwordless-code-resend-link = E-posta ile yeni kod gönder.
signin-passwordless-code-resend-error = Bir sorun oluştu. Yeni kod gönderilemedi.
signin-passwordless-code-other-account-link = Farklı bir hesap kullan

## SignupPasswordlessCode page
## Users are prompted to enter a code sent to their email to create a new account without a password.

signup-passwordless-code-subheading = Bu kodu kullandığınızda tek adımda kaydolabilirsiniz.

## Error messages

# Shown when a user with 2FA enabled tries to use passwordless flow
# They are redirected to password signin instead
signin-passwordless-totp-required = Hesabınızda iki aşamalı doğrulama etkin. Lütfen parolanızla giriş yapın.
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign in to their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-passwordless-code-page-title = E-posta kodu ile giriş yap
# Browser tab title for the page where the user enters the confirmation code emailed to them to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-passwordless-code-page-title = E-posta kodu ile kaydol

## Signin recovery method page
## This page is shown to users when they are having trouble signing in with
## their password, and they previously had set up an account recovery method.

signin-recovery-method-header = Giriş yap
signin-recovery-method-subheader = Bir kurtarma yöntemi seçin
signin-recovery-method-details = Kurtarma yöntemlerinizi kullanan kişinin siz olduğunuzdan emin olmamız gerekiyor.
signin-recovery-method-phone = Kurtarma telefonu
signin-recovery-method-code-v2 = Yedek kimlik doğrulama kodları
# Variable: $numBackupCodes (String) - The number of backup authentication codes the user has left, e.g., 4
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kod kaldı
       *[other] { $numBackupCodes } kod kaldı
    }
# Shown when a backend service fails and a code cannot be sent to the user's recovery phone.
signin-recovery-method-send-code-error-heading = Kurtarma telefonunuza kod gönderilirken bir sorun oluştu
signin-recovery-method-send-code-error-description = Lütfen daha sonra yeniden deneyin veya yedek kimlik doğrulama kodlarınızı kullanın.
# Browser tab title for the page where the user chooses a recovery method to sign in when they cannot use their authenticator app.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-method-page-title = Kurtarma yöntemi ile giriş yap

## SigninRecoveryCode page
## Users are prompted to enter a backup authentication code
## (provided to the user when they first set up two-step authentication)
## when they are unable to sign in with two-step authentication (e.g., Authy, Duo, etc.)

signin-recovery-code-heading = Giriş yap
signin-recovery-code-sub-heading = Yedek kimlik doğrulama kodunuzu yazın
# codes here refers to backup authentication codes
signin-recovery-code-instruction-v3 = İki aşamalı doğrulamayı kurarken kaydettiğiniz tek kullanımlık kodlardan birini girin.
# code here refers to backup authentication code
signin-recovery-code-input-label-v2 = 10 karakterli kodu yazın
# Form button to confirm if the backup authentication code entered by the user is valid
signin-recovery-code-confirm-button = Onayla
# Link to go to the page to use recovery phone instead
signin-recovery-code-phone-link = Kurtarma telefonunu kullan
# External link for support if the user can't use two-step autentication or a backup authentication code
# https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-code-support-link = Hesabınız kilitlendi mi?
# Error displayed in a tooltip when form is submitted witout a code
signin-recovery-code-required-error = Yedek kimlik doğrulama kodu gerekli
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-recovery-code-use-phone-failure = Kurtarma telefonunuza kod gönderilirken bir sorun oluştu
signin-recovery-code-use-phone-failure-description = Lütfen daha sonra yeniden deneyin.
# Browser tab title for the page where the user enters a backup authentication code to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-code-page-title = Yedek kodla giriş yap

## SigninRecoveryPhone page

signin-recovery-phone-flow-heading = Giriş yap
# A recovery code in context of this page is a one time code sent to the user's phone
signin-recovery-phone-heading = Kurtarma kodunu girin
# Text that explains the user should check their phone for a recovery code
# $maskedPhoneNumber - The users masked phone number
signin-recovery-phone-instruction-v3 = <span>{ $lastFourPhoneDigits }</span> ile biten telefon numarasına kısa mesajla altı haneli bir kod gönderdik. Bu kodun geçerlilik süresi 5 dakikadır. Kodu hiç kimseyle paylaşmayın.
signin-recovery-phone-input-label = 6 basamaklı kodu girin
signin-recovery-phone-code-submit-button = Onayla
signin-recovery-phone-resend-code-button = Kodu yeniden gönder
signin-recovery-phone-resend-success = Kod gönderildi
# links to https://support.mozilla.org/kb/what-if-im-locked-out-two-step-authentication
signin-recovery-phone-locked-out-link = Hesabınız kilitlendi mi?
signin-recovery-phone-send-code-error-heading = Kod gönderilirken bir sorun oluştu
signin-recovery-phone-code-verification-error-heading = Kodunuz doğrulanırken bir sorun oluştu
# Follows the error message (e.g, "There was a problem sending a code")
signin-recovery-phone-general-error-description = Lütfen daha sonra yeniden deneyin.
signin-recovery-phone-invalid-code-error-description = Kod geçersiz veya süresi dolmuş.
signin-recovery-phone-invalid-code-error-link = Bunun yerine yedek kimlik doğrulama kodları kullanılsın mı?
# "Limits" refers to potential restrictions on how often a recovery phone number can be used for signing in within a given time period.
# If limits are reached, users may have to use an alternate two-step authentication method or wait until the restriction period is over.
signin-recovery-phone-success-message = Başarıyla giriş yapıldı. Kurtarma telefonunuzu tekrar kullanırsanız kısıtlamalar uygulanabilir.
# Browser tab title for the page where the user enters a code sent to their recovery phone to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-recovery-phone-page-title = Kurtarma telefonu ile giriş yap

## Signin reported page: this page is shown when a user receives an email notifying them of a new account signin, and the user clicks a button indicating that the signin was not them so that we know it was someone trying to break into their account.

signin-reported-header = Desteğiniz için teşekkür ederiz
signin-reported-message = Ekibimiz bilgilendirildi. Bu gibi raporlar, saldırganları dışarıda tutmamıza yardımcı oluyor.
# Browser tab title for the page confirming the user reported a sign-in attempt that was not them.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-reported-page-title = Giriş işlemi bildirildi

## SigninTokenCode page
## Users see this page during the signin process. In this instance, the confirmation code is
## a 6-digit code that is sent to the user's email address.

# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
signin-token-code-heading-2 = <span>{ -product-mozilla-account }</span> onay kodunuzu yazın
# { $email } represents the email that the user entered to sign in
signin-token-code-instruction-v2 = <email>{ $email }</email> adresine gönderdiğimiz kodu 5 dakika içinde girin.
signin-token-code-input-label-v2 = 6 basamaklı kodu girin
# Form button to confirm if the confirmation code entered by the user is valid
signin-token-code-confirm-button = Onayla
signin-token-code-code-expired = Kodun süresi mi doldu?
# Link to resend a new code to the user's email.
signin-token-code-resend-code-link = E-posta ile yeni kod gönder.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] { $seconds } saniye sonra e-postayla yeni kod gönder
       *[other] { $seconds } saniye sonra e-postayla yeni kod gönder
    }
# Error displayed in a tooltip when the form is submitted without a code
signin-token-code-required-error = Onay kodu gerekiyor
signin-token-code-resend-error = Bir sorun oluştu. Yeni kod gönderilemedi.
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-token-code-instruction-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.
# Browser tab title for the page where the user enters the confirmation code emailed to them to confirm a sign-in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-token-code-page-title = Giriş işlemini e-posta koduyla onaylayın

## SigninTOTPCode page
## TOTP (time-based one-time password) is a form of two-factor authentication (2FA).
## Users that have set up two-factor authentication land on this page during sign-in.

signin-totp-code-header = Giriş yap
signin-totp-code-subheader-v2 = İki aşamalı kimlik doğrulama kodunuzu yazın
signin-totp-code-instruction-v4 = Giriş işleminizi onaylamak için <strong>kimlik doğrulama uygulamanızı</strong> kontrol edin.
signin-totp-code-input-label-v4 = 6 basamaklı kodu yazın
# Shown to users when they need to re-enter their authentication code, for their current device
signin-totp-code-aal-banner-header = Neden kimliğinizi doğrulamanız isteniyor?
signin-totp-code-aal-banner-content = İki aşamalı kimlik doğrulamayı hesabınızda etkinleştirdiniz; ancak bu cihazda henüz bir kod kullanarak giriş yapmadınız.
signin-totp-code-aal-sign-out = Bu cihazdaki oturumu kapat
signin-totp-code-aal-sign-out-error = Üzgünüz, çıkış yapılırken bir sorun oluştu
# Form button to confirm if the authentication code entered by the user is valid
signin-totp-code-confirm-button = Onayla
signin-totp-code-other-account-link = Farklı bir hesap kullan
signin-totp-code-recovery-code-link = Kod girerken sorun mu yaşıyorsunuz?
# Error displayed in a tooltip when the form is submitted without a code
signin-totp-code-required-error = Kimlik doğrulama kodu gerekli
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-totp-code-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.
# Browser tab title for the page where the user enters a two-step authentication code from their authenticator app to sign in.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-totp-code-page-title = İki aşamalı kimlik doğrulama ile giriş yap

## Signin Unblock Page
## Page shown when signin has been blocked by rate limiting (too many requests)

signin-unblock-header = Bu girişe izin ver
# Where $email is the email address entered for the sign-in attempt
signin-unblock-body = { $email } adresine gönderdiğimiz yetkilendirme kodunu kontrol edin.
signin-unblock-code-input = Yetkilendirme kodunu girin
signin-unblock-submit-button = Devam et
# Shown when the user attempts to submit the form without including a code
signin-unblock-code-required-error = Yetkilendirme kodu gerekli
signin-unblock-code-incorrect-length = Yetkilendirme kodu 8 karakterden oluşmalıdır
signin-unblock-code-incorrect-format-2 = Yetkilendirme kodu yalnızca harf ve rakamlardan oluşabilir
signin-unblock-resend-code-button = Gelen kutusunda ve spam klasöründe göremediniz mi? Yeniden gönderin
signin-unblock-support-link = Neden böyle bir şey oldu?
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
signin-unblock-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.
# Browser tab title for the page where the user enters the authorization code emailed to them to approve a blocked sign-in attempt.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signin-unblock-page-title = Bu girişe izin ver

## ConfirmSignupCode page
## Users see this page after they have initiated account sign up,

# Browser tab title for the page where the user enters the confirmation code emailed to them to finish signing up.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
confirm-signup-code-page-title-2 = E-postanızı doğrulayın
# String within the <span> element appears on a separate line
# If more appropriate in a locale, the string within the <span>, "for your { -product-mozilla-account }"
# can stand alone as "{ -product-mozilla-account }"
confirm-signup-code-heading-2 = <span>{ -product-mozilla-account }</span> onay kodunuzu yazın
# { $email } represents the email that the user entered to sign in
confirm-signup-code-instruction-v2 = <email>{ $email }</email> adresine gönderdiğimiz kodu 5 dakika içinde girin.
confirm-signup-code-input-label = 6 basamaklı kodu girin
# Form button to confirm if the confirmation code entered by the user is valid
confirm-signup-code-confirm-button = Onayla
confirm-signup-code-sync-button = Eşitlemeyi başlat
confirm-signup-code-code-expired = Kodun süresi mi doldu?
# Link to resend a new code to the user's email.
confirm-signup-code-resend-code-link = E-posta ile yeni kod gönder.
# Countdown message shown when user must wait before resending code
# { $seconds } represents the number of seconds remaining
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Yeni kodu { $seconds } saniye içinde e-postayla gönder
       *[other] Yeni kodu { $seconds } saniye içinde e-postayla gönder
    }
confirm-signup-code-success-alert = Hesap başarıyla onaylandı
# Error displayed in tooltip.
confirm-signup-code-is-required-error = Onay kodu gerekli
# Message to user after they were redirected to the Mozilla account sign-in page in a new browser
# tab. Firefox will attempt to send the user back to their original tab to use an email mask after
# they successfully sign in or sign up for a Mozilla account to receive a free email mask.
confirm-signup-code-desktop-relay = { -brand-firefox }, giriş yaptıktan sonra sizi e-posta maskesi kullanmaya yönlendirecektir.

## Account Signup page
## This is the second page of the sign up flow, users have already entered their email

signup-heading-v2 = Parola oluşturun
signup-relay-info = Maskeli e-postalarınızı güvenli bir şekilde yönetmek ve { -brand-mozilla }’nın güvenlik araçlarına erişmek için bir parolaya ihtiyacınız var.
signup-sync-info = { -brand-firefox }’u kullandığınız her yerde parolalarınızı, yer imlerinizi ve daha fazlasını eşitleyin.
signup-sync-info-with-payment = { -brand-firefox }’u kullandığınız her yerde parolalarınızı, ödeme yöntemlerinizi, yer imlerinizi ve daha fazlasını eşitleyin.
# Clicking on this link returns the user to the beginning of the flow so they can enter a new email address
signup-change-email-link = E-postayı değiştir
# Browser tab title for the page where the user creates a password to sign up for an account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-page-title = Hesabınızı oluşturun

## SignupConfirmedSync page
## Shown to users when they finish confirming their account through Sync

signup-confirmed-sync-header = Eşitleme açıldı
signup-confirmed-sync-success-banner = { -product-mozilla-account } onaylandı
signup-confirmed-sync-button = Gezinmeye başla
# Shown when payment methods are also synced
signup-confirmed-sync-description-with-payment-v2 = Parolalarınız, ödeme yöntemleriniz, adresleriniz, yer imleriniz, geçmişiniz ve diğer bilgileriniz { -brand-firefox } kullandığınız her yerde eşitlenebilir.
signup-confirmed-sync-description-v2 = Parolalarınız, adresleriniz, yer imleriniz, geçmişiniz ve diğer bilgileriniz { -brand-firefox } kullandığınız her yerde eşitlenebilir.
signup-confirmed-sync-add-device-link = Başka bir cihaz ekle
signup-confirmed-sync-manage-sync-button = Eşitlemeyi yönet
signup-confirmed-sync-set-password-success-banner = Sync parolası oluşturuldu
# Browser tab title for the page confirming that sync is turned on after the user confirmed their account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
signup-confirmed-sync-page-title = Eşitleme etkin

## UpdateFirefox page
## Shown when the browser is too old to use a Mozilla account

update-firefox-heading = { -brand-firefox } güncellemesi gerekiyor
update-firefox-description = { -product-mozilla-account }nız mevcut { -brand-firefox } sürümünüzde desteklenmeyen bazı özellikleri kullanıyor. Devam etmek için lütfen en son { -brand-firefox } sürümünü indirip kurun.
update-firefox-download-button = Son sürümü indir
# Browser tab title for the page shown when the browser is too old to use a Mozilla account.
# Shown in the browser tab, followed by “– Mozilla accounts”. Keep it short, since tabs cut off long titles.
update-firefox-page-title = { -brand-firefox } güncellemesi gerekiyor
