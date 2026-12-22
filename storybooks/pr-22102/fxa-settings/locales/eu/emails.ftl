## Email content
## Emails do not contain buttons, only links. Emails have a rich HTML version and a plaintext
## version. The strings are usually identical but sometimes they differ slightly.

fxa-header-mozilla-logo = <img data-l10n-name="mozilla-logo" alt="{ -brand-mozilla } logo">
fxa-header-sync-devices-image = <img data-l10n-name="sync-devices-image" alt="Sync devices">
body-devices-image = <img data-l10n-name="devices-image" alt="Devices">
fxa-privacy-url = { -brand-mozilla }ren pribatutasun politika
moz-accounts-privacy-url-2 = { -product-mozilla-accounts(majuskulaz: "uppercase") } pribatutasun-oharra
moz-accounts-terms-url = { -product-mozilla-accounts(majuskulaz: "uppercase") } Zerbitzu-baldintzak
account-deletion-info-block-communications = Zure kontua ezabatzen bada, Mozilla Corporation eta Mozilla Foundationen mezu elektronikoak jasoko dituzu, <a data-l10n-name="unsubscribeLink">harpidetza kentzeko eskatu arte</a>.
account-deletion-info-block-support = Galderarik baduzu edo laguntza behar baduzu, jar zaitez harremanetan gure <a data-l10n-name="supportLink">laguntza-taldearekin</a>.
account-deletion-info-block-communications-plaintext = Zure kontua ezabatzen bada, Mozilla Corporation eta Mozilla Foundation-en mezu elektronikoak jasoko dituzu, harpidetza kentzeko eskatzen ez baduzu behintzat:
account-deletion-info-block-support-plaintext = Galderarik baduzu edo laguntza behar baduzu, jar zaitez harremanetan gure laguntza-taldearekin:
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
body-android-badge = <img data-l10n-name="google-play-badge" alt="Deskargatu { $productName } { -google-play }tik">
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
body-ios-badge = <img data-l10n-name="apple-app-badge" alt="Deskargatu { $productName } { -app-store }tik">
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-desktop-device-2 = Instalatu { $productName } <a data-l10n-name="anotherDeviceLink">mahaigaineko beste gailu batean</a>.
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-device-2 = Instalatu { $productName } <a data-l10n-name="anotherDeviceLink">beste gailu batean</a>.
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
android-download-plaintext = Lortu { $productName } Google Play-n:
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
ios-download-plaintext = Jaitsi { $productName } App Store-n
# Variables:
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN, or Firefox
another-device-plaintext = Instalatu { $productName } beste gailu batean
automated-email-change-2 = Ekintza hau egin ez baduzu, <a data-l10n-name="passwordChangeLink">aldatu pasahitza</a> berehala.
automated-email-support = Informazio gehiago lortzeko, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } Laguntza</a>.
# After the colon, there's a link to https://accounts.firefox.com/settings/change_password
automated-email-change-plaintext-2 = Zuk ez baduzu egin, alda ezazu zure pasahitza orain
#  After the colon, there's a link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
automated-email-support-plaintext = Informazio gehiagorako, jo { -brand-mozilla }-ra
automated-email-inactive-account = Hau posta elektroniko automatiko bat da. { -product-mozilla-account } kontu bat duzulako eta 2 urte igaro dira azken saioa hasi zenuenetik jasotzen ari zara.
# supportLink - https://support.mozilla.org/kb/im-having-problems-my-firefox-account
automated-email-no-action = { automated-email-no-action-plaintext } Informazio gehiago lortzeko, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } Laguntza</a>.
automated-email-no-action-plaintext = Korreo automatiko bat da hau. Akats batengatik jaso baduzu, ez duzu ezer egin beharrik.
#  After the colon, there's a link to https://accounts.firefox.com/settings/change_password
automated-email-not-authorized-plaintext = Korreo automatiko bat da hau; Ez baduzu hau onartu, mesedez, alda ezazu zure pasahitza:
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
# - $uaOS: the user agent's operating system (e.g, MacOS)
# - $uaOSVersion - the user agent's operating system version
automatedEmailRecoveryKey-origin-device-all = Eskaera hau { $uaBrowser }-tik etorri da { $uaOS } { $uaOSVersion }.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
# - $uaOS: the user agent's operating system (e.g, MacOS)
automatedEmailRecoveryKey-origin-device-browser-os = Eskaera hau { $uaBrowser }-tik etorri da { $uaOS }-n.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaBrowser: the user agent's browser (e.g., Firefox Nightly)
automatedEmailRecoveryKey-origin-device-browser-only = Eskaera hau { $uaBrowser }-tik etorri da.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaOS: the user agent's operating system (e.g, MacOS)
# - $uaOSVersion - the user agent's operating system version
automatedEmailRecoveryKey-origin-device-OS-version-only = Eskaera hau { $uaOS } { $uaOSVersion }-tik etorri da.
# "This request" refers to a modification (addition, change or removal) to the account recovery key.
# Variables:
# - $uaOS: the user agent's operating system (e.g, MacOS)
automatedEmailRecoveryKey-origin-device-OS-only = Eskaera hau { $uaOS }-tik etorri da.
automatedEmailRecoveryKey-delete-key-change-pwd = Zu ez bazara, <a data-l10n-name="revokeAccountRecoveryLink">ezabatu gako berria</a> eta <a data-l10n-name="passwordChangeLink"> aldatu zure pasahitza</a>.
automatedEmailRecoveryKey-change-pwd-only = Hau ez bazara, <a data-l10n-name="passwordChangeLink">aldatu pasahitza</a>.
automatedEmailRecoveryKey-more-info = Informazio gehiago lortzeko, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } Laguntza</a>.
# Colon is followed by user device info on a separate line (e.g., "Firefox Nightly on Mac OSX 10.11")
automatedEmailRecoveryKey-origin-plaintext = Eskaera hemendik etorri da:
# Colon is followed by a URL to the account recovery key section of account settings
automatedEmailRecoveryKey-notyou-delete-key-plaintext = Hau ez bazara, ezabatu gako berria:
# Colon is followed by a URL to the change password section of account settings
automatedEmailRecoveryKey-notyou-change-pwd-only-plaintext = Hau ez bazara, aldatu pasahitza:
# This string is shown on its own line, after automatedEmailRecoveryKey-notyou-delete-key-plaintext and its URL
# Colon is followed by a URL to the change password section of account settings
automatedEmailRecoveryKey-notyou-change-pwd-plaintext = eta aldatu pasahitza:
# Colon is followed by a URL to Mozilla Support's "I'm having problems with my account" page
automatedEmailRecoveryKey-more-info-plaintext = edo informazio gehiago, bisitatu { -brand-mozilla } Laguntza:
automated-email-reset =
    Hau posta elektroniko automatizatu bat da; ekintza hau baimendu ez baduzu, <a data-l10n-name="resetLink">berrezarri pasahitza</a>.
    Informazio gehiago lortzeko, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } Laguntza</a>.
# Variables:
#  $resetLink (String) - Link to https://accounts.firefox.com/reset_password
automated-email-reset-plaintext-v2 = Ekintza hau baimendu ez bazenuen, berrezarri zure pasahitza orain { $resetLink } helbidean
# This message is used by multiple automated emails that notify users of security events on their account
# "this action" is meant to be a generic term, and could, for example, refer to using a backup authentication code to confirm a password reset
automated-email-reset-pwd-two-factor =
    Hau ez baduzu zuk egin, orduan <a data-l10n-name="resetLink">berrezarri zure pasahitza</a> eta <a data-l10n-name="twoFactorSettingsLink">berrezarri bi urratseko autentifikazioa</a> berehala.
    Informazio gehiagorako, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } laguntza</a>.
# Followed by link to https://accounts.firefox.com/reset_password
automated-email-reset-pwd-plaintext-v3 = Hau ez baduzu zuk egin, orduan berrezarri zure pasahitza berehala hemen:
# Followed by link to https://accounts.firefox.com/settings#two-step-authentication
automated-email-reset-two-factor-plaintext = Halaber, berrezarri bi urratseko autentifikazioa hemen:
automated-email-sign-in =
    Mezu elektroniko automatiko bat da hau; ekintza hau ez baduzu baimendu, orduan <a data-l10n-name="securitySettingsLink">berrikusi zure kontuaren segurtasun-ezarpenak</a>.
    Informazio gehiagorako, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } laguntza</a>.
automated-email-sign-in-plaintext = Ekintza hau ez baduzu baimendu, berrikusi zure kontuaren segurtasun-ezarpenak hemen:
brand-banner-message = Ba al zenekien gure izena { -product-firefox-accounts } izatetik { -product-mozilla-accounts } izatera aldatu dugula? <a data-l10n-name="learnMore">Lortu informazio gehiago</a>
change-password-plaintext = Inor zure kontuan sartzen saiatzen ari dela susmatzen baduzu, mesedez aldatu zure pasahitza.
manage-account = Kudeatu kontua
manage-account-plaintext = { manage-account }:
# Variables:
#  $supportUrl (String) - Link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
support-message-3 = Informazio gehiagorako, bisitatu <a data-l10n-name="supportLink">{ -brand-mozilla } laguntza</a>.
# Variables:
#  $supportUrl (String) - Link to https://support.mozilla.org/kb/im-having-problems-my-firefox-account
support-message-plaintext = Informazio gehiagorako, bisitatu { -brand-mozilla } laguntza: { $supportUrl }.
# Variables:
#  $uaBrowser (String) - User's browser, e.g. Firefox
#  $uaOS (String) - User's OS, e.g. Mac OSX
#  $uaOSVersion (String) - User's OS version, e.g. 10.11
device-all = { $uaBrowser } nabegatzailea { $uaOS }{ $uaOSVersion }-n
# Variables:
#  $uaBrowser (String) - User's browser, e.g. Firefox
#  $uaOS (String) - User's OS, e.g. Mac OSX
device-browser-os = { $uaBrowser } nabegatzailea { $uaOS }-n
# Variables:
#  $city (String) - User's city
#  $stateCode (String) - User's state
#  $country (String) - User's country
location-all = { $city }, { $stateCode }, { $country } (gutxi gorabehera)
# Variables:
#  $city (String) - User's city
#  $country (String) - User's country
location-city-country = { $city }, { $country } (gutxi gorabehera)
# Variables:
#  $stateCode (String) - User's state
#  $country (String) - User's country
location-state-country = { $stateCode }, { $country } (gutxi gorabehera)
# Variables:
#  $country (stateCode) - User's country
location-country = { $country } (gutxi gorabehera)
cadReminderFirst-subject-1 = Gogoratu! Sinkroniza dezagun { -brand-firefox }
cadReminderFirst-action = Sinkronizatu beste gailu bat
cadReminderFirst-action-plaintext = { cadReminderFirst-action }:
# In the title of the email, "It takes two to sync", "two" refers to syncing two devices
cadReminderFirst-title-1 = Bi behar dira sinkronizatzeko
cadReminderFirst-description-v2 = Eraman zure fitxak gailu guztietara. Lortu zure laster-markak, pasahitzak eta bestelako datuak { -brand-firefox } erabiltzen dituzun toki guztietan.
cadReminderSecond-subject-2 = Ez galdu! Amai dezagun sinkronizazio konfigurazioa
cadReminderSecond-action = Sinkronizatu beste gailu bat
cadReminderSecond-title-2 = Ez ahaztu sinkronizatzea!
cadReminderSecond-description-sync = Sinkronizatu zure laster-markak, pasahitzak, irekitako fitxak eta gehiago { -brand-firefox } erabiltzen duzun toki guztietan.
cadReminderSecond-description-plus = Zure datuak beti zifratuak daude. Zu eta zure gailuak bakarrik onar dezakete hauek ikustea.
inactiveAccountFinalWarning-subject = { -product-mozilla-account } mantentzeko azken aukera
inactiveAccountFinalWarning-title = Zure { -brand-mozilla } kontua eta datuak ezabatu egingo dira
inactiveAccountFinalWarning-preview = Hasi saioa zure kontua mantentzeko
inactiveAccountFinalWarning-account-description = Zure { -product-mozilla-account } doako pribatutasun eta arakatze produktuak atzitzeko erabiltzen da, hala nola { -brand-firefox } sync, { -product-mozilla-monitor }, { -product-firefox-relay } eta { -product-mdn }.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
# This date will already be formatted with moment.js into Thursday, Jan 9, 2025 format
inactiveAccountFinalWarning-impact = <strong>{ $deletionDate }</strong> egunean, zure kontua eta zure datu pertsonalak betiko ezabatuko dira saioa hasi ezean.
inactiveAccountFinalWarning-action = Hasi saioa zure kontua mantentzeko
# followed by link to sign in
inactiveAccountFinalWarning-action-plaintext = Hasi saioa zure kontua mantentzeko:
inactiveAccountFirstWarning-subject = Ez galdu zure kontua
inactiveAccountFirstWarning-title = Zure { -brand-mozilla } kontua eta datuak mantendu nahi dituzu?
inactiveAccountFirstWarning-account-description-v2 = Zure { -product-mozilla-account } doako pribatutasun eta arakatze produktuak atzitzeko erabiltzen da, hala nola { -brand-firefox } sync, { -product-mozilla-monitor }, { -product-firefox-relay } eta { -product-mdn }.
inactiveAccountFirstWarning-inactive-status = Konturatu gara 2 urte daramatzazula saioa hasi gabe.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
# This date will already be formatted with moment.js into Thursday, Jan 9, 2025 format
inactiveAccountFirstWarning-impact = Zure kontua eta zure datu pertsonalak behin betiko ezabatuko dira <strong>{ $deletionDate }</strong> egunean, ez zarelako aktibo egon.
inactiveAccountFirstWarning-action = Hasi saioa zure kontua mantentzeko
inactiveAccountFirstWarning-preview = Hasi saioa zure kontua mantentzeko
# followed by link to sign in
inactiveAccountFirstWarning-action-plaintext = Hasi saioa zure kontua mantentzeko:
inactiveAccountSecondWarning-subject = Beharrezko ekintza: 7 egun barru kontua ezabatuko da
inactiveAccountSecondWarning-title = Zure { -brand-mozilla } kontua eta datuak ezabatu egingo dira 7 egun barru
inactiveAccountSecondWarning-account-description-v2 = Zure { -product-mozilla-account } doako pribatutasun eta arakatze produktuak atzitzeko erabiltzen da, hala nola { -brand-firefox } sync, { -product-mozilla-monitor }, { -product-firefox-relay } eta { -product-mdn }.
# $deletionDate - the date when the account will be deleted if the user does not take action to-reactivate their account
inactiveAccountSecondWarning-impact = Zure kontua eta zure datu pertsonalak behin betiko ezabatuko dira <strong>{ $deletionDate }</strong> egunean, ez zarelako aktibo egon.
inactiveAccountSecondWarning-action = Hasi saioa zure kontua mantentzeko
inactiveAccountSecondWarning-preview = Hasi saioa zure kontua mantentzeko
# followed by link to sign in
inactiveAccountSecondWarning-action-plaintext = Hasi saioa zure kontua mantentzeko:
# The user has a low number of valid recovery codes remaining for use
codes-reminder-title-zero = Segurtasuneko autentifikazio-koderik gabe gelditu zara!
codes-reminder-title-one = Zure azkeneko babes-kopiarako autentikazio-kodean zaude
codes-reminder-title-two = Segurtasuneko autentifikazio-kode gehiago sortzeko garaia da
codes-reminder-description-part-one = Segurtasuneko autentifikazio-kodeek zure informazioa leheneratzen laguntzen dizute pasahitza ahazten duzunean.
codes-reminder-description-part-two = Zure datuak aurrerago ez galtzeko, sor itzazu kode berriak orain.
codes-reminder-description-two-left = Bakarrik bi kode gelditzen zaizkizu.
codes-reminder-description-create-codes = Sortu segurtasuneko autentifikazio-kode berriak, blokeatuta bazaude zure kontua itzultzen laguntzeko.
lowRecoveryCodes-action-2 = Kodeak sortu
codes-create-plaintext = { lowRecoveryCodes-action-2 }
lowRecoveryCodes-subject-2 =
    { $numberRemaining ->
        [0] Ez da segurtasuneko autentifikazio-koderik geratzen
        [one] Segurtasuneko autentifikazio-kode bakarra gelditzen da
       *[other] Segurtasuneko { $numberRemaining } autentifikazio-kode bakarrik gelditzen dira!
    }
# Variables:
# $clientName (String) - A client the user hasn't signed into before (e.g. Firefox, Sync)
newDeviceLogin-subject = Saio hasiera berria { $clientName }-n
newDeviceLogin-subjectForMozillaAccount = Hasi saioa zure { -product-mozilla-account } kontuan
newDeviceLogin-title-3 = Zure { -product-mozilla-account } erabili zen saioa hasteko
# The "Not you?" question is asking whether the recipient of the email is the
# person who performed the action that triggered the email.
newDeviceLogin-change-password = Ez zara zu? <a data-l10n-name="passwordChangeLink"> Alda ezazu pasahitza</a>.
# The "Not you?" question is asking whether the recipient of the email is the
# person who performed the action that triggered the email.
newDeviceLogin-change-password-plain = Ez zara zu? Alda ezazu pasahitza:
newDeviceLogin-action = Kudeatu kontua
passwordChangeRequired-subject = Aktibitate susmagarria detektatu da
passwordChangeRequired-preview = Aldatu zure pasahitza berehala
passwordChangeRequired-title-2 = Berrezarri pasahitza
passwordChangeRequired-suspicious-activity-3 = Zure kontua blokeatu dugu jarduera susmagarritik seguru mantentzeko. Zure gailu guztietako saioa amaitu egin da eta sinkronizatutako datu oro ezabatu egin dira badaezpadako neurri gisa.
passwordChangeRequired-sign-in-3 = Zure kontuan berriro saioa hasteko, pasahitza berrezarri behar duzu.
passwordChangeRequired-different-password-2 = <b>Garrantzitsua:</b> aukeratu aurretik erabili ez duzun pasahitz sendo bat.
passwordChangeRequired-different-password-plaintext-2 = Garrantzitsua: aukeratu aurretik erabili ez duzun pasahitz sendo bat.
passwordChangeRequired-action = Berrezarri pasahitza
passwordChangeRequired-action-plaintext = { passwordChangeRequired-action }:
passwordChanged-subject = Pasahitza eguneratuta
passwordChanged-title = Pasahitza ondo aldatu da
passwordChanged-description-2 = Zure { -product-mozilla-account }-ko pasahitza ondo aldatu da ondorengo gailutik:
# Variables:
#  $code (String) - The confirmation code for sign-in
password-forgot-otp-subject-2 = Erabili { $code } zure pasahitza aldatzeko
password-forgot-otp-preview = Kode hau 10 minutu barru iraungiko da
password-forgot-otp-title = Pasahitza ahaztu duzu?
password-forgot-otp-request = Zure { -product-mozilla-account } pasahitza aldatzeko eskaera jaso dugu hemendik:
password-forgot-otp-code-2 = Hau zu bazara, hona hemen zure berrespen-kodea aurrera egiteko:
password-forgot-otp-expiry-notice = Kode hau 10 minutu barru iraungiko da.
passwordReset-subject-2 = Zure pasahitza berrezarri egin da
passwordReset-title-2 = Zure pasahitza berrezarri egin da
# This sentence is followed by information about the device and time of the password reset
passwordReset-description-2 = Zure { -product-mozilla-account } pasahitza berrezarri zenuen:
passwordResetAccountRecovery-subject-2 = Zure pasahitza berrezarri egin da
passwordResetAccountRecovery-title-3 = Zure pasahitza berrezarri egin da
# Followed by details on the device, location, and date/time of the password reset.
passwordResetAccountRecovery-description-3 = Zure { -product-mozilla-account } kontua berreskuratzeko gakoa erabili duzu pasahitza eguneratzeko data honetan:
passwordResetAccountRecovery-information = Sinkronizatutako gailu guztietatan amaitu dugu saioa. Kontua berreskuratzeko gako berri bat sortu dugu erabili zenuena ordezkatzeko. Zure kontuaren ezarpenetan alda dezakezu.
# After the colon there is a link to account settings
passwordResetAccountRecovery-information-txt = Sinkronizatutako gailu guztietatan amaitu dugu saioa. Kontua berreskuratzeko gako berri bat sortu dugu erabili zenuena ordezkatzeko. Zure kontuaren ezarpenetan alda dezakezu:
passwordResetAccountRecovery-action-4 = Kudeatu kontua
passwordResetRecoveryPhone-subject = Berreskuratze-telefonoa erabilita
passwordResetRecoveryPhone-preview = Egiaztatu ziurtatzeko zu izan zarela
passwordResetRecoveryPhone-title = Zure berreskuratze-telefonoa erabili da pasahitz-berrezartzea berresteko
passwordResetRecoveryPhone-device = Berreskuratze-telefonoa hemendik erabilita:
passwordResetRecoveryPhone-action = Kudeatu kontua
passwordResetWithRecoveryKeyPrompt-subject = Zure pasahitza berrezarri egin da
passwordResetWithRecoveryKeyPrompt-title = Zure pasahitza berrezarri egin da
# Details of the device and date/time where the password was reset
passwordResetWithRecoveryKeyPrompt-description = Zure { -product-mozilla-account } pasahitza berrezarri zenuen:
# Text for button action to create a new account recovery key
passwordResetWithRecoveryKeyPrompt-action = Sortu kontua  berreskuratzeko gakoa
# colon is followed by a link to create an account recovery key from the account settings page
passwordResetWithRecoveryKeyPrompt-action-txt = Sortu kontua berreskuratzeko gakoa:
passwordResetWithRecoveryKeyPrompt-cta-description = Berriro saioa hasi beharko duzu sinkronizatutako gailu guztietan. Mantendu zure datuak seguru hurrengoan kontua berreskuratzeko giltza batekin. Horri esker, zure datuak berreskura ditzakezu pasahitza ahazten baduzu.
postAddAccountRecovery-subject-3 = Kontua berreskuratzeko gako berria sortua
postAddAccountRecovery-title2 = Kontua berreskuratzeko gako berria sortu duzu
# Key here refers to account recovery key
postAddAccountRecovery-body-part1 = Gorde gako hau leku seguru batean — pasahitza ahazten baduzu zure nabigazio-datuak enkriptatutakoak leheneratzeko beharko dituzu.
# Key here refers to account recovery key
postAddAccountRecovery-body-part2 = Gako hau behin bakarrik erabil daiteke. Erabili ondoren, automatikoki sortuko dizugu berri bat. Edo edozein unetan berri bat sor dezakezu zure kontuaren ezarpenetatik.
postAddAccountRecovery-action = Kudeatu kontua
postAddLinkedAccount-subject-2 = Kontu berria lotu da zure { -product-mozilla-account }rekin
#  Variables:
#  $providerName (String) - The name of the provider, e.g. Apple, Google
postAddLinkedAccount-title-2 = Zure { $providerName } kontua zure { -product-mozilla-account }rekin lotu da
postAddLinkedAccount-action = Kudeatu kontua
postAddPasskey-subject = Sarbide-gakoa sortuta
postAddPasskey-preview = Orain zure gailua erabil dezakezu saioa hasteko
postAddPasskey-title = Sarbide-gakoa sortu duzu
postAddPasskey-description = Orain zure { -product-mozilla-account } zerbitzu guztietan saioa hasteko erabil dezakezu.
postAddPasskey-sync-note = Kontuan izan pasahitza beharko duzula oraindik zure { -brand-firefox } sinkronizazio-datuetarako sarbidea izateko.
# Links out to a support article about passkeys and { -brand-firefox } sync
postAddPasskey-learn-more = Argibide gehiago
postAddPasskey-requested-from = Hemendik eskatu duzu hau:
postAddPasskey-action = Kudeatu kontua
postAddPassword-subject = Pasahitza sortuta
postAddPassword-preview = Zure pasahitzarekin has dezakezu saioa orain
postAddPassword-title = Pasahitza sortu duzu
postAddPassword-description = Zure pasahitza erabil dezakezu orain zure { -product-mozilla-account } kontuan saioa hasteko.
# Colon is followed by user device info on a separate line (e.g., "Firefox Nightly on Mac OSX 10.11")
postAddPassword-requested-from = Hemendik eskatu duzu hau:
postAddPassword-action = Kudeatu kontua
postAddRecoveryPhone-subject = Berreskuratze telefonoa gehitu da
postAddRecoveryPhone-preview = Bi urratseko autentifikazioaren bidez babestuta dagoen kontua
postAddRecoveryPhone-title-v2 = Berreskuratze-telefonoa gehitu duzu
# Variables:
#  $maskedLastFourPhoneNumber (String) - A bullet point mask with the last four digits of the user's phone number, e.g. ••••••1234
postAddRecoveryPhone-description-v2 = { $maskedLastFourPhoneNumber } gehitu duzu berreskuratzeko telefono zenbaki gisa
# Links out to a support article about two factor authentication
postAddRecoveryPhone-how-protect = Honek zure kontua nola babesten duen
postAddRecoveryPhone-how-protect-plaintext = Honek zure kontua nola babesten duen:
postAddRecoveryPhone-enabled-device = Hemendik gaitu duzu:
postAddRecoveryPhone-action = Kudeatu kontua
postAddTwoStepAuthentication-preview = Zure kontua babestuta dago
postAddTwoStepAuthentication-subject-v3 = Bi urratseko autentifikazioa aktibo dago
postAddTwoStepAuthentication-title-2 = Bi urratseko autentifikazioa aktibatu duzu
# After the colon, there is a description of the device that the user used to enable two-step authentication
postAddTwoStepAuthentication-from-device-v2 = Hemendik eskatu duzu hau:
postAddTwoStepAuthentication-action = Kudeatu kontua
postAddTwoStepAuthentication-code-required-v4 = Zure autentifikazio-aplikazioko segurtasun-kodeak behar dira orain saioa hasten duzun bakoitzean.
postAddTwoStepAuthentication-recovery-method-codes = Segurtasuneko autentifikazio-kodeak ere gehitu dituzu berreskuratzeko metodo gisa.
# Variables:
#  $maskedPhoneNumber (String) - A bullet point mask with the last four digits of the user's phone number, e.g. ••••••1234
postAddTwoStepAuthentication-recovery-method-phone = { $maskedPhoneNumber } ere gehitu duzu berreskuratze-telefono gisa.
postAddTwoStepAuthentication-how-protects-link = Honek nola babesten duen zure kontua
postAddTwoStepAuthentication-how-protects-plaintext = Honek nola babesten duen zure kontua:
postAddTwoStepAuthentication-device-sign-out-message = Konektatutako zure gailu guztiak babesteko, kontu hau darabilzun gailu guztietan saioa amaitu behar zenuke eta gero saioa berriro hasi bi urratseko autentifikazioa erabiliz.
postChangeAccountRecovery-subject = Kontuaren berreskuratze-gakoa aldatuta
postChangeAccountRecovery-title = Kontua berreskuratzeko gakoa aldatu duzu
postChangeAccountRecovery-body-part1 = Orain kontua berreskuratzeko gako berri bat duzu. Zure aurreko gakoa ezabatu egin da.
postChangeAccountRecovery-body-part2 = Gorde gako hau leku seguru batean — pasahitza ahazten baduzu zure zifratutako nabigazio-datuak leheneratzeko beharko dituzu.
postChangeAccountRecovery-action = Kudeatu kontua
postChangePrimary-subject = Helbide elektroniko nagusia eguneratua
postChangePrimary-title = Helbide elektroniko nagusi berria
# Variables:
#  $email (String) - A user's email address
postChangePrimary-description-2 = Behar bezala aldatu duzu zure helbide elektroniko nagusia { $email } izatera. Helbide hau zure { -product-mozilla-account }-n saioa hasteko zure erabiltzaile-izena da, baita segurtasun jakinarazpenak eta saioa hasteko berrespenak jasotzeko ere.
postChangePrimary-action = Kudeatu kontua
postChangeRecoveryPhone-subject = Berreskuratze telefonoa eguneratu da
postChangeRecoveryPhone-preview = Bi urratseko autentifikazioaren bidez babestuta dagoen kontua
postChangeRecoveryPhone-title = Berreskuratzeko telefonoa aldatu duzu
postChangeRecoveryPhone-description = Orain berreskuratzeko telefono berri bat duzu. Zure aurreko telefono-zenbakia ezabatu egin da.
postChangeRecoveryPhone-requested-device = Honi eskatu diozu:
postChangeTwoStepAuthentication-preview = Zure kontua babestuta dago
postChangeTwoStepAuthentication-subject = Bi urratseko autentifikazioa eguneratuta
postChangeTwoStepAuthentication-title = Bi urratseko autentifikazioa eguneratu egin da
postChangeTwoStepAuthentication-use-new-account = Orain zure autentifikazio-aplikazioko { -product-mozilla-account } sarrera berria erabili behar duzu. Zaharrak ez du gehiago funtzionatuko eta ken dezakezu.
# After the colon, there is a description of the device that the user used to enable two-step authentication
postChangeTwoStepAuthentication-from-device = Hemendik eskatu duzu hau:
postChangeTwoStepAuthentication-action = Kudeatu kontua
postChangeTwoStepAuthentication-how-protects-link = Honek nola babesten duen zure kontua
postChangeTwoStepAuthentication-how-protects-plaintext = Honek nola babesten duen zure kontua:
postChangeTwoStepAuthentication-device-sign-out-message = Konektatutako zure gailu guztiak babesteko, kontu hau darabilzun gailu guztietan saioa amaitu behar zenuke eta gero saioa berriro hasi bi urratseko autentifikazio berria erabiliz.
postConsumeRecoveryCode-title-3 = Zure segurtasuneko autentifikazio-kodea erabili da pasahitz-berrezartzea berresteko
# After the colon, there is description of the device that the backup authentication code was used on
# E.g., Firefox Nightly on Mac OSX, Thursday Sept 2, 2024
postConsumeRecoveryCode-description-3 = Kodea hemendik erabilita:
postConsumeRecoveryCode-action = Kudeatu kontua
postConsumeRecoveryCode-subject-v3 = Segurtasuneko autentifikazio-kodea erabilita
postConsumeRecoveryCode-preview = Egiaztatu ziurtatzeko zu izan zarela
postNewRecoveryCodes-subject-2 = Segurtasuneko autentifikazio-kode berriak sortuta
postNewRecoveryCodes-title-2 = Segurtasuneko autentifikazio-kode berriak sortu dituzu
# After the colon, there is information about the device that the authentication codes were created on
postNewRecoveryCodes-description-2 = Data honetan sortu ziren:
postNewRecoveryCodes-action = Kudeatu kontua
postRemoveAccountRecovery-subject-2 = Kontua berreskuratzeko gakoa ezabatua
postRemoveAccountRecovery-title-3 = Kontua berreskuratzeko gakoa ezabatu duzu
postRemoveAccountRecovery-body-part1 = Zure kontua berreskuratzeko gakoa beharrezkoa da zifratutako arakatze-datuak leheneratzeko pasahitza ahazten baduzu.
postRemoveAccountRecovery-body-part2 = Oraindik ez baduzu, sortu kontua berreskuratzeko gako berri bat kontuaren ezarpenetan, gordetako pasahitzak, laster-markak, arakatze-historia eta abar ez galtzeko.
postRemoveAccountRecovery-action = Kudeatu kontua
postRemovePasskey-subject = Sarbide-gakoa ezabatuta
postRemovePasskey-preview = Sarbide-gako bat zure kontutik kendu da
postRemovePasskey-title = Zure sarbide-gakoa ezabatu duzu
postRemovePasskey-description = Saioa hasteko beste metodo bat erabili beharko duzu.
postRemovePasskey-requested-from = Hemendik eskatu duzu hau:
postRemovePasskey-action = Kudeatu kontua
postRemoveRecoveryPhone-subject = Berreskuratze telefonoa kendu da
postRemoveRecoveryPhone-preview = Bi urratseko autentifikazioaren bidez babestuta dagoen kontua
postRemoveRecoveryPhone-title = Berreskuratze telefonoa kendu da
postRemoveRecoveryPhone-description-v2 = Zure berreskuratze-telefonoa bi urratseko autentifikazio-ezarpenetatik kendu da.
postRemoveRecoveryPhone-description-extra = Zure autentifikazio aplikazioa erabili ezin baduzu ere, segurtasuneko autentifikazio-kodeak erabil ditzakezu saioa hasteko.
postRemoveRecoveryPhone-requested-device = Honi eskatu diozu:
postRemoveSecondary-subject = Helbide elektronikoa alternatiboa kenduta
postRemoveSecondary-title = Helbide elektronikoa alternatiboa kenduta
# Variables:
#  $secondaryEmail (String) - A user's email address
postRemoveSecondary-description-2 = Behar bezala kendu duzu { $secondaryEmail } bigarren mailako mezu elektroniko gisa zure { -product-mozilla-account }tik. Segurtasun-jakinarazpenak eta saioa hasteko berrespenak ez dira helbide honetara bidaliko.
postRemoveSecondary-action = Kudeatu kontua
postRemoveTwoStepAuthentication-subject-line-2 = Bi urratseko autentifikazioa desaktibatu da
postRemoveTwoStepAuthentication-title-2 = Bi urratseko autentifikazioa desaktibatu duzu
# After the colon is a description of the device the user used to disable two-step authentication
postRemoveTwoStepAuthentication-from-device = Hemendik desgaitu duzu:
postRemoveTwoStepAuthentication-action = Kudeatu kontua
postRemoveTwoStepAuthentication-not-required-2 = Jada ez duzu zure autentifikazio-aplikazioko segurtasun-koderik behar saioa hasten duzunean.
postSigninRecoveryCode-subject = Segurtasuneko autentifikazio-kodea erabili da saioa hasteko
postSigninRecoveryCode-preview = Berretsi kontuaren jarduera
postSigninRecoveryCode-title = Segurtasuneko autentifikazio-kodea erabili da saioa hasteko
postSigninRecoveryCode-description = Hau egin ez baduzu, pasahitza berehala aldatu beharko zenuke kontua seguru mantentzeko.
postSigninRecoveryCode-device = Hemendik hasi duzu saioa:
postSigninRecoveryCode-action = Kudeatu kontua
postSigninRecoveryPhone-subject = Saioa hasteko erabili den berreskuratzeko telefonoa
postSigninRecoveryPhone-preview = Berretsi kontuaren jarduera
postSigninRecoveryPhone-title = Saioa hasteko berreskuratzeko telefonoa erabili da
postSigninRecoveryPhone-description = Hau egin ez baduzu, pasahitza berehala aldatu beharko zenuke kontua seguru mantentzeko.
postSigninRecoveryPhone-device = Hemendik hasi duzu saioa:
postSigninRecoveryPhone-action = Kudeatu kontua
postVerify-sub-title-3 = Pozik gaude zu ikusteaz!
postVerify-title-2 = Fitxa bera ikusi nahi duzu bi gailutan?
postVerify-description-2 = Erraza da! Instalatu { -brand-firefox } beste gailu batean eta hasi saioa sinkronizatzeko. Magia bezalakoa da!
postVerify-sub-description = (Psst… Horrek esan nahi du zure laster-markak, pasahitzak eta { -brand-firefox } beste datu batzuk lor ditzakezula saioa hasita duzun toki guztietan).
postVerify-subject-4 = Ongi etorri { -brand-mozilla }-ra!
postVerify-setup-2 = Konektatu beste gailu bat:
postVerify-action-2 = Konektatu beste gailu bat
postVerifySecondary-subject = Helbide elektroniko alternatiboa gehitua
postVerifySecondary-title = Helbide elektroniko alternatiboa gehitua
# Variables:
#  $secondaryEmail (String) - A user's secondary email address
postVerifySecondary-content-3 = Behar bezala berretsi duzu { $secondaryEmail } zure { -product-mozilla-account } bigarren mailako mezu elektroniko gisa. Segurtasun jakinarazpenak eta saioa hasteko baieztapenak bi helbide elektronikoetara bidaliko dira orain.
postVerifySecondary-action = Kudeatu kontua
recovery-subject = Berrezarri pasahitza
recovery-title-2 = Pasahitza ahaztu duzu?
# Information on the device, location, and date and time of the request that triggered the email follows.
recovery-request-origin-2 = Zure { -product-mozilla-account } pasahitza aldatzeko eskaera jaso dugu hemendik:
recovery-new-password-button = Sortu pasahitz berri bat beheko botoian klik eginez. Esteka hau hurrengo ordu batean iraungiko da.
recovery-copy-paste = Sortu pasahitz berri bat kopiatu eta itsatsi beheko URLa zure arakatzailean. Esteka hau hurrengo ordu bete barru iraungiko da.
recovery-action = Sortu pasahitz berria
# Variables:
#  $unblockCode (String) - The authorization code for sign-in
unblockCode-subject-2 = Erabili { $unblockCode } saioa hasteko
unblockCode-preview = Kodea ordubete barru iraungiko da
unblockCode-title = Zuk hasi duzu saioa?
unblockCode-prompt = Hala bada, hau da behar duzun baimen-kodea:
# Variables:
#  $unblockCode (String) - An alphanumeric code
unblockCode-prompt-plaintext = Baiezkoa bada, hona hemen behar duzun baimen-kodea: { $unblockCode }
unblockCode-report = Ezezkoa bada, lagundu intrusioak uxatzen eta <a data-l10n-name="reportSignInLink">jakinarazi iezaguzu</a>.
unblockCode-report-plaintext = Ez bada, lagun iezaguzu arrotzak kanporatzen eta eman horren berri guri.
verificationReminderFinal-subject = Zure kontua berresteko azken abisua
verificationReminderFinal-description-2 = Duela aste pare bat { -product-mozilla-account } bat sortu zenuen, baina ez zenuen inoiz baieztatu. Zure segurtasunerako, hurrengo 24 orduetan egiaztatzen ez bada kontua ezabatuko dugu.
confirm-account = Berretsi kontua
confirm-account-plaintext = { confirm-account }:
verificationReminderFirst-subject-2 = Gogoratu zure kontua berrestea
verificationReminderFirst-title-3 = Ongi etorri { -brand-mozilla }-ra!
verificationReminderFirst-description-3 = Duela egun batzuk { -product-mozilla-account } bat sortu zenuen, baina ez duzu inoiz baieztatu. Mesedez, berretsi zure kontua hurrengo 15 egunetan edo automatikoki ezabatuko da.
verificationReminderFirst-sub-description-3 = Ez galdu zu eta zure pribatutasuna lehenik jartzen dituen arakatzailea.
confirm-email-2 = Berretsi kontua
confirm-email-plaintext-2 = { confirm-email-2 }:
verificationReminderFirst-action-2 = Berretsi kontua
verificationReminderSecond-subject-2 = Gogoratu zure kontua berrestea
verificationReminderSecond-title-3 = Ez galdu { -brand-mozilla }!
verificationReminderSecond-description-4 = Duela egun batzuk { -product-mozilla-account } bat sortu zenuen, baina ez duzu inoiz baieztatu. Mesedez, berretsi zure kontua hurrengo 10 egunetan edo automatikoki ezabatuko da.
verificationReminderSecond-second-description-3 = Zure { -product-mozilla-account } zure { -brand-firefox } esperientzia sinkronizatzeko aukera ematen dizu gailu guztietan eta { -brand-mozilla } zerbitzuko pribatutasuna babesten duten produktu gehiagorako sarbidea desblokeatzen du.
verificationReminderSecond-sub-description-2 = Izan zaitez Internet guztientzako irekia den leku bihurtzeko gure misioaren parte.
verificationReminderSecond-action-2 = Berretsi kontua
verify-title-3 = Ireki internet { -brand-mozilla }z
verify-description-2 = Berretsi kontua eta atera etekinik handiena { -brand-mozilla }-ri saioa hasten duzun toki guztietan:
verify-subject = Bukatu zure kontua sortzen
verify-action-2 = Berretsi kontua
# Variables:
# $code (String) - The verification code
verifyAccountChange-subject = Erabili { $code } zure kontua aldatzeko
# Variables:
# $expirationTime (Number) - Represents the expiration time in minutes
verifyAccountChange-preview =
    { $expirationTime ->
        [one] Kodea minutu barru iraungiko da.
       *[other] Kodea { $expirationTime } minutu barru iraungiko da.
    }
verifyAccountChange-title = Zure kontuaren informazioa aldatzen ari zara?
# After the colon is a description of the device used to sign in to the service
verifyAccountChange-safe = Lagundu iezaguzu zure kontua seguru mantentzen aldaketa hau onartuz hemen:
verifyAccountChange-prompt = Hala bada, hona hemen zure baimen-kodea:
# Variables:
# $expirationTime (Number) - Represents the expiration time in minutes
verifyAccountChange-expiry-notice =
    { $expirationTime ->
        [one] Minutu barru iraungiko da.
       *[other] { $expirationTime } minutu barru iraungiko da.
    }
# Variables:
#  $clientName (String) - A client the user hasn't signed into before (e.g. Firefox, Sync)
verifyLogin-title-2 = Hasi duzu saioa { $clientName }-(e)n?
verifyLogin-description-2 = Lagundu iezaguzu zure kontua seguru mantentzen saioa hasi duzula baieztatuz:
verifyLogin-subject-2 = Berretsi saio-hasiera
verifyLogin-action = Berretsi saio-hasiera
# Variables:
#  $code (String) - The confirmation code for sign-in
verifyLoginCode-subject-line-3 = Erabili { $code } saioa hasteko
verifyLoginCode-preview = Kode hau 5 minutu barru iraungiko da.
# Variables:
#  $serviceName (String) - A service the user hasn't signed into before (e.g. Firefox)
verifyLoginCode-title-2 = Hasi duzu saioa { $serviceName }-(e)n?
# After the colon is a description of the device used to sign in to the service
verifyLoginCode-safe = Lagundu iezaguzu zure kontua seguru mantentzen saioa hastea onartuz:
verifyLoginCode-prompt-3 = Baiezkoa bada, hona hemen zure baimen-kodea:
verifyLoginCode-expiry-notice = 5 minututan iraungiko da.
verifyPrimary-title-2 = Berretsi helbide elektroniko lehenetsia
verifyPrimary-description = Kontua aldatzeko eskaera egin da gailu honetatik:
verifyPrimary-subject = Berretsi helbide elektroniko lehenetsia
verifyPrimary-action-2 = Berretsi helbide elektronikoa
verifyPrimary-action-plaintext-2 = { verifyPrimary-action-2 }:
verifyPrimary-post-verify-2 = Berretsi ondoren, kontu-aldaketak egin ahal izango dira gailu honetatik bigarren mailako mezu elektroniko bat gehitzea, esaterako.
# Variables:
#  $code (String) - The confirmation code for secondary email
verifySecondaryCode-subject-2 = Erabili { $code } zure ordezko helbide elektronikoa berresteko
verifySecondaryCode-preview = Kode hau 5 minutu barru iraungiko da.
verifySecondaryCode-title-2 = Berretsi bigarren helbide elektronikoa
verifySecondaryCode-action-2 = Berretsi helbide elektronikoa
# Variables:
#  $email (string) A user's unverified secondary email address
verifySecondaryCode-explainer-2 = { $email } bigarren helbide elektroniko gisa erabiltzeko eskaera egin da { -product-mozilla-account } honetatik:
verifySecondaryCode-prompt-2 = Sartu baieztapen-kode hau:
verifySecondaryCode-expiry-notice-2 = 5 minututan iraungiko da. Behin baieztatuta, helbide hau segurtasun jakinarazpenak eta berrespenak jasotzen hasiko da.
# Variables:
#  $code (String) - comfirmation code for the account
verifyShortCode-subject-4 = Erabili { $code } zure kontua berresteko
verifyShortCode-preview-2 = Kode hau 5 minutu barru iraungiko da
verifyShortCode-title-3 = Ireki internet { -brand-mozilla }z
# Information on the browser and device triggering this confirmation email follows below this string.
verifyShortCode-title-subtext-2 = Berretsi kontua eta atera etekinik handiena { -brand-mozilla }-ri saioa hasten duzun toki guztietan:
verifyShortCode-prompt-3 = Sartu baieztapen-kode hau:
verifyShortCode-expiry-notice = 5 minututan iraungiko da.
