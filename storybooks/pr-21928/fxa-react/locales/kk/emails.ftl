## Email content
## Emails do not contain buttons, only links. Emails have a rich HTML version and a plaintext
## version. The strings are usually identical but sometimes they differ slightly.

fxa-header-mozilla-logo = <img data-l10n-name="mozilla-logo" alt="{ -brand-mozilla } логотипі">
fxa-header-sync-devices-image = <img data-l10n-name="sync-devices-image" alt="Құрылғыларды синхрондау">
body-devices-image = <img data-l10n-name="devices-image" alt="Құрылғылар">
fxa-privacy-url = { -brand-mozilla } жекелік саясаты
moz-accounts-privacy-url-2 = { -product-mozilla-accounts(capitalization: "uppercase") } жекелік ескертуі
moz-accounts-terms-url = { -product-mozilla-accounts(capitalization: "uppercase") } қызмет көрсету шарттары
account-deletion-info-block-communications = Егер тіркелгіңіз өшірілсе, сіз <a data-l10n-name="unsubscribeLink">жазылымнан бас тартқанға</a> дейін Mozilla Corporation және Mozilla Foundation ұйымдарынан электрондық хаттар ала беретін боласыз.
account-deletion-info-block-support = Егер сізде қандай да бір сұрақтар туындаса немесе көмек қажет болса, біздің <a data-l10n-name="supportLink">қолдау көрсету тобына</a> хабарласудан тартынбаңыз.
account-deletion-info-block-communications-plaintext = Егер тіркелгіңіз өшірілсе, сіз жазылымнан бас тартқанға дейін Mozilla Corporation және Mozilla Foundation ұйымдарынан электрондық хаттар ала беретін боласыз:
account-deletion-info-block-support-plaintext = Егер сізде қандай да бір сұрақтар туындаса немесе көмек қажет болса, біздің қолдау көрсету тобына хабарласудан тартынбаңыз:
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
body-android-badge = <img data-l10n-name="google-play-badge" alt="{ $productName } өнімін { -google-play } ішінен жүктеп алу">
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
body-ios-badge = <img data-l10n-name="apple-app-badge" alt="{ $productName } өнімін { -app-store } ішінен жүктеп алу">
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-desktop-device-2 = { $productName } қолданбасын <a data-l10n-name="anotherDeviceLink">басқа жұмыс үстелі құрылғысына</a> орнату.
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-device-2 = { $productName } қолданбасын <a data-l10n-name="anotherDeviceLink">басқа құрылғыға</a> орнату.
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
android-download-plaintext = { $productName } өнімін Google Play ішінен алу:
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
ios-download-plaintext = { $productName } өнімін App Store ішінен алу:
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-device-plaintext = { $productName } басқа құрылғыға орнату:
automated-email-change-2 = Егер сіз бұл әрекетті жасамасаңыз, <a data-l10n-name="passwordChangeLink">пароліңізді дереу өзгертіңіз</a>.
automated-email-support = Көбірек ақпарат алу үшін, <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау сайтын</a> шолыңыз.
# After the colon, there's a link to https://accounts.firefox.com/settings/change_password
automated-email-change-plaintext-2 = Егер сіз бұл әрекетті жасамасаңыз, пароліңізді дереу өзгертіңіз:
#  After the colon, there's a link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
automated-email-support-plaintext = Көбірек ақпарат алу үшін, { -brand-mozilla } қолдау сайтын шолыңыз:
automated-email-inactive-account = Бұл хат автоматты түрде жіберілді. { -product-mozilla-account } бар және жүйеге соңғы рет кіргеніңізге 2 жыл болғандықтан, осы хатты алып отырсыз.
# supportLink - https://support.mozilla.org/kb/im-having-problems-my-firefox-account
automated-email-no-action = { automated-email-no-action-plaintext } Көбірек білу үшін, <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау</a> сайтын шолыңыз.
automated-email-no-action-plaintext = Бұл хат автоматты түрде жіберілді. Оны қателесіп алсаңыз, еш әрекет қажет емес.
#  After the colon, there's a link to https://accounts.firefox.com/settings/change_password
automated-email-not-authorized-plaintext = Бұл хат автоматты түрде жіберілді. Бұл әрекетке рұқсат бермеген болсаңыз, пароліңізді өзгертіңіз:
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
# - $uaOS: the user agent's operating system (e.g, MacOS)
# - $uaOSVersion - the user agent's operating system version
automatedEmailRecoveryKey-origin-device-all = Бұл сұрау { $uaOS } { $uaOSVersion } жүйесіндегі { $uaBrowser } браузерінен жіберілді.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
# - $uaOS: the user agent's operating system (e.g, MacOS)
automatedEmailRecoveryKey-origin-device-browser-os = Бұл сұрау { $uaOS } жүйесіндегі { $uaBrowser } браузерінен жіберілді.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
automatedEmailRecoveryKey-origin-device-browser-only = Бұл сұрау { $uaBrowser } браузерінен жіберілді.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaOS: the user agent's operating system (e.g, MacOS)
# - $uaOSVersion - the user agent's operating system version
automatedEmailRecoveryKey-origin-device-OS-version-only = Бұл сұрау { $uaOS } { $uaOSVersion } жүйесінен жіберілді.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaOS: the user agent's operating system (e.g, MacOS)
automatedEmailRecoveryKey-origin-device-OS-only = Бұл сұрау { $uaOS } жүйесінен жіберілді.
automatedEmailRecoveryKey-delete-key-change-pwd = Бұл сіз болмасаңыз, <a data-l10n-name="revokeAccountRecoveryLink">жаңа кілтті өшіріңіз</a> және <a data-l10n-name="passwordChangeLink">пароліңізді өзгертіңіз</a>.
automatedEmailRecoveryKey-change-pwd-only = Бұл сіз болмасаңыз, <a data-l10n-name="passwordChangeLink">өз пароліңізді өзгертіңіз</a>.
automatedEmailRecoveryKey-more-info = Көбірек ақпарат алу үшін, <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау сайтын</a> шолыңыз.
# Colon is followed by user device info on a separate line (e.g., "Firefox Nightly on Mac OSX 10.11")
automatedEmailRecoveryKey-origin-plaintext = Сұрау жіберілген құрылғы:
# Colon is followed by a URL to the account recovery key section of account settings
automatedEmailRecoveryKey-notyou-delete-key-plaintext = Бұл сіз болмасаңыз, жаңа кілтті өшіріңіз:
# Colon is followed by a URL to the change password section of account settings
automatedEmailRecoveryKey-notyou-change-pwd-only-plaintext = Бұл сіз болмасаңыз, өз пароліңізді өзгертіңіз:
# This string is shown on its own line, after automatedEmailRecoveryKey-notyou-delete-key-plaintext and its URL
# Colon is followed by a URL to the change password section of account settings
automatedEmailRecoveryKey-notyou-change-pwd-plaintext = және өз пароліңізді өзгертіңіз:
# Colon is followed by a URL to Mozilla Support's "I'm having problems with my account" page
automatedEmailRecoveryKey-more-info-plaintext = Көбірек ақпарат алу үшін, { -brand-mozilla } қолдау сайтын шолыңыз:
automated-email-reset =
    Бұл автоматтандырылған электрондық пошта; егер сіз бұл әрекетке рұқсат бермеген болсаңыз, <a data-l10n-name="resetLink">пароліңізді қалпына келтіріңіз</a>.
    Көбірек білу үшін, <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау</a> сайтын шолыңыз.
# Variables:
#  $resetLink (String) - Link to https://accounts.firefox.com/reset_password
automated-email-reset-plaintext-v2 = Егер сіз бұл әрекетке рұқсат бермеген болсаңыз, пароліңізді дереу { $resetLink } адресі бойынша қалпына келтіріңіз
# This message is used by multiple automated emails that notify users of security events on their account
# "this action" is meant to be a generic term, and could, for example, refer to using a backup authentication code to confirm a password reset
automated-email-reset-pwd-two-factor =
    Егер бұл әрекетті сіз жасамаған болсаңыз, бірден <a data-l10n-name="resetLink">парольді қалпына келтіріңіз</a> және <a data-l10n-name="twoFactorSettingsLink">екі қадамды аутентификацияны қалпына келтіріңіз</a>.
    Қосымша ақпарат алу үшін <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау қызметін</a> шолыңыз.
# Followed by link to https://accounts.firefox.com/reset_password
automated-email-reset-pwd-plaintext-v3 = Егер сіз бұл әрекетті жасамасаңыз, пароліңізді дереу қалпына келтіріңіз:
# Followed by link to https://accounts.firefox.com/settings#two-step-authentication
automated-email-reset-two-factor-plaintext = Сонымен қатар, екі қадамды аутентификацияны мына жерде қалпына келтіріңіз:
automated-email-sign-in =
    Бұл — автоматты түрде жіберілген хат; егер сіз бұл әрекетке рұқсат бермесеңіз, <a data-l10n-name="securitySettingsLink">тіркелгіңіздің қауіпсіздік баптауларын қарап шығыңыз</a>.
    Қосымша ақпарат алу үшін <a data-l10n-name="supportLink">{ -brand-mozilla }</a> қолдау көрсету орталығына кіріңіз.
automated-email-sign-in-plaintext = Егер сіз бұл әрекетке рұқсат бермесеңіз, тіркелгіңіздің қауіпсіздік баптауларын мына адрес бойынша қарап шығыңыз:
brand-banner-message = { -product-firefox-accounts } деген атымызды { -product-mozilla-accounts } етіп өзгерткенімізді білесіз бе? <a data-l10n-name="learnMore">Көбірек білу</a>
change-password-plaintext = Біреу тіркелгіңізге қол жеткізуге тырысып жүр деп күдіктенсеңіз, пароліңізді өзгертіңіз.
manage-account = Тіркелгіні басқару
manage-account-plaintext = { manage-account }:
# Variables:
#  $supportUrl (String) - Link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
support-message-3 = Көбірек ақпарат алу үшін, <a data-l10n-name="supportLink">{ -brand-mozilla } қолдау сайтын</a> шолыңыз.
# Variables:
#  $supportUrl (String) - Link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
support-message-plaintext = Қосымша ақпарат алу үшін { -brand-mozilla } қолдау бөлімін шолыңыз: { $supportUrl }.
# Variables:
#  $uaBrowser (String) - User's browser, e.g. Firefox
#  $uaOS (String) - User's OS, e.g. Mac OSX
#  $uaOSVersion (String) - User's OS version, e.g. 10.11
device-all = { $uaBrowser }, { $uaOS } { $uaOSVersion }
# Variables:
#  $uaBrowser (String) - User's browser, e.g. Firefox
#  $uaOS (String) - User's OS, e.g. Mac OSX
device-browser-os = { $uaBrowser }, { $uaOS }
# Variables:
#  $city (String) - User's city
#  $stateCode (String) - User's state
#  $country (String) - User's country
location-all = { $city }, { $stateCode }, { $country } (шамамен)
# Variables:
#  $city (String) - User's city
#  $country (String) - User's country
location-city-country = { $city }, { $country } (шамамен)
# Variables:
#  $stateCode (String) - User's state
#  $country (String) - User's country
location-state-country = { $stateCode }, { $country } (шамамен)
# Variables:
#  $country (stateCode) - User's country
location-country = { $country } (шамамен)
cadReminderFirst-subject-1 = Еске салу: { -brand-firefox } браузерін синхрондайық
cadReminderFirst-action = Басқа құрылғыны синхрондау
cadReminderFirst-action-plaintext = { cadReminderFirst-action }:
# In the title of the email, "It takes two to sync", "two" refers to syncing two devices
cadReminderFirst-title-1 = Синхрондау үшін екі құрылғы қажет
cadReminderFirst-description-v2 = Ашық беттеріңізді барлық құрылғыда пайдаланыңыз. Бетбелгілеріңіз, парольдеріңіз және басқа деректеріңіз { -brand-firefox } браузерін пайдаланатын барлық жерде қолжетімді болады.
cadReminderSecond-subject-2 = Жіберіп алмаңыз! Синхрондауды баптауды аяқтайық.
cadReminderSecond-action = Басқа құрылғыны синхрондау
cadReminderSecond-title-2 = Синхрондауды ұмытпаңыз!
cadReminderSecond-description-sync = { -brand-firefox } браузерін пайдаланатын барлық жерде бетбелгілерді, парольдерді, ашық беттерді және басқа деректерді синхрондаңыз.
cadReminderSecond-description-plus = Деректеріңіз әрдайым шифрленеді. Оларды тек өзіңіз және рұқсат берген құрылғыларыңыз көре алады.
inactiveAccountFinalWarning-subject = { -product-mozilla-account } тіркелгіңізді сақтап қалудың соңғы мүмкіндігі
inactiveAccountFinalWarning-title = Сіздің { -brand-mozilla } тіркелгіңіз бен деректеріңіз өшірілетін болады
inactiveAccountFinalWarning-preview = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
inactiveAccountFinalWarning-account-description = { -product-mozilla-account } арқылы { -brand-firefox } браузерін синхрондау, { -product-mozilla-monitor }, { -product-firefox-relay } және { -product-mdn } сияқты жекелік пен Интернетті шолуға арналған тегін өнімдерге қол жеткізе аласыз.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
# This date will already be formatted with moment.js into Thursday, Jan 9, 2025 format
inactiveAccountFinalWarning-impact = Жүйеге кірмесеңіз, тіркелгіңіз бен жеке деректеріңіз <strong>{ $deletionDate }</strong> күні біржола өшіріледі.
inactiveAccountFinalWarning-action = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
# followed by link to sign in
inactiveAccountFinalWarning-action-plaintext = Тіркелгіңізді сақтау үшін жүйеге кіріңіз:
inactiveAccountFirstWarning-subject = Тіркелгіңізді жоғалтпаңыз
inactiveAccountFirstWarning-title = { -brand-mozilla } тіркелгіңіз бен деректеріңізді сақтағыңыз келе ме?
inactiveAccountFirstWarning-account-description-v2 = { -product-mozilla-account } арқылы { -brand-firefox } браузерін синхрондау, { -product-mozilla-monitor }, { -product-firefox-relay } және { -product-mdn } сияқты жекелік пен Интернетті шолуға арналған тегін өнімдерге қол жеткізе аласыз.
inactiveAccountFirstWarning-inactive-status = Сіздің екі жыл бойы жүйеге кірмегеніңізді байқадық.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
# This date will already be formatted with moment.js into Thursday, Jan 9, 2025 format
inactiveAccountFirstWarning-impact = Сіз белсенді болмағандықтан, тіркелгіңіз бен жеке деректеріңіз <strong>{ $deletionDate }</strong> күні біржола өшіріледі.
inactiveAccountFirstWarning-action = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
inactiveAccountFirstWarning-preview = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
# followed by link to sign in
inactiveAccountFirstWarning-action-plaintext = Тіркелгіңізді сақтау үшін жүйеге кіріңіз:
inactiveAccountSecondWarning-subject = Әрекет қажет: Тіркелгі 7 күннен кейін өшіріледі
inactiveAccountSecondWarning-title = Сіздің { -brand-mozilla } тіркелгіңіз бен деректеріңіз 7 күннен кейін өшірілетін болады
inactiveAccountSecondWarning-account-description-v2 = { -product-mozilla-account } арқылы { -brand-firefox } браузерін синхрондау, { -product-mozilla-monitor }, { -product-firefox-relay } және { -product-mdn } сияқты жекелік пен Интернетті шолуға арналған тегін өнімдерге қол жеткізе аласыз.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
inactiveAccountSecondWarning-impact = Сіз белсенді болмағандықтан, тіркелгіңіз бен жеке деректеріңіз <strong>{ $deletionDate }</strong> күні біржола өшіріледі.
inactiveAccountSecondWarning-action = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
inactiveAccountSecondWarning-preview = Тіркелгіңізді сақтау үшін жүйеге кіріңіз
# followed by link to sign in
inactiveAccountSecondWarning-action-plaintext = Тіркелгіңізді сақтау үшін жүйеге кіріңіз:
# The user has a low number of valid recovery codes remaining for use
codes-reminder-title-zero = Сақтық аутентификация кодтары қалмады!
codes-reminder-title-one = Бір ғана сақтық аутентификация коды қалды
codes-reminder-title-two = Қосымша сақтық аутентификация кодтарын жасайтын уақыт келді
codes-reminder-description-part-one = Парольді ұмытып қалсаңыз, сақтық аутентификация кодтары деректеріңізді қалпына келтіруге көмектеседі.
codes-reminder-description-part-two = Деректеріңізді кейін жоғалтпау үшін жаңа кодтарды қазір жасаңыз.
codes-reminder-description-two-left = Сізде тек екі код қалды.
codes-reminder-description-create-codes = Тіркелгіңізге кіре алмай қалсаңыз, оған қайта кіру үшін жаңа сақтық аутентификация кодтарын жасап қойыңыз.
lowRecoveryCodes-action-2 = Кодтарды жасау
codes-create-plaintext = { lowRecoveryCodes-action-2 }:
lowRecoveryCodes-subject-2 =
    { $numberRemaining ->
        [0] Бірде-бір сақтық аутентификация коды қалмады
        [one] Тек 1 сақтық аутентификация коды қалды
       *[other] Тек { $numberRemaining } сақтық аутентификация коды қалды!
    }
# Variables:
# $clientName (String) - A client the user hasn't signed into before (e.g. Firefox, Sync)
newDeviceLogin-subject = { $clientName } қолданбасына алғаш рет кірілді
newDeviceLogin-subjectForMozillaAccount = { -product-mozilla-account } арқылы жаңа кіру
newDeviceLogin-title-3 = Кіру үшін { -product-mozilla-account } пайдаланылды
# The "Not you?" question is asking whether the recipient of the email is the
# person who performed the action that triggered the email.
newDeviceLogin-change-password = Бұл әрекетті сіз жасамаған болсаңыз, <a data-l10n-name="passwordChangeLink">пароліңізді өзгертіңіз</a>.
# The "Not you?" question is asking whether the recipient of the email is the
# person who performed the action that triggered the email.
newDeviceLogin-change-password-plain = Бұл әрекетті сіз жасамаған болсаңыз, пароліңізді өзгертіңіз:
newDeviceLogin-action = Тіркелгіні басқару
passwordChangeRequired-subject = Күдікті әрекет анықталды
passwordChangeRequired-preview = Пароліңізді дереу өзгертіңіз
passwordChangeRequired-title-2 = Пароліңізді қалпына келтіріңіз
passwordChangeRequired-suspicious-activity-3 = Күдікті әрекеттен қорғау үшін тіркелгіңізді құлыптадық. Сіз барлық құрылғыларыңыздан шығарылдыңыз және кез келген синхрондалған деректер сақтық шарасы ретінде өшірілді.
passwordChangeRequired-sign-in-3 = Тіркелгіңізге қайта кіру үшін сізге тек пароліңізді қалпына келтіру керек.
passwordChangeRequired-different-password-2 = <b>Маңызды:</b> Бұрын пайдаланған парольдерден өзгеше берік пароль таңдаңыз.
passwordChangeRequired-different-password-plaintext-2 = Маңызды: Бұрын пайдаланған парольдерден өзгеше берік пароль таңдаңыз.
passwordChangeRequired-action = Парольді қалпына келтіру
passwordChangeRequired-action-plaintext = { passwordChangeRequired-action }:
passwordChanged-subject = Пароль жаңартылды
passwordChanged-title = Пароль сәтті өзгертілді
passwordChanged-description-2 = Сіздің { -product-mozilla-account } тіркелгісінің паролі келесі құрылғыдан сәтті өзгертілді:
# Variables:
#  $code (String) - The confirmation code for sign-in
password-forgot-otp-subject-2 = Пароліңізді өзгерту үшін { $code } пайдаланыңыз
password-forgot-otp-preview = Бұл кодтың мерзімі 10 минуттан кейін аяқталады
password-forgot-otp-title = Пароліңізді ұмыттыңыз ба?
password-forgot-otp-request = { -product-mozilla-account } паролін өзгертуге мына құрылғыдан сұрау жіберілді:
password-forgot-otp-code-2 = Сұрауды өзіңіз жіберсеңіз, жалғастыру үшін мына растау кодын пайдаланыңыз:
password-forgot-otp-expiry-notice = Бұл кодтың мерзімі 10 минуттан кейін аяқталады.
passwordReset-subject-2 = Пароліңіз қалпына келтірілді
passwordReset-title-2 = Пароліңіз қалпына келтірілді
# This sentence is followed by information about the device and time of the password reset
passwordReset-description-2 = { -product-mozilla-account } паролі қалпына келтірілген құрылғы:
passwordResetAccountRecovery-subject-2 = Пароліңіз қалпына келтірілді
passwordResetAccountRecovery-title-3 = Пароліңіз қалпына келтірілді
# Followed by details on the device, location, and date/time of the password reset.
passwordResetAccountRecovery-description-3 = { -product-mozilla-account } паролін мына құрылғыда тіркелгіні қалпына келтіру кілтімен қалпына келтірдіңіз:
passwordResetAccountRecovery-information = Барлық синхрондалған құрылғыда тіркелгіңізден шығардық. Пайдаланылған кілттің орнына тіркелгіні қалпына келтірудің жаңа кілтін жасадық. Оны тіркелгі баптауларында өзгерте аласыз.
# After the colon there is a link to account settings
passwordResetAccountRecovery-information-txt = Барлық синхрондалған құрылғыда тіркелгіңізден шығардық. Пайдаланылған кілттің орнына тіркелгіні қалпына келтірудің жаңа кілтін жасадық. Оны тіркелгі баптауларында өзгерте аласыз:
passwordResetAccountRecovery-action-4 = Тіркелгіні басқару
passwordResetRecoveryPhone-subject = Қалпына келтіру телефоны пайдаланылды
passwordResetRecoveryPhone-preview = Бұл сіздің әрекетіңіз болғанын растау үшін тексеріңіз
passwordResetRecoveryPhone-title = Қалпына келтіру телефоны парольді қалпына келтіруді растау үшін пайдаланылды
passwordResetRecoveryPhone-device = Қалпына келтіру телефоны келесі жерден пайдаланылды:
passwordResetRecoveryPhone-action = Тіркелгіні басқару
passwordResetWithRecoveryKeyPrompt-subject = Пароліңіз қалпына келтірілді
passwordResetWithRecoveryKeyPrompt-title = Пароліңіз қалпына келтірілді
# Details of the device and date/time where the password was reset
passwordResetWithRecoveryKeyPrompt-description = { -product-mozilla-account } паролі қалпына келтірілген құрылғы:
# Text for button action to create a new account recovery key
passwordResetWithRecoveryKeyPrompt-action = Тіркелгіні қалпына келтіру кілтін жасау
# colon is followed by a link to create an account recovery key from the account settings page
passwordResetWithRecoveryKeyPrompt-action-txt = Тіркелгіні қалпына келтіру кілтін жасау:
passwordResetWithRecoveryKeyPrompt-cta-description = Барлық синхрондалған құрылғыларда жүйеге қайта кіру қажет болады. Тіркелгіні қалпына келтіру кілтімен келесі жолы деректеріңізді қауіпсіз сақтаңыз. Бұл парольді ұмытып қалсаңыз, деректерді қалпына келтіруге мүмкіндік береді.
postAddAccountRecovery-subject-3 = Тіркелгіні қалпына келтірудің жаңа кілті жасалды
postAddAccountRecovery-title2 = Тіркелгіні қалпына келтірудің жаңа кілтін жасадыңыз
# Key here refers to account recovery key
postAddAccountRecovery-body-part1 = Бұл кілтті қауіпсіз жерде сақтаңыз — парольді ұмытып қалсаңыз, ол шифрленген шолу деректерін қалпына келтіру үшін қажет болады.
# Key here refers to account recovery key
postAddAccountRecovery-body-part2 = Бұл кілтті тек бір рет пайдалануға болады. Сіз оны пайдаланғаннан кейін біз сізге автоматты түрде жаңасын жасаймыз. Немесе тіркелгі параметрлерінен кез келген уақытта жаңасын жасауға болады.
postAddAccountRecovery-action = Тіркелгіні басқару
postAddLinkedAccount-subject-2 = Жаңа тіркелгі { -product-mozilla-account } қызметіне байланыстырылды
#  Variables:
#  $providerName (String) - The name of the provider, e.g. Apple, Google
postAddLinkedAccount-title-2 = { $providerName } тіркелгіңіз { -product-mozilla-account } қызметіне байланыстырылды
postAddLinkedAccount-action = Тіркелгіні басқару
postAddPasskey-subject = Рұқсат кілті жасалды
postAddPasskey-preview = Енді құрылғыңызды жүйеге кіру үшін пайдалана аласыз
postAddPasskey-title = Рұқсат кілтін жасадыңыз
postAddPasskey-description = Енді бұл кілтпен { -product-mozilla-account } арқылы қолжетімді барлық қызметке кіре аласыз.
postAddPasskey-sync-note = { -brand-firefox } браузерінің синхрондалған деректеріне қол жеткізу үшін пароль әлі де қажет.
# Links out to a support article about passkeys and { -brand-firefox } sync
postAddPasskey-learn-more = Көбірек білу
postAddPasskey-requested-from = Сіз мұны келесі жерден сұрадыңыз:
postAddPasskey-action = Тіркелгіні басқару
postAddPassword-subject = Пароль жасалды
postAddPassword-preview = Енді парольмен кіре аласыз
postAddPassword-title = Пароль жасадыңыз
postAddPassword-description = Енді { -product-mozilla-account } қызметіне парольмен кіре аласыз.
# Colon is followed by user device info on a separate line (e.g., "Firefox Nightly on Mac OSX 10.11")
postAddPassword-requested-from = Сұрау жіберілген құрылғы:
postAddPassword-action = Тіркелгіні басқару
postAddRecoveryPhone-subject = Қалпына келтіру телефоны қосылды
postAddRecoveryPhone-preview = Тіркелгі екі қадамды аутентификациямен қорғалған
postAddRecoveryPhone-title-v2 = Сіз қалпына келтіру телефон нөмірін қостыңыз
# Variables:
#  $maskedLastFourPhoneNumber (String) - A bullet point mask with the last four digits of the user's phone number, e.g. ••••••1234
postAddRecoveryPhone-description-v2 = Сіз қалпына келтіру телефон нөмірі ретінде { $maskedLastFourPhoneNumber } қостыңыз
# Links out to a support article about two factor authentication
postAddRecoveryPhone-how-protect = Бұл сіздің тіркелгіңізді қалай қорғайды
postAddRecoveryPhone-how-protect-plaintext = Бұл сіздің тіркелгіңізді қалай қорғайды:
postAddRecoveryPhone-enabled-device = Сіз оны келесі жерден іске қостыңыз:
postAddRecoveryPhone-action = Тіркелгіні басқару
postAddTwoStepAuthentication-preview = Сіздің тіркелгіңіз қорғалған
postAddTwoStepAuthentication-subject-v3 = Екі қадамды аутентификация іске қосылған
postAddTwoStepAuthentication-title-2 = Сіз екі қадамды аутентификацияны іске қостыңыз
# After the colon, there is a description of the device that the user used to enable two-step authentication
postAddTwoStepAuthentication-from-device-v2 = Сіз мұны келесі жерден сұрадыңыз:
postAddTwoStepAuthentication-action = Тіркелгіні басқару
postAddTwoStepAuthentication-code-required-v4 = Аутентификация қолданбасының қауіпсіздік кодтары енді жүйеге әр рет кірген сайын керек болады.
postAddTwoStepAuthentication-recovery-method-codes = Сондай-ақ, қалпына келтіру әдісі ретінде сақтық аутентификация кодтарын қостыңыз.
# Variables:
#  $maskedPhoneNumber (String) - A bullet point mask with the last four digits of the user's phone number, e.g. ••••••1234
postAddTwoStepAuthentication-recovery-method-phone = Сіз сондай-ақ қалпына келтіру телефон нөміріңіз ретінде { $maskedPhoneNumber } нөмірін қостыңыз.
postAddTwoStepAuthentication-how-protects-link = Бұл сіздің тіркелгіңізді қалай қорғайды
postAddTwoStepAuthentication-how-protects-plaintext = Бұл сіздің тіркелгіңізді қалай қорғайды:
postAddTwoStepAuthentication-device-sign-out-message = Барлық қосылған құрылғыларыңызды қорғау үшін, осы тіркелгіні пайдаланып жатқан барлық жерде жүйеден шығып, екі қадамды аутентификацияны пайдаланып қайта кіруіңіз керек.
postChangeAccountRecovery-subject = Тіркелгіні қалпына келтіру кілті өзгертілді
postChangeAccountRecovery-title = Сіз тіркелгіңізді қалпына келтіру кілтін өзгерттіңіз
postChangeAccountRecovery-body-part1 = Енді сізде тіркелгіні қалпына келтірудің жаңа кілті бар. Сіздің алдыңғы кілтіңіз өшірілді.
postChangeAccountRecovery-body-part2 = Бұл жаңа кілтті қауіпсіз жерде сақтаңыз — парольді ұмытып қалсаңыз, ол шифрленген шолу деректерін қалпына келтіру үшін қажет болады.
postChangeAccountRecovery-action = Тіркелгіні басқару
postChangePrimary-subject = Негізгі эл. пошта адресі жаңартылды
postChangePrimary-title = Жаңа негізгі эл. пошта адресі
# Variables:
#  $email (String) - A user's email address
postChangePrimary-description-2 = Негізгі эл. пошта адресіңізді { $email } адресіне өзгерттіңіз. Енді бұл адреспен { -product-mozilla-account } қызметіне кіресіз және осы адреске қауіпсіздік хабарландырулары мен кіруді растау хаттары келеді.
postChangePrimary-action = Тіркелгіні басқару
postChangeRecoveryPhone-subject = Қалпына келтіру телефоны жаңартылды
postChangeRecoveryPhone-preview = Тіркелгі екі қадамды аутентификациямен қорғалған
postChangeRecoveryPhone-title = Сіз қалпына келтіру телефон нөмірін өзгерттіңіз
postChangeRecoveryPhone-description = Енді сізде жаңа қалпына келтіру телефоны бар. Алдыңғы телефон нөміріңіз өшірілді.
postChangeRecoveryPhone-requested-device = Сіз оны келесі жерден сұрадыңыз:
postChangeTwoStepAuthentication-preview = Сіздің тіркелгіңіз қорғалған
postChangeTwoStepAuthentication-subject = Екі қадамды аутентификация жаңартылды
postChangeTwoStepAuthentication-title = Екі қадамды аутентификация жаңартылған
postChangeTwoStepAuthentication-use-new-account = Енді аутентификатор қолданбаңызда жаңа { -product-mozilla-account } жазбасын пайдалануыңыз керек. Ескісі енді жұмыс істемейді және оны өшіруге болады.
# After the colon, there is a description of the device that the user used to enable two-step authentication
postChangeTwoStepAuthentication-from-device = Сіз мұны келесі жерден сұрадыңыз:
postChangeTwoStepAuthentication-action = Тіркелгіні басқару
postChangeTwoStepAuthentication-how-protects-link = Бұл сіздің тіркелгіңізді қалай қорғайды
postChangeTwoStepAuthentication-how-protects-plaintext = Бұл сіздің тіркелгіңізді қалай қорғайды:
postChangeTwoStepAuthentication-device-sign-out-message = Барлық қосылған құрылғыларыңызды қорғау үшін, осы тіркелгіні пайдаланып жатқан барлық жерде жүйеден шығып, жаңа екі қадамды аутентификацияны пайдаланып қайта кіруіңіз керек.
postConsumeRecoveryCode-title-3 = Парольді қалпына келтіруді растау үшін сақтық аутентификация кодыңыз пайдаланылды
# After the colon, there is description of the device that the backup authentication code was used on
# E.g., Firefox Nightly on Mac OSX, Thursday Sept 2, 2024
postConsumeRecoveryCode-description-3 = Код пайдаланылған құрылғы:
postConsumeRecoveryCode-action = Тіркелгіні басқару
postConsumeRecoveryCode-subject-v3 = Сақтық аутентификация коды пайдаланылды
postConsumeRecoveryCode-preview = Бұл сіздің әрекетіңіз болғанын растау үшін тексеріңіз
postNewRecoveryCodes-subject-2 = Жаңа сақтық аутентификация кодтары жасалды
postNewRecoveryCodes-title-2 = Сіз жаңа сақтық аутентификация кодтарын жасадыңыз
# After the colon, there is information about the device that the authentication codes were created on
postNewRecoveryCodes-description-2 = Олар келесі жерде жасалды:
postNewRecoveryCodes-action = Тіркелгіні басқару
postRemoveAccountRecovery-subject-2 = Тіркелгіні қалпына келтіру кілті өшірілді
postRemoveAccountRecovery-title-3 = Сіз тіркелгіні қалпына келтіру кілтін өшірдіңіз
postRemoveAccountRecovery-body-part1 = Парольді ұмытып қалсаңыз, шифрленген шолу деректерін қалпына келтіру үшін тіркелгіні қалпына келтіру кілті қажет.
postRemoveAccountRecovery-body-part2 = Оны әлі жасамаған болсаңыз, сақталған парольдер, бетбелгілер, шолу тарихын және т.б. жоғалтпау үшін тіркелгі параметрлерінде тіркелгіні қалпына келтірудің жаңа кілтін жасаңыз.
postRemoveAccountRecovery-action = Тіркелгіні басқару
postRemovePasskey-subject = Рұқсат кілті өшірілді
postRemovePasskey-preview = Рұқсат кілті тіркелгіңізден өшірілді
postRemovePasskey-title = Рұқсат кілтін өшірдіңіз
postRemovePasskey-description = Кіру үшін басқа әдісті пайдалануыңыз қажет болады.
postRemovePasskey-requested-from = Сіз мұны келесі жерден сұрадыңыз:
postRemovePasskey-action = Тіркелгіні басқару
postRemoveRecoveryPhone-subject = Қалпына келтіру телефоны өшірілді
postRemoveRecoveryPhone-preview = Тіркелгі екі қадамды аутентификациямен қорғалған
postRemoveRecoveryPhone-title = Қалпына келтіру телефоны өшірілді
postRemoveRecoveryPhone-description-v2 = Сіздің қалпына келтіру телефоны екі қадамды аутентификация параметрлерінен өшірілді.
postRemoveRecoveryPhone-description-extra = Егер сіз аутентификация қолданбасын пайдалана алмасаңыз, кіру үшін сақтық аутентификация кодтарын пайдалана аласыз.
postRemoveRecoveryPhone-requested-device = Сіз оны келесі жерден сұрадыңыз:
postRemoveSecondary-subject = Қосымша эл. пошта адресі өшірілді
postRemoveSecondary-title = Қосымша эл. пошта адресі өшірілді
# Variables:
#  $secondaryEmail (String) - A user's email address
postRemoveSecondary-description-2 = { -product-mozilla-account } тіркелгісінен қосымша { $secondaryEmail } адресін өшірдіңіз. Қауіпсіздік хабарландырулары мен кіруді растау хаттары енді бұл адреске жіберілмейді.
postRemoveSecondary-action = Тіркелгіні басқару
postRemoveTwoStepAuthentication-subject-line-2 = Екі қадамды аутентификация сөндірілді
postRemoveTwoStepAuthentication-title-2 = Сіз екі қадамды аутентификацияны сөндірдіңіз
# After the colon is a description of the device the user used to disable two-step authentication
postRemoveTwoStepAuthentication-from-device = Сіз оны келесі жерден сөндірдіңіз:
postRemoveTwoStepAuthentication-action = Тіркелгіні басқару
postRemoveTwoStepAuthentication-not-required-2 = Сізге енді жүйеге кірген кезде аутентификация қолданбасынан қауіпсіздік кодтары керек емес.
postSigninRecoveryCode-subject = Кіру үшін сақтық аутентификация коды пайдаланылды
postSigninRecoveryCode-preview = Тіркелгі белсенділігін растау
postSigninRecoveryCode-title = Кіру үшін сақтық аутентификация кодыңыз пайдаланылды
postSigninRecoveryCode-description = Егер сіз мұны істемеген болсаңыз, тіркелгіңіздің қауіпсіздігін қамтамасыз ету үшін пароліңізді дереу өзгертуіңіз керек.
postSigninRecoveryCode-device = Сіз келесі жерден кірдіңіз:
postSigninRecoveryCode-action = Тіркелгіні басқару
postSigninRecoveryPhone-subject = Кіру үшін қалпына келтіру телефоны пайдаланылды
postSigninRecoveryPhone-preview = Тіркелгі белсенділігін растау
postSigninRecoveryPhone-title = Қалпына келтіру телефон нөміріңіз кіру үшін пайдаланылды
postSigninRecoveryPhone-description = Егер сіз мұны істемеген болсаңыз, тіркелгіңіздің қауіпсіздігін қамтамасыз ету үшін пароліңізді дереу өзгертуіңіз керек.
postSigninRecoveryPhone-device = Сіз келесі жерден кірдіңіз:
postSigninRecoveryPhone-action = Тіркелгіні басқару
postVerify-sub-title-3 = Біз сізді көруге қуаныштымыз!
postVerify-title-2 = Бір бетті екі құрылғыда көргіңіз келе ме?
postVerify-description-2 = Бұл оңай! Басқа құрылғыға { -brand-firefox } орнатып, синхрондау үшін тіркелгіңізге кіріңіз. Бұл сиқыр сияқты!
postVerify-sub-description = (Бұл сонымен қатар бетбелгілер, парольдер және басқа { -brand-firefox } деректерін жүйеге кірген кез келген жерден алуға болатынын білдіреді.)
postVerify-subject-4 = { -brand-mozilla } қызметіне қош келдіңіз!
postVerify-setup-2 = Басқа құрылғыны байланыстыру:
postVerify-action-2 = Басқа құрылғыны байланыстыру
postVerifySecondary-subject = Қосымша эл. пошта адресі қосылды
postVerifySecondary-title = Қосымша эл. пошта адресі қосылды
# Variables:
#  $secondaryEmail (String) - A user's secondary email address
postVerifySecondary-content-3 = { -product-mozilla-account } тіркелгісінің қосымша { $secondaryEmail } адресін растадыңыз. Енді қауіпсіздік хабарландырулары мен кіруді растау хаттары екі адреске де жіберіледі.
postVerifySecondary-action = Тіркелгіні басқару
recovery-subject = Пароліңізді қалпына келтіріңіз
recovery-title-2 = Пароліңізді ұмыттыңыз ба?
# Information on the device, location, and date and time of the request that triggered the email follows.
recovery-request-origin-2 = { -product-mozilla-account } паролін өзгертуге мына құрылғыдан сұрау жіберілді:
recovery-new-password-button = Жаңа пароль жасау үшін төмендегі батырманы басыңыз. Сілтеменің жарамдылық мерзімі бір сағаттан кейін бітеді.
recovery-copy-paste = Жаңа пароль жасау үшін төмендегі URL адресін көшіріп, браузердің адрес жолағына қойыңыз. Сілтеменің жарамдылық мерзімі бір сағаттан кейін бітеді.
recovery-action = Жаңа парольді жасау
# Variables:
#  $unblockCode (String) - The authorization code for sign-in
unblockCode-subject-2 = Кіру үшін { $unblockCode } пайдаланыңыз
unblockCode-preview = Бұл кодтың мерзімі бір сағатта бітеді
unblockCode-title = Жүйеге кіріп жатқан сіз бе?
unblockCode-prompt = Иә болса, міне, сізге керек авторизация коды:
# Variables:
#  $unblockCode (String) - An alphanumeric code
unblockCode-prompt-plaintext = Иә болса, міне, сізге керек авторизация коды: { $unblockCode }
unblockCode-report = Жоқ болса, алаяқтылармен күресуге көмектесу үшін <a data-l10n-name="reportSignInLink">ол туралы бізге хабарлаңыз.</a>
unblockCode-report-plaintext = Жоқ болса, алаяқтылармен күресуге көмектесу үшін ол туралы бізге хабарлаңыз.
verificationReminderFinal-subject = Тіркелгіңізді растау үшін соңғы еске салғыш
verificationReminderFinal-description-2 = Бірнеше апта бұрын сіз { -product-mozilla-account } жасадыңыз, бірақ оны ешқашан растамадыңыз. Сіздің қауіпсіздігіңіз үшін, тіркелгіңіз келесі 24 сағат ішінде расталмаса, оны өшіреміз.
confirm-account = Тіркелгіні растау
confirm-account-plaintext = { confirm-account }:
verificationReminderFirst-subject-2 = Тіркелгіңізді растауды ұмытпаңыз
verificationReminderFirst-title-3 = { -brand-mozilla } қызметіне қош келдіңіз!
verificationReminderFirst-description-3 = Бірнеше күн бұрын сіз { -product-mozilla-account } жасадыңыз, бірақ оны ешқашан растамадыңыз. Тіркелгіңізді келесі 15 күнде растаңыз, болмаса ол автоматты түрде өшіріледі.
verificationReminderFirst-sub-description-3 = Сізді және сіздің жекелігіңізді бірінші орынға қоятын браузерді жіберіп алмаңыз.
confirm-email-2 = Тіркелгіні растау
confirm-email-plaintext-2 = { confirm-email-2 }:
verificationReminderFirst-action-2 = Тіркелгіні растау
verificationReminderSecond-subject-2 = Тіркелгіңізді растауды ұмытпаңыз
verificationReminderSecond-title-3 = { -brand-mozilla } жіберіп алмаңыз!
verificationReminderSecond-description-4 = Бірнеше күн бұрын сіз { -product-mozilla-account } жасадыңыз, бірақ оны ешқашан растамадыңыз. Тіркелгіңізді келесі 10 күнде растаңыз, болмаса ол автоматты түрде өшіріледі.
verificationReminderSecond-second-description-3 = { -product-mozilla-account } { -brand-firefox } қалып-күйін құрылғылар арасында синхрондауға мүмкіндік береді және { -brand-mozilla } ұсынған, жекелігіңізді қорғайтын басқа да өнімдерге қол жеткізу мүмкіндігін береді.
verificationReminderSecond-sub-description-2 = Интернетті әркім үшін ашық жерге айналдыру миссиямыздың бір бөлігі болыңыз.
verificationReminderSecond-action-2 = Тіркелгіні растау
verify-title-3 = { -brand-mozilla } көмегімен Интернетті ашыңыз
verify-description-2 = Тіркелгіңізді растаңыз және { -brand-mozilla } мүмкіндігін барлық жүйеге кірген жерлерде пайдаланыңыз, келесіден бастап:
verify-subject = Тіркелгіні жасауды аяқтаңыз
verify-action-2 = Тіркелгіні растау
# Variables:
# $code (String) - The verification code
verifyAccountChange-subject = Тіркелгіңізді өзгерту үшін { $code } пайдаланыңыз
# Variables:
# $expirationTime (Number) - Represents the expiration time in minutes
verifyAccountChange-preview =
    { $expirationTime ->
        [one] Бұл кодтың мерзімі { $expirationTime } минуттан кейін аяқталады.
       *[other] Бұл кодтың мерзімі { $expirationTime } минуттан кейін аяқталады.
    }
verifyAccountChange-title = Тіркелгі деректеріңізді өзгертіп жатырсыз ба?
# After the colon is a description of the device used to sign in to the service
verifyAccountChange-safe = Бұл өзгерісті растау арқылы тіркелгіңізді қорғауға көмектесіңіз:
verifyAccountChange-prompt = Иә болса, міне, сіздің авторизация кодыңыз:
# Variables:
# $expirationTime (Number) - Represents the expiration time in minutes
verifyAccountChange-expiry-notice =
    { $expirationTime ->
        [one] Оның мерзімі { $expirationTime } минуттан кейін аяқталады.
       *[other] Оның мерзімі { $expirationTime } минуттан кейін аяқталады.
    }
# Variables:
#  $clientName (String) - A client the user hasn't signed into before (e.g. Firefox, Sync)
verifyLogin-title-2 = { $clientName } қолданбасына кірдіңіз бе?
verifyLogin-description-2 = Жүйеге кіргеніңізді растау арқылы тіркелгіңізді қорғауға көмектесіңіз:
verifyLogin-subject-2 = Кіруді растау
verifyLogin-action = Кіруді растау
# Variables:
#  $code (String) - The confirmation code for sign-in
verifyLoginCode-subject-line-3 = Кіру үшін { $code } пайдаланыңыз
verifyLoginCode-preview = Бұл кодтың мерзімі 5 минуттан кейін аяқталады.
# Variables:
#  $serviceName (String) - A service the user hasn't signed into before (e.g. Firefox)
verifyLoginCode-title-2 = { $serviceName } қызметіне кірдіңіз бе?
# After the colon is a description of the device used to sign in to the service
verifyLoginCode-safe = Тіркелгіңізді қорғауға көмектесу үшін мына құрылғыдан кіргеніңізді растаңыз:
verifyLoginCode-prompt-3 = Иә болса, міне, сіздің авторизация кодыңыз:
verifyLoginCode-expiry-notice = Оның мерзімі 5 минутта бітеді.
verifyPrimary-title-2 = Негізгі эл. пошта адресін растау
verifyPrimary-description = Тіркелгі деректерін өзгерту туралы сұрау мына құрылғыдан жіберілді:
verifyPrimary-subject = Негізгі эл. пошта адресін растаңыз
verifyPrimary-action-2 = Эл. поштаны растау
verifyPrimary-action-plaintext-2 = { verifyPrimary-action-2 }:
verifyPrimary-post-verify-2 = Адресті растағаннан кейін бұл құрылғыдан тіркелгі деректерін өзгерте аласыз. Мысалы, қосымша эл. пошта адресін қоса аласыз.
# Variables:
#  $code (String) - The confirmation code for secondary email
verifySecondaryCode-subject-2 = Қосымша электрондық поштаңызды растау үшін { $code } пайдаланыңыз
verifySecondaryCode-preview = Бұл кодтың мерзімі 5 минуттан кейін аяқталады.
verifySecondaryCode-title-2 = Қосымша эл. пошта адресін растау
verifySecondaryCode-action-2 = Эл. поштаны растау
# Variables:
#  $email (string) A user's unverified secondary email address
verifySecondaryCode-explainer-2 = { $email } адресін қосымша эл. пошта адресі ретінде пайдалану туралы сұрау мына { -product-mozilla-account } тіркелгісінен жіберілді:
verifySecondaryCode-prompt-2 = Мына растау кодын пайдаланыңыз:
verifySecondaryCode-expiry-notice-2 = Оның мерзімі 5 минутта бітеді. Расталғаннан кейін бұл адрес қауіпсіздік хабарландырулары мен растауларын ала бастайды.
# Variables:
#  $code (String) - comfirmation code for the account
verifyShortCode-subject-4 = Тіркелгіңізді растау үшін { $code } пайдаланыңыз
verifyShortCode-preview-2 = Бұл кодтың мерзімі 5 минуттан кейін аяқталады.
verifyShortCode-title-3 = { -brand-mozilla } көмегімен Интернетті ашыңыз
# Information on the browser and device triggering this confirmation email follows below this string.
verifyShortCode-title-subtext-2 = Тіркелгіңізді растаңыз және { -brand-mozilla } мүмкіндігін барлық жүйеге кірген жерлерде пайдаланыңыз, келесіден бастап:
verifyShortCode-prompt-3 = Мына растау кодын пайдаланыңыз:
verifyShortCode-expiry-notice = Оның мерзімі 5 минутта бітеді.
