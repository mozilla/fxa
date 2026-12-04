



-brand-mozilla =
    { $case ->
        [accusative] Mozillát
        [instrumental] Mozillával
       *[nominative] Mozilla
    }
-brand-firefox =
    { $case ->
        [accusative] Firefoxot
        [dative] Firefoxnak
        [genitive] Firefoxé
        [instrumental] Firefoxszal
        [causal] Firefoxért
        [translative] Firefoxszá
        [terminative] Firefoxig
        [illative] Firefoxba
        [adessive] Firefoxnál
        [ablative] Firefoxtól
        [elative] Firefoxból
        [sublative] Firefoxra
        [inessive] Firefoxban
        [superessive] Firefoxon
        [delative] Firefoxról
       *[nominative] Firefox
    }
-product-firefox-accounts = Firefox-fiókok
-product-mozilla-account = Mozilla-fiók
-product-mozilla-accounts = Mozilla-fiókok
-product-firefox-account = Firefox-fiók
-product-mozilla-vpn = Mozilla VPN
-product-mozilla-vpn-short = VPN
-product-mozilla-hubs = Mozilla Hubs
-product-mdn = MDN
-product-mdn-plus = MDN Plus
-product-firefox-cloud = Firefox Cloud
-product-mozilla-monitor = Mozilla Monitor
-product-mozilla-monitor-short = Monitor
-product-firefox-relay = Firefox Relay
-product-firefox-relay-short = Relay
-brand-apple = Apple
-brand-apple-pay = Apple Pay
-brand-google = Google
-brand-google-pay = Google Pay
-brand-paypal = PayPal
-brand-name-stripe = Stripe
-brand-amex = American Express
-brand-diners = Diners Club
-brand-discover = Discover
-brand-jcb = JCB
-brand-link = Link
-brand-mastercard = Mastercard
-brand-unionpay = UnionPay
-brand-visa = Visa
-app-store =
    { $case ->
        [accusative] App Store-t
        [inessive] App Store-ban
        [instrumental] App Store-ral
        [elative] App Store-ból
       *[nominative] App Store
    }
-google-play =
    { $case ->
        [accusative] Google Playt
        [inessive] Google Playben
        [instrumental] Google Playjel
        [elative] Google Playből
       *[nominative] Google Play
    }

app-something-went-wrong-heading = Hiba történt
app-something-went-wrong-message = Értesítést kaptunk a problémáról. Az újrapróbálkozáshoz frissítse az oldalt.
app-error-id = Hibaazonosító: { $errorId }
app-error-details-summary = Hiba részletei
app-query-parameter-err-heading = Hibás kérés: érvénytelen lekérdezési paraméterek


app-footer-mozilla-logo-label = { -brand-mozilla } logó
app-footer-privacy-notice = Webhely adatvédelmi nyilatkozata
app-footer-terms-of-service = A szolgáltatás feltételei


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = Új ablakban nyílik meg


app-loading-spinner-aria-label-loading = Betöltés…


app-logo-alt-3 =
    .alt = { -brand-mozilla } m logó



resend-code-success-banner-heading = Új kód lett küldve az e-mail-címére.
resend-link-success-banner-heading = Új hivatkozás lett küldve az e-mail-címére.
resend-success-banner-description = Adja hozzá az { $accountsEmail } címet a névjegyei közé, a sima kézbesítés érdekében.


button-back-aria-label = Vissza
button-back-title = Vissza


recovery-key-download-button-v4 = Letöltés és folytatás
recovery-key-pdf-download-error = Sajnos probléma merült fel a fiók-helyreállítási kulcs letöltése során.


button-passkey-signin = Jelentkezzen be jelkulcs segítségével
button-passkey-signin-loading = Biztonságos bejelentkezés…


dark-mode-toggle-light = Világos
dark-mode-toggle-dark = Sötét
dark-mode-toggle-system = Rendszer
dark-mode-toggle-label = Téma átváltása


datablock-download =
    .message = Letöltve
datablock-copy =
    .message = Másolva
datablock-print =
    .message = Kinyomtatva


datablock-copy-success =
    { $count ->
        [one] Kód másolva
       *[other] Kódok másolva
    }
datablock-download-success =
    { $count ->
        [one] Kód letöltve
       *[other] Kódok letöltve
    }
datablock-print-success =
    { $count ->
        [one] Kód kinyomtatva
       *[other] Kódok kinyomtatva
    }


datablock-inline-copy =
    .message = Másolva


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (becsült)
device-info-block-location-region-country = { $region }, { $country } (becsült)
device-info-block-location-city-country = { $city }, { $country } (becsült)
device-info-block-location-country = { $country } (becsült)
device-info-block-location-unknown = Hely ismeretlen
device-info-browser-os = { $browserName } ezen: { $genericOSName }
device-info-browser-device = { $browserName } ezen: { $deviceName }
device-info-ip-address = IP-cím: { $ipAddress }


firefox-promo-banner-mobile-heading = Szerezze be a { -brand-firefox }ot, bárhol is legyen
firefox-promo-banner-mobile-description = Szinkronizálja lapjait, könyvjelzőit és jelszavait az eszközei között. Ráadásul minden biztonságosan titkosítva marad.
firefox-promo-banner-mobile-cta = Csatlakoztasson egy eszközt
firefox-promo-banner-switch-heading = Gyors váltás. Könnyű belakás.
firefox-promo-banner-switch-description = Ha a { -brand-firefox }ra vált, akkor hozhatja a könyvjelzőit, jelszavait, előzményeit és egyebeit, így zökkenőmentesen folytathatja a böngészést.
firefox-promo-banner-switch-cta = Váltás erre: { -brand-firefox }


footer-nav-label = Lábléc
footer-help-link = Súgó
footer-preferences-button = Nyelv és téma
footer-preferences-button-language = Nyelv
footer-preferences-button-theme = Téma
footer-theme-legend = Téma


form-password-with-inline-criteria-signup-new-password-label =
    .label = Jelszó
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Jelszó megismétlése
form-password-with-inline-criteria-signup-submit-button = Fiók létrehozása
form-password-with-inline-criteria-reset-new-password =
    .label = Új jelszó
form-password-with-inline-criteria-confirm-password =
    .label = Jelszó megerősítése
form-password-with-inline-criteria-reset-submit-button = Új jelszó létrehozása
form-password-with-inline-criteria-old-password-label =
    .label = Régi jelszó
form-password-with-inline-criteria-change-password-submit-button = Jelszó megváltoztatása
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Jelszó
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Jelszó megismétlése
form-password-with-inline-criteria-set-password-submit-button = Szinkronizálás indítása
form-password-with-inline-criteria-match-error = A jelszavak nem egyeznek
form-password-with-inline-criteria-sr-too-short-message = A jelszónak legalább 8 karakterből kell állnia.
form-password-with-inline-criteria-sr-not-email-message = A jelszó nem tartalmazhatja az e-mail-címét.
form-password-with-inline-criteria-sr-not-common-message = A jelszó nem lehet gyakran használt jelszó.
form-password-with-inline-criteria-sr-requirements-met = A megadott jelszó betartja az összes jelszókövetelményt.
form-password-with-inline-criteria-sr-passwords-match = A megadott jelszavak egyeznek.


form-verify-code-default-error = Ez a mező kötelező


form-verify-totp-disabled-button-title-numeric = A folytatáshoz adja meg a { $codeLength } számjegyű kódot
form-verify-totp-disabled-button-title-alphanumeric = A folytatáshoz adja meg a { $codeLength } karakteres kódot
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox } fiók-helyreállítási kulcs
get-data-trio-title-backup-verification-codes = Tartalék hitelesítési kódok
get-data-trio-download-2 =
    .aria-label = Letöltés
    .title = Letöltés
get-data-trio-copy-2 =
    .aria-label = Másolás
    .title = Másolás
get-data-trio-print-2 =
    .aria-label = Nyomtatás
    .title = Nyomtatás


alert-icon-aria-label =
    .aria-label = Figyelmeztetés
icon-attention-aria-label =
    .aria-label = Figyelem
icon-warning-aria-label =
    .aria-label = Figyelmeztetés
authenticator-app-aria-label =
    .aria-label = Hitelesítő alkalmazás
backup-codes-icon-aria-label-v2 =
    .aria-label = Tartalék hitelesítési kódok engedélyezve
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Tartalék hitelesítési kódok letiltva
backup-recovery-sms-icon-aria-label =
    .aria-label = Helyreállító SMS engedélyezve
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Helyreállító SMS letiltva
canadian-flag-icon-aria-label =
    .aria-label = Kanadai zászló
checkmark-icon-aria-label =
    .aria-label = Pipa
checkmark-success-icon-aria-label =
    .aria-label = Sikeres
checkmark-enabled-icon-aria-label =
    .aria-label = Engedélyezve
chevron-right-icon-aria-label =
    .aria-label = Jobbra mutató szimbólum
close-icon-aria-label =
    .aria-label = Üzenet bezárása
code-icon-aria-label =
    .aria-label = Kód
edit-icon-aria-label =
    .aria-label = Szerkesztés
error-icon-aria-label =
    .aria-label = Hiba
info-icon-aria-label =
    .aria-label = Információ
usa-flag-icon-aria-label =
    .aria-label = Egyesült Államok zászlaja
icon-loading-arrow-aria-label =
    .aria-label = Betöltés
icon-passkey-aria-label =
    .aria-label = Jelkulcs
hearts-broken-image-aria-label =
    .aria-label = Egy számítógép és egy mobiltelefon, mindkettőn egy összetört szív képe
hearts-verified-image-aria-label =
    .aria-label = Egy számítógép, egy mobiltelefon és egy táblagép, mindegyiken egy dobogó szívvel
signin-recovery-code-image-description =
    .aria-label = Rejtett szöveget tartalmazó dokumentum.
signin-totp-code-image-label =
    .aria-label = Egy eszköz egy rejtett 6 számjegyű kóddal.
security-shield-aria-label =
    .aria-label = Az illusztráció egy fiók-helyreállítási kulcsot reprezentál.
recovery-key-image-aria-label =
    .aria-label = Az illusztráció egy fiók-helyreállítási kulcsot reprezentál.
password-image-aria-label =
    .aria-label = Egy jelszó beírását ábrázoló illusztráció.
lightbulb-aria-label =
    .aria-label = A tárolási tipp létrehozását jelképező illusztráció.
email-code-image-aria-label =
    .aria-label = Egy kódot tartalmazó e-mail ábrája.
recovery-phone-image-description =
    .aria-label = Mobileszköz, amely kódot kap SMS-ben.
recovery-phone-code-image-description =
    .aria-label = Mobileszközön kapott kód.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobileszköz SMS lehetőséggel
backup-authentication-codes-image-aria-label =
    .aria-label = Eszközképernyő kódokkal
sync-clouds-image-aria-label =
    .aria-label = Felhők egy szinkronizálási ikonnal
confetti-falling-image-aria-label =
    .aria-label = Animált hulló konfetti
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } ablak egy kör alakú kitűzővel, zöld pipával és „VPN” felirattal, jelezve, hogy a VPN aktív.
sync-devices-image-aria-label =
    .aria-label = Egy asztali böngészőablak és egy mobiltelefon szinkronizál, mellettük a { -brand-firefox } kabalaállata
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox } logó
password-success-image-aria-label =
    .aria-label = Ábra, amely egy sikeres jelszóváltoztatást ábrázol.


inline-recovery-key-setup-signed-in-firefox-2 = Bejelentkezett a { -brand-firefox(case: "illative") } .
inline-recovery-key-setup-create-header = Biztosítsa fiókját
inline-recovery-key-setup-create-subheader = Van egy perce az adatai megvédésére?
inline-recovery-key-setup-info = Hozzon létre egy fiók-helyreállítási kulcsot, hogy helyreállítsa a szinkronizált böngészési adatait, ha elfelejtené a jelszavát.
inline-recovery-key-setup-start-button = Fiók-helyreállítási kulcs létrehozása
inline-recovery-key-setup-later-button = Tegye meg később


input-password-hide = Jelszó elrejtése
input-password-show = Jelszó megjelenítése
input-password-hide-aria-2 = A jelszava jelenleg látható a képernyőn.
input-password-show-aria-2 = A jelszava jelenleg rejtett.
input-password-sr-only-now-visible = A jelszava most már látható a képernyőn.
input-password-sr-only-now-hidden = A jelszava most már rejtett.


input-phone-number-country-list-aria-label = Válasszon országot
input-phone-number-enter-number = Adja meg a telefonszámot
input-phone-number-country-united-states = Egyesült Államok
input-phone-number-country-canada = Kanada


reset-pwd-link-damaged-header = A jelszó-visszaállítási hivatkozás sérült
signin-link-damaged-header = A megerősítő hivatkozás sérült
report-signin-link-damaged-header = Sérült hivatkozás
report-signin-link-damaged-page-title = Sérült bejelentési hivatkozás
reset-pwd-link-damaged-message = A hivatkozásból karakterek hiányoztak, ezt az e-mail kliense ronthatta el. Másolja be a címet körültekintően, és próbálja újra.


link-expired-new-link-button = Új hivatkozás kérése


remember-password-text = Emlékszik a jelszavára?
remember-password-passkey-text = Van jelkulcsa, vagy emlékszik a jelszavára?
remember-password-signin-link = Bejelentkezés


locale-toggle-select-label = Válasszon nyelvet
locale-toggle-browser-default = Böngésző alapértelmezése
error-bad-request = Hibás kérés
error-bad-request-page-title = Hibás kérés


pair-unsupported-hint-heading = Fejezze be a párosítást az alkalmazásban
pair-unsupported-hint-step-close-page = Oldal bezárása
pair-unsupported-hint-step-app-menu = Koppintson az <b>alkalmazásmenüre</b>
pair-unsupported-hint-step-sign-in = <b>Jelentkezzen be</b>, majd olvassa le a kódot
pair-unsupported-hint-learn-more-link = További tudnivalók


password-strength-long-instruction = Válasszon erős jelszót, melyet más oldalakon nem használt. Győződjön meg róla, hogy megfelel a biztonsági követelményeknek:
password-strength-short-instruction = Válasszon erős jelszót:
password-strength-inline-min-length = Legalább 8 karakter
password-strength-inline-not-email = Nem az Ön e-mail-címe
password-strength-inline-not-common = Nem gyakran használt jelszó
password-strength-inline-confirmed-must-match = A megerősítés egyezik az új jelszóval
password-strength-inline-passwords-match = A jelszavak egyeznek


promo-qr-mobile-heading = Az Ön telefonja. Az Ön szabályai.
promo-qr-mobile-heading-treatment-a = Folytassa ott, ahol abbahagyta, bárhol is jár
promo-qr-mobile-heading-treatment-b = A lapjai és még sok más, a telefonján készen
promo-qr-mobile-heading-treatment-c = A böngésző, amelyben megbízik, a telefonján
promo-qr-mobile-heading-treatment-d = Ugyanaz a { -brand-firefox }. Csak más képernyőn.
promo-qr-mobile-heading-treatment-e = Az adatvédelme nem állhat itt meg
promo-qr-mobile-heading-treatment-f = Tartsa meg magának a böngészése még nagyobb részét
promo-qr-mobile-heading-treatment-g = A telefonjának is jót tenne a kevesebb zavaró tényező
promo-qr-mobile-heading-treatment-h = Vigye magával a nyugodtabb böngészés élményét
promo-qr-mobile-description-v2 = Olvassa le a mobilalkalmazás letöltéséhez
promo-qr-mobile-qr-alt =
    .alt = QR-kód a { -brand-firefox } mobilalkalmazás letöltéséhez. A beolvasásához irányítsa a telefonja kameráját a képernyő jobb alsó sarkára.


account-recovery-notification-cta = Létrehozás
account-recovery-notification-header-value = Ne veszítse el adatait, ha elfelejti a jelszavát
account-recovery-notification-header-description = Hozzon létre egy fiók-helyreállítási kulcsot, hogy helyreállítsa a szinkronizált böngészési adatait, ha elfelejtené a jelszavát.
recovery-phone-promo-cta = Helyreállítási telefonszám hozzáadása
recovery-phone-promo-heading = Adjon további védelmet a fiókjának egy helyreállítási telefonszámmal
recovery-phone-promo-description = Mostantól bejelentkezhet egy egyszer használatos jelszóval SMS-ben, ha nem tudja használni a kétlépcsős hitelesítő alkalmazását.
recovery-phone-promo-info-link = Tudjon meg többet a helyreállítás és a SIM-csere kockázatáról
promo-banner-dismiss-button =
    .aria-label = Banner eltüntetése


ready-complete-set-up-instruction = Fejezze be a beállítást az új jelszó megadásával a többi { -brand-firefox(case: "accusative") } használó eszközén.
manage-your-account-button = Saját fiók kezelése
ready-use-service = Most már készen áll a { $serviceName } használatára
ready-use-service-default = Most már készen áll a fiókbeállítások használatára
ready-account-ready = A fiókja elkészült!
ready-continue = Folytatás
sign-in-complete-header = Bejelentkezés megerősítve
sign-up-complete-header = Fiók megerősítve
primary-email-verified-header = Elsődleges e-mail-cím megerősítve
sign-in-complete-page-title = Bejelentkezés megerősítve
sign-up-complete-page-title = Fiók megerősítve
primary-email-verified-page-title = Elsődleges e-mail-cím megerősítve


flow-recovery-key-download-storage-ideas-heading-v2 = Kulcstároló helyek:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappa egy biztonságos eszközön
flow-recovery-key-download-storage-ideas-cloud = Megbízható felhős tároló
flow-recovery-key-download-storage-ideas-print-v2 = Kinyomtatott fizikai másolat
flow-recovery-key-download-storage-ideas-pwd-manager = Jelszókezelő


flow-recovery-key-hint-header-v2 = Tipp hozzáadása, amely segít megtalálni a kulcsát
flow-recovery-key-hint-message-v3 = Ez a tipp segít megjegyezni, hogy hol tárolta a fiók-helyreállítási kulcsot. Meg tudjuk jeleníteni a jelszó-visszaállításkor, hogy helyreállítsuk az adatait.
flow-recovery-key-hint-input-v2 =
    .label = Adjon meg egy tippet (nem kötelező)
flow-recovery-key-hint-cta-text = Befejezés
flow-recovery-key-hint-char-limit-error = A tippnek 255 karakternél rövidebbnek kell lennie.
flow-recovery-key-hint-unsafe-char-error = A tipp nem tartalmazhat nem biztonságos Unicode karaktereket. Csak betűk, számok, írásjelek és szimbólumok engedélyezettek.


password-reset-warning-icon = Figyelmeztetés
password-reset-chevron-expanded = Figyelmeztetés összecsukása
password-reset-chevron-collapsed = Figyelmeztetés kinyitása
password-reset-warning-review-sign-in-options = Tekintse át a bejelentkezési beállításokat a böngészőadatok megtartásához
password-reset-warning-have-key = Van fiók-helyreállítási kulcsa?
password-reset-warning-use-key-link-v2 = Használja a jelszó helyreállítására és a böngésző adatainak megtartására
password-reset-warning-signed-in-device = Még mindig be van jelentkezve egy másik eszközön?
password-reset-warning-signed-in-device-description = A böngészési adatai elérhetők lehetnek. Állítsa vissza a jelszavát, majd jelentkezzen be az eszközön az adatai helyreállításához és a szinkronizálásához.
password-reset-warning-restore-data-link = Ismerje meg, hogyan állíthatja helyre a böngészési adatokat a bejelentkezett eszközről
password-reset-warning-new-device = Új eszközt használ, de nem éri el a régiket?
password-reset-warning-new-device-description = A jelszó visszaállítása után a { -brand-firefox }-kiszolgálók titkosított böngészési adatai nem lesznek elérhetők ezen az eszközön.


alert-bar-close-message = Üzenet bezárása


avatar-your-avatar =
    .alt = Saját profilkép
avatar-default-avatar =
    .alt = Alapértelmezett profilkép


bento-menu-title-3 = { -brand-mozilla } termékek
bento-menu-tagline = A { -brand-mozilla } további termékei, amelyek védik a magánszféráját
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox } asztali böngésző
bento-menu-firefox-mobile = { -brand-firefox } mobilböngésző
bento-menu-made-by-mozilla = A { -brand-mozilla } készítette


connect-another-fx-mobile = Töltse le a { -brand-firefox }ot mobilra vagy táblagépre
connect-another-find-fx-mobile-2 = Keresse meg a { -brand-firefox(case: "accusative") } a { -google-play(case: "inessive") } és az { -app-store(case: "inessive") }.
connect-another-play-store-image-2 =
    .alt = A { -brand-firefox } letöltése a { -google-play(case: "elative") }
connect-another-app-store-image-3 =
    .alt = A { -brand-firefox } letöltése az { -app-store(case: "elative") }


cs-heading = Kapcsolódó szolgáltatások
cs-description = Minden, amit használ, és ahová bejelentkezett.
cs-cannot-refresh =
    Sajnos probléma merült fel a kapcsolódó szolgáltatások
    frissítésekor.
cs-cannot-disconnect = A kliens nem található, a leválasztás sikertelen
cs-logged-out-2 = Kijelentkezett innen: { $service }
cs-refresh-button =
    .title = Kapcsolódó szolgáltatások frissítése
cs-connect-device-button = Csatlakoztasson egy eszközt
cs-missing-device-help = Hiányzó vagy ismétlődő elemek?
cs-disconnect-sync-heading = Leválás a Syncről


cs-disconnect-sync-content-3 =
    Böngészési adatai megmaradnak a(z) <span>{ $device }</span> eszközön,
    de nem szinkronizálódnak a fiókjával.
cs-disconnect-sync-reason-3 = Mi a fő oka a(z) <span>{ $device }</span> eszköz leválasztásának?


cs-disconnect-sync-opt-prefix = Az eszköz:
cs-disconnect-sync-opt-suspicious = Gyanús
cs-disconnect-sync-opt-lost = Elvesztette vagy ellopták
cs-disconnect-sync-opt-old = Régi vagy lecserélte
cs-disconnect-sync-opt-duplicate = Másolat
cs-disconnect-sync-opt-not-say = Inkább nem mondja meg


cs-disconnect-advice-confirm = Rendben, értem
cs-disconnect-lost-advice-heading = Az elveszett vagy ellopott eszköz leválasztva
cs-disconnect-lost-advice-content-3 =
    Mivel az eszközét elvesztette vagy ellopták, ezért hogy biztonságban tartsa az információit, változtassa meg a { -product-mozilla-account }ja
    jelszavát a fiókbeállításokban. Érdemes megkeresni az eszköz gyártójának leírását az adatok távoli törléséről.
cs-disconnect-suspicious-advice-heading = Gyanús eszköz leválasztva
cs-disconnect-suspicious-advice-content-2 =
    Ha a leválasztott eszköz valóban gyanús, akkor hogy biztonságban tartsa az információt, változtassa meg a { -product-mozilla-account }ja
    jelszavát a fiókbeállításokban. Érdemes módosítania az összes, a { -brand-firefox(case: "inessive") } mentett jelszavát is, az about:logins beírásával a címsávba.
cs-sign-out-button = Kijelentkezés


cs-scope-firefox-vpn = A { -brand-firefox } beépített VPN-je


dc-heading = Adatgyűjtés és -felhasználás
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox } böngésző
dc-subheader-content-2 = Engedélyezés, hogy a { -product-mozilla-accounts } műszaki és interakciós adatokat küldjön a { -brand-mozilla(ending: "accented") }nak.
dc-subheader-ff-content = A { -brand-firefox } böngészője műszaki és interakciós adatai beállításainak áttekintéséhez vagy frissítéséhez nyissa meg a { -brand-firefox } beállításait, és navigáljon az Adatvédelem és biztonság oldalra.
dc-opt-out-success-2 = Sikeres leiratkozás. A { -product-mozilla-accounts } nem fog műszaki vagy interakciós adatokat küldeni a { -brand-mozilla(ending: "accented") }nak.
dc-opt-in-success-2 = Köszönjük! Ezen adatok megosztása segít nekünk a { -product-mozilla-accounts } fejlesztésében.
dc-opt-in-out-error-2 = Sajnos probléma merült fel az adatgyűjtési beállítás megváltoztatásakor
dc-learn-more = További tudnivalók


dc-subheader-synced-data = Szinkronizált adatok
dc-synced-data-content = A { -brand-mozilla } kiszolgálóin tárolt szinkronizált adatok törlése. Ez nem törli automatikusan az adatokat az eszközeiről, és nem kapcsolja ki automatikusan a szinkronizálást. Hogy kezelje, hogy mi legyen szinkronizálva ezen az eszközön, <accountSettingsLink>ugorjon a Fiók és szinkronizálás</accountSettingsLink> részhez a { -brand-firefox } beállításaiban.
dc-synced-data-delete-button = Szinkronizált adatok törlése
drop-down-menu-title-2 = { -product-mozilla-account } menü
drop-down-menu-signed-in-as-v2 = Bejelentkezve mint
drop-down-menu-sign-out = Kijelentkezés
drop-down-menu-sign-out-error-2 = Sajnos probléma merült fel a kijelentkezésekor


flow-container-back = Vissza


delete-sync-data-step-1 = 1. / 2 lépés
delete-sync-data-confirm-pwd-heading = Biztonsági okokból adja meg újra a jelszavát
delete-sync-data-confirm-pwd-input-label = Írja be a jelszavát
delete-sync-data-confirm-pwd-submit-button = Folytatás


delete-sync-data-step-2 = 2. / 2 lépés
delete-sync-data-heading = Törli a szinkronizált adatokat?
delete-sync-data-content = Ez a { -brand-mozilla } kiszolgálóiról törli a szinkronizált adatait, nem az eszközeiről. Ha a szinkronizálás be van kapcsolva, akkor az adatai vissza lesznek szinkronizálva a { -brand-mozilla } kiszolgálóira. A szinkronizálás folytatódik, bárhol is legyen bejelentkezve.
delete-sync-data-this-device = { $deviceName } (ezen az eszközön)
delete-sync-data-unknown-device = Ismeretlen eszköz
delete-sync-data-sign-out-heading = Jelentkezzen ki az adatszinkronizálás leállításához
delete-sync-data-sign-out-badge = Kijelentkezés
delete-sync-data-cancel = Mégse
delete-sync-data-delete = Törlés
delete-sync-data-delete-and-sign-out = Törlés és kijelentkezés


flow-recovery-key-confirm-pwd-heading-v2 = Biztonsági okokból adja meg újra a jelszavát
flow-recovery-key-confirm-pwd-input-label = Írja be a jelszavát
flow-recovery-key-confirm-pwd-submit-button = Fiók-helyreállítási kulcs létrehozása
flow-recovery-key-confirm-pwd-submit-button-change-key = Új fiók-helyreállítási kulcs létrehozása


flow-recovery-key-download-heading-v2 = Fiók-helyreállítási kulcs létrehozva – Töltse le és tárolja most
flow-recovery-key-download-info-v2 = Ez a kulcs lehetővé teszi az adatok helyreállítását, ha elfelejti a jelszavát. Töltse le most, és tárolja olyan helyen, amelyre emlékezni fog – később nem fog tudni visszatérni erre az oldalra.
flow-recovery-key-download-next-link-v2 = Folytatás letöltés nélkül


flow-recovery-key-success-alert = Fiók-helyreállítási kulcs létrehozva


flow-recovery-key-info-header = Hozzon létre egy fiók-helyreállítási kulcsot arra az esetre, ha elfelejtené a jelszavát
flow-recovery-key-info-header-change-key = A fiók-helyreállítási kulcs módosítása
flow-recovery-key-info-shield-bullet-point-v2 = Titkosítjuk a böngészési adatokat – a jelszavakat, könyvjelzőket és egyebeket. Nagyszerű az adatvédelem szempontjából, de elvesztheti az adatait, ha elfelejti a jelszavát.
flow-recovery-key-info-key-bullet-point-v2 = Ezért olyan fontos a fiók-helyreállítási kulcs létrehozása – felhasználhatja az adatai visszaszerzésére.
flow-recovery-key-info-cta-text-v3 = Kezdő lépések
flow-recovery-key-info-cancel-link = Mégse


flow-setup-2fa-qr-heading = Csatlakoztassa a hitelesítő alkalmazásához
flow-setup-2a-qr-instruction = <strong>1. lépés:</strong> Olvassa le ezt a QR-kódot bármely hitelesítő alkalmazással, például a Duo vagy a Google Hitelesítő segítségével.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kód a kétlépcsős hitelesítés beállításához. Olvassa le, vagy válassza a „Nem tudja leolvasni a QR kódot?” lehetőséget. hogy helyette egy beállítási titkos kulcsot kapjon.
flow-setup-2fa-cant-scan-qr-button = Nem tudja leolvasni a QR-kódot?
flow-setup-2fa-manual-key-heading = Írja be a kódot kézzel
flow-setup-2fa-manual-key-instruction = <strong>1. lépés:</strong> Írja be ezt a kódot a kiválasztott hitelesítő alkalmazásban.
flow-setup-2fa-scan-qr-instead-button = Inkább leolvassa a QR-kódot?
flow-setup-2fa-more-info-link = Tudjon meg többet a hitelesítő alkalmazásokról
flow-setup-2fa-button = Folytatás
flow-setup-2fa-step-2-instruction = <strong>2. lépés:</strong> Adja meg a hitelesítő alkalmazásból származó kódot.
flow-setup-2fa-input-label = Adja meg a 6 számjegyű kódot
flow-setup-2fa-code-error = Érvénytelen vagy lejárt kód. Ellenőrizze a hitelesítő alkalmazást, és próbálja újra.


flow-setup-2fa-backup-choice-heading = Válasszon helyreállítási módot
flow-setup-2fa-backup-choice-description = Ez lehetővé teszi, hogy bejelentkezzen, ha nem tudja elérni mobileszközét vagy hitelesítő alkalmazását.
flow-setup-2fa-backup-choice-phone-title = Helyreállítási telefonszám
flow-setup-2fa-backup-choice-phone-badge = Legkönnyebb
flow-setup-2fa-backup-choice-phone-info = Kapjon helyreállítási kódot szöveges üzenetben. Jelenleg az Amerikai Egyesült Államokban és Kanadában érhető el.
flow-setup-2fa-backup-choice-code-title = Tartalék hitelesítési kódok
flow-setup-2fa-backup-choice-code-badge = Legbiztonságosabb
flow-setup-2fa-backup-choice-code-info = Egyszeri hitelesítési kódok létrehozása és mentése.
flow-setup-2fa-backup-choice-learn-more-link = Tudjon meg többet a helyreállításról és a SIM-csere kockázatáról


flow-setup-2fa-backup-code-confirm-heading = Adjon meg egy tartalék hitelesítési kódot
flow-setup-2fa-backup-code-confirm-confirm-saved = Egy kód beírásával erősítse meg, hogy elmentette a kódokat. Ezen kódok nélkül lehet, hogy nem fog tudni bejelentkezni, ha nem rendelkezik a hitelesítő alkalmazással.
flow-setup-2fa-backup-code-confirm-code-input = Adja meg a 10 karakteres kódot
flow-setup-2fa-backup-code-confirm-button-finish = Befejezés


flow-setup-2fa-backup-code-dl-heading = Tartalék hitelesítési kódok mentése
flow-setup-2fa-backup-code-dl-save-these-codes = Tartsa ezeket egy olyan helyen, amelyre emlékezni fog. Ha nincs hozzáférése a hitelesítő alkalmazáshoz, akkor meg kell adnia egyet a bejelentkezéshez.
flow-setup-2fa-backup-code-dl-button-continue = Folytatás


flow-setup-2fa-inline-complete-success-banner = Kétlépcsős hitelesítés engedélyezve
flow-setup-2fa-inline-complete-success-banner-description = A csatlakoztatott eszközeinek védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra az új kétlépcsős hitelesítésével.
flow-setup-2fa-inline-complete-backup-code = Tartalék hitelesítési kódok
flow-setup-2fa-inline-complete-backup-phone = Helyreállítási telefonszám
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kód maradt
       *[other] { $count } kód maradt
    }
flow-setup-2fa-inline-complete-backup-code-description = Ez a legbiztonságosabb helyreállítási mód, ha nem tud bejelentkezni mobileszközével vagy hitelesítő alkalmazással.
flow-setup-2fa-inline-complete-backup-phone-description = Ez a legegyszerűbb helyreállítási mód, ha nem tud bejelentkezni a hitelesítő alkalmazással.
flow-setup-2fa-inline-complete-learn-more-link = Hogyan védi ez a fiókját
flow-setup-2fa-inline-complete-continue-button = Tovább erre: { $serviceName }
flow-setup-2fa-prompt-heading = Állítsa be a kétlépcsős hitelesítést
flow-setup-2fa-prompt-description = A(z) { $serviceName } szolgáltatáshoz be kell állítania a kétlépcsős hitelesítést, hogy biztonságban tartsa a fiókját.
flow-setup-2fa-prompt-passkey-success-banner = Sikeresen bejelentkezett a jelkulccsal
flow-setup-2fa-prompt-passkey-description = A(z) { $serviceName } is kétlépcsős hitelesítést igényel a { -product-mozilla-account }jához. A beállítás után már nem lesz rá szüksége, ha jelkulccsal jelentkezik be.
flow-setup-2fa-prompt-use-authenticator-apps = A folytatáshoz <authenticationAppsLink>ezen hitelesítő alkalmazások</authenticationAppsLink> bármelyikét használhatja.
flow-setup-2fa-prompt-continue-button = Folytatás


flow-setup-phone-confirm-code-heading = Adja meg az ellenőrzőkódot
flow-setup-phone-confirm-code-instruction = SMS-ben egy hatjegyű kód lett küldve a <span>{ $phoneNumber }</span> telefonszámra. Ez a kód 5 perc után lejár.
flow-setup-phone-confirm-code-input-label = Adja meg a 6 számjegyű kódot
flow-setup-phone-confirm-code-button = Megerősítés
flow-setup-phone-confirm-code-expired = A kód lejárt?
flow-setup-phone-confirm-code-resend-code-button = Kód újraküldése
flow-setup-phone-confirm-code-resend-code-success = Kód elküldve
flow-setup-phone-confirm-code-success-message-v2 = Helyreállítási telefonszám hozzáadva
flow-change-phone-confirm-code-success-message = A helyreállítási telefonszám megváltozott
flow-setup-phone-submit-number-heading = Ellenőrizze a telefonszámát
flow-setup-phone-verify-number-instruction = Kapni fog egy SMS-t a { -brand-mozilla(ending: "accented") }tól, amely egy kódot tartalmaz a száma ellenőrzéséhez. Ne ossza meg ezt a kódot másokkal.
flow-setup-phone-submit-number-info-message-v2 = A helyreállítási telefonszám csak az Egyesült Államokban és Kanadában érhető el. A VoIP számok és a telefonmaszkok nem ajánlottak.
flow-setup-phone-submit-number-legal = A telefonszám megadásával beleegyezik, hogy tároljuk, de csak fiók-ellenőrzési SMS-eket küldhetünk. Üzenet- és adatforgalmi költségek merülhetnek fel.
flow-setup-phone-submit-number-button = Kód küldése


header-menu-open = Menü bezárása
header-menu-closed = Webhely navigációs menü
header-back-to-top-link =
    .title = Vissza a tetejére
header-back-to-settings-link =
    .title = Vissza a(z) { -product-mozilla-account } beállításaihoz
header-title-2 = { -product-mozilla-account }
header-help = Súgó


la-heading = Összekapcsolt fiókok
la-description = A következő fiókokhoz való hozzáférést engedélyezte.
la-unlink-button = Leválasztás
la-unlink-account-button = Leválasztás
la-set-password-button = Jelszó beállítása
la-unlink-heading = Leválasztás egy harmadik féltől származó fiókról
la-unlink-content-3 = Biztos, hogy leválasztja a fiókját? A fiók leválasztásával nem jelentkezik ki automatikusan a kapcsolódó szolgáltatásokból. Ehhez kézileg kell kijelentkeznie a Kapcsolódó szolgáltatások szakaszban.
la-unlink-content-4 = A fiók leválasztása előtt meg kell adnia egy jelszót. Jelszó nélkül a fiók leválasztása után nincs lehetősége bejelentkezni.
nav-linked-accounts = { la-heading }


modal-close-title = Bezárás
modal-cancel-button = Mégse
modal-default-confirm-button = Megerősítés


modal-mfa-protected-title = Adja meg a megerősítő kódot
modal-mfa-protected-subtitle = Segítsen nekünk megbizonyosodni arról, hogy megváltoztattuk-e a fiókadatait
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Adja meg a(z) <email>{ $email }</email> címre küldött kódot { $expirationTime } percen belül.
       *[other] Adja meg a(z) <email>{ $email }</email> címre küldött kódot { $expirationTime } percen belül.
    }
modal-mfa-protected-input-label = Adja meg a 6 számjegyű kódot
modal-mfa-protected-cancel-button = Mégse
modal-mfa-protected-confirm-button = Megerősítés
modal-mfa-protected-code-expired = A kód lejárt?
modal-mfa-protected-resend-code-link = Új kód elküldése e-mailben.
modal-mfa-protected-clock-skew-error = Az eszköz órája nincs megfelelően beállítva. Javítsa az eszköz dátumát és idejét, majd próbálja újra.


mvs-verify-your-email-2 = Erősítse meg az e-mail-címét
mvs-enter-verification-code-2 = Adja meg a megerősítő kódját
mvs-enter-verification-code-desc-2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött megerősítő kódot.
msv-cancel-button = Mégse
msv-submit-button-2 = Megerősítés


nav-settings = Beállítások
nav-profile = Profil
nav-security = Biztonság
nav-connected-services = Kapcsolódó szolgáltatások
nav-data-collection = Adatgyűjtés és -felhasználás
nav-paid-subs = Előfizetések
nav-email-prefs = E-mail-beállítások


page-2fa-change-title = Kétlépcsős hitelesítés módosítása
page-2fa-change-success = A kétlépcsős hitelesítés frissítve lett
page-2fa-change-success-additional-message = A csatlakoztatott eszközeinek védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra az új kétlépcsős hitelesítésével.
page-2fa-change-totpinfo-error = Hiba történt a kétlépcsős hitelesítő alkalmazás cseréjekor. Próbálja újra később.
page-2fa-change-qr-instruction = <strong>1. lépés:</strong> Olvassa le ezt a QR-kódot bármely hitelesítő alkalmazással, például a Duo vagy a Google Hitelesítő segítségével. Ez egy új kapcsolatot hoz létre, a régi kapcsolatok nem fognak működni.


tfa-backup-codes-page-title = Tartalék hitelesítési kódok
tfa-replace-code-error-3 = Hiba történt a tartalék hitelesítési kódok cseréje során
tfa-create-code-error = Hiba történt a tartalék hitelesítési kódok létrehozásakor
tfa-replace-code-success-alert-4 = A tartalék hitelesítési kódok frissítve
tfa-create-code-success-alert = Tartalék hitelesítési kódok létrehozva
tfa-replace-code-download-description = Tartsa ezeket egy olyan helyen, amelyre emlékezni fog. A régi kódok le lesznek cserélve a következő lépés befejezése után.
tfa-replace-code-confirm-description = Erősítse meg a kódok elmentését az egyik beírásával. A lépés befejeztével a régi tartalék hitelesítési kódok le lesznek tiltva.
tfa-incorrect-recovery-code-1 = Érvénytelen tartalék hitelesítési kód


page-2fa-setup-title = Kétlépcsős hitelesítés
page-2fa-setup-totpinfo-error = Hiba történt a kétlépcsős hitelesítés beállításakor. Próbálja újra később.
page-2fa-setup-incorrect-backup-code-error = Ez a kód nem helyes. Próbálja újra.
page-2fa-setup-success = A kétlépcsős hitelesítés engedélyezve lett
page-2fa-setup-success-additional-message = Az összes csatlakoztatott eszközének védelme érdekében ki kell jelentkeznie mindenhol, ahol ezt a fiókot használja, majd jelentkezzen be újra a kétlépcsős hitelesítéssel.


avatar-page-title =
    .title = Profilkép
avatar-page-add-photo = Fénykép hozzáadása
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Fénykép készítése
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Fénykép eltávolítása
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Fénykép újbóli elkészítése
avatar-page-cancel-button = Mégse
avatar-page-save-button = Mentés
avatar-page-saving-button = Mentés…
avatar-page-zoom-out-button =
    .title = Kicsinyítés
avatar-page-zoom-in-button =
    .title = Nagyítás
avatar-page-rotate-button =
    .title = Forgatás
avatar-page-camera-error = A kamera nem készíthető elő
avatar-page-new-avatar =
    .alt = új profilkép
avatar-page-file-upload-error-3 = Hiba történt a profilkép feltöltésekor
avatar-page-delete-error-3 = Hiba történt a profilkép törlésekor
avatar-page-image-too-large-error-2 = A képfájl mérete túl nagy a feltöltéshez


pw-change-header =
    .title = Jelszó módosítása
pw-8-chars = Legalább 8 karakter
pw-not-email = Nem az Ön e-mail-címe
pw-change-must-match = Az új jelszó megegyezik a megerősítő szöveggel
pw-commonly-used = Nem gyakran használt jelszó
pw-tips = Maradjon biztonságban – ne használja újra a jelszavakat. Nézzen meg további tippeket az <linkExternal>erős jelszavak létrehozásához</linkExternal>.
pw-change-cancel-button = Mégse
pw-change-save-button = Mentés
pw-change-forgot-password-link = Elfelejtette a jelszót?
pw-change-current-password =
    .label = Írja be a jelenlegi jelszavát
pw-change-new-password =
    .label = Írja be az új jelszót
pw-change-confirm-password =
    .label = Erősítse meg az új jelszót
pw-change-success-alert-2 = Jelszó frissítve


pw-create-header =
    .title = Jelszó létrehozása
pw-create-success-alert-2 = Jelszó megadva
pw-create-error-2 = Sajnos probléma merült fel a jelszó megadásakor


delete-account-header =
    .title = Fiók törlése
delete-account-step-1-2 = 1. / 2. lépés
delete-account-step-2-2 = 2. / 2. lépés
delete-account-confirm-title-4 = Előfordulhat, hogy a { -product-mozilla-account }ját a következő { -brand-mozilla } termékekhez vagy szolgáltatásokhoz kapcsolta, amelyek segítségével biztonságban lehet és hatékonyabb lehet az interneten:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = A { -brand-firefox } adatainak szinkronizálása
delete-account-product-firefox-addons = { -brand-firefox } Kiegészítők
delete-account-acknowledge = Erősítse meg ezt a fiókja a törlésével:
delete-account-chk-box-1-v4 =
    .label = Az összes előfizetése lemondásra kerül
delete-account-chk-box-2 =
    .label = Elveszítheti a { -brand-mozilla } termékekben elmentett információkat és szolgáltatásokat
delete-account-chk-box-3 =
    .label = Az ezzel az e-mail címmel történő újraaktiválás nem biztos, hogy visszaállítja a mentett információit
delete-account-chk-box-4 =
    .label = Az addons.mozilla.org-on közzétett kiegészítők és témák törölve lesznek
delete-account-continue-button = Folytatás
delete-account-delete-button-passwordless = Fiók törlése
delete-account-password-input =
    .label = Adja meg a jelszót
delete-account-cancel-button = Mégse
delete-account-delete-button-2 = Törlés


delete-sync-data-page-title = Szinkronizált adatok törlése
delete-sync-data-back-button-title = Vissza a beállításokhoz
delete-sync-data-success = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról.
delete-sync-data-success-still-signed-in = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Az adatok vissza lesznek szinkronizálva onnan, ahol még be van jelentkezve.
delete-sync-data-error = Nem tudtuk törölni a szinkronizált adatait a { -brand-mozilla } kiszolgálóiról. Próbálja újra később.
delete-sync-data-sign-out-error = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Néhány eszközről nem tudtuk kijelentkeztetni. Próbálja újra később.


display-name-page-title =
    .title = Megjelenő név
display-name-input =
    .label = Írja be a megjelenő nevet
submit-display-name = Mentés
cancel-display-name = Mégse
display-name-update-error-2 = Hiba történt a megjelenő név frissítésekor
display-name-success-alert-2 = A megjelenő név frissítve


page-passkey-add-creating-heading = Jelkulcs létrehozása…
page-passkey-add-follow-prompts = Kövesse az eszközén megjelenő utasításokat.
page-passkey-add-cancel = Mégse


page-passkey-add-success = Jelkulcs létrehozva
page-passkey-add-error-system-v2 = Hiba történt a jelkulcs létrehozásakor. Próbálja újra később.


recent-activity-title = Legutóbbi fióktevékenység
recent-activity-show-more-button = Több megjelenítése
recent-activity-account-create-v2 = Fiók létrehozva
recent-activity-account-disable-v2 = Fiók letiltva
recent-activity-account-enable-v2 = Fiók engedélyezve
recent-activity-account-login-v2 = Fiókbejelentkezés kezdeményezve
recent-activity-account-reset-v2 = Jelszó-visszaállítás kezdeményezve
recent-activity-emails-clearBounces-v2 = Az e-mail visszapattanások törölve
recent-activity-account-login-failure = A fiók bejelentkezési kísérlete sikertelen
recent-activity-account-two-factor-added = Kétlépcsős hitelesítés engedélyezve
recent-activity-account-two-factor-requested = Kétlépcsős hitelesítés kérve
recent-activity-account-two-factor-failure = Kétlépcsős hitelesítés sikertelen
recent-activity-account-two-factor-success = Kétlépcsős hitelesítés sikeres
recent-activity-account-two-factor-removed = Kétlépcsős hitelesítés eltávolítva
recent-activity-account-password-reset-requested = A fiók jelszó-visszaállítást kért
recent-activity-account-password-reset-success = A fiókjelszó visszaállítása sikeres
recent-activity-account-recovery-key-added = Fiók-helyreállítási kulcs engedélyezve
recent-activity-account-recovery-key-verification-failure = A fiók-helyreállítási kulcs ellenőrzése sikertelen
recent-activity-account-recovery-key-verification-success = A fiók-helyreállítási kulcs ellenőrzése sikeres
recent-activity-account-recovery-key-removed = Fiók-helyreállítási kulcs eltávolítva
recent-activity-account-password-added = Új jelszó hozzáadva
recent-activity-account-password-changed = A jelszó megváltozott
recent-activity-account-secondary-email-added = Másodlagos e-mail-cím hozzáadva
recent-activity-account-secondary-email-removed = Másodlagos e-mail-cím eltávolítva
recent-activity-account-emails-swapped = Elsődleges és másodlagos e-mail címek felcserélve
recent-activity-session-destroy = Kijelentkezett a munkamenetből
recent-activity-account-recovery-phone-send-code = Helyreállítási telefonszám elküldve
recent-activity-account-recovery-phone-setup-complete = Helyreállítási telefonszám beállítása befejezve
recent-activity-account-recovery-phone-signin-complete = Bejelentkezés a helyreállítási telefonszámmal befejezve
recent-activity-account-recovery-phone-signin-failed = Nem sikerült bejelentkezni a helyreállítási telefonszámmal
recent-activity-account-recovery-phone-removed = Helyreállítási telefonszám eltávolítva
recent-activity-account-recovery-codes-replaced = Helyreállítási kódok lecserélve
recent-activity-account-recovery-codes-created = Helyreállítási kódok létrehozva
recent-activity-account-recovery-codes-signin-complete = Bejelentkezés a helyreállítási kódokkal befejezve
recent-activity-password-reset-otp-sent = Jelszó-visszaállítási megerősítő kód elküldve
recent-activity-password-reset-otp-verified = Jelszó-visszaállítási megerősítő kód ellenőrizve
recent-activity-must-reset-password = Jelszó-visszaállítás szükséges
recent-activity-account-recovery-phone-replace-complete = Helyreállítási telefonszám lecserélve
recent-activity-account-recovery-phone-replace-failure = A helyreállítási telefonszámcseréje nem sikerült
recent-activity-account-two-factor-replace-success = Kétlépcsős hitelesítés lecserélve
recent-activity-account-two-factor-replace-failure = A kétlépcsős hitelesítés cseréje sikertelen
recent-activity-account-recovery-phone-setup-failed = A helyreállítási telefonszám beállítása sikertelen
recent-activity-account-recovery-phone-reset-password-complete = Helyreállítási telefonszámmal történő jelszó-visszaállítás befejezve
recent-activity-account-recovery-phone-reset-password-failed = Helyreállítási telefonszámmal történő jelszó-visszaállítás sikertelen
recent-activity-account-mfa-otp-sent = Fiókmódosítási engedély kérve
recent-activity-account-mfa-otp-verified = Fiókmódosítás engedélyezve
recent-activity-account-mfa-otp-failed = A fiókmódosítás engedélyezése sikertelen
recent-activity-account-passkey-registration-success = Jelkulcs hozzáadva
recent-activity-account-passkey-registration-failure = A jelkulcs regisztrációja sikertelen
recent-activity-account-passkey-removed = Jelkulcs eltávolítva
recent-activity-account-passkey-authentication-success = Jelkulccsal történő bejelentkezés befejezve
recent-activity-account-passkey-authentication-failure = Nem sikerült bejelentkezni a jelkulccsal
recent-activity-account-passwordless-login-otp-sent = Jelszó nélküli bejelentkezési kód elküldve
recent-activity-account-passwordless-login-otp-failed = A jelszó nélküli bejelentkezési kóddal történő bejelentkezés sikertelen
recent-activity-account-passwordless-login-otp-verified = Jelszó nélküli bejelentkezési kód ellenőrizve
recent-activity-account-passwordless-registration-complete = Jelszó nélküli fiókregisztráció befejezve
recent-activity-account-recovery-codes-set = Helyreállítási kódok beállítva
recent-activity-account-passkey-wrap-created = A jelkulcs engedélyezve a szinkronizáláshoz
recent-activity-account-passkey-wrap-creation-failure = A jelkulcsos szinkronizálás beállítása sikertelen
recent-activity-account-passkey-wrap-deleted = A jelkulcs-szinkronizálás hozzáférése eltávolítva
recent-activity-account-passkey-wrap-deletion-failure = Nem sikerült a jelkulcs-szinkronizálási hozzáférés eltávolítása
recent-activity-account-passkey-wrap-invalidated = A jelkulcsos szinkronizálás hozzáférése eltávolítva a jelszó-visszaállítás után
recent-activity-unknown = Egyéb fióktevékenység


recovery-key-create-page-title = Fiók-helyreállítási kulcs
recovery-key-create-back-button-title = Vissza a beállításokhoz


recovery-phone-remove-header = Helyreállítási telefonszám eltávolítása
settings-recovery-phone-remove-info = Ez eltávolítja a(z) <strong>{ $formattedFullPhoneNumber }</strong> telefonszámot helyreállítási telefonszámként.
settings-recovery-phone-remove-recommend = Javasoljuk, hogy tartsa meg ezt a módszert, mert könnyebb, mint a tartalék hitelesítési kódok elmentése.
settings-recovery-phone-remove-recovery-methods = Ha törli, győződjön meg róla, hogy megvannak-e még az elmentett tartalék hitelesítési kódjai. <linkExternal>Helyreállítási módok összehasonlítása</linkExternal>
settings-recovery-phone-remove-button = Telefonszám eltávolítása
settings-recovery-phone-remove-cancel = Mégse
settings-recovery-phone-remove-success = Helyreállítási telefonszám eltávolítva


page-setup-recovery-phone-heading = Helyreállítási telefonszám hozzáadása
page-change-recovery-phone = Helyreállítási telefonszám módosítása
page-setup-recovery-phone-back-button-title = Vissza a beállításokhoz
page-setup-recovery-phone-step2-back-button-title = Telefonszám módosítása


add-secondary-email-step-1 = 1. / 2. lépés
add-secondary-email-error-2 = Hiba történt az e-mail létrehozásakor
add-secondary-email-page-title =
    .title = Másodlagos e-mail
add-secondary-email-enter-address =
    .label = Adja meg az e-mail-címet
add-secondary-email-cancel-button = Mégse
add-secondary-email-save-button = Mentés
add-secondary-email-mask = Az e-mail-maszkok nem használhatók másodlagos e-mail-címként


add-secondary-email-step-2 = 2. / 2. lépés
verify-secondary-email-page-title =
    .title = Másodlagos e-mail
verify-secondary-email-verification-code-2 =
    .label = Adja meg a megerősítő kódját
verify-secondary-email-cancel-button = Mégse
verify-secondary-email-verify-button-2 = Megerősítés
verify-secondary-email-please-enter-code-2 = Adja meg 5 percen belül a(z) <strong>{ $email }</strong> címre küldött megerősítő kódot.
verify-secondary-email-success-alert-2 = A(z) { $email } sikeresen hozzáadva
verify-secondary-email-resend-code-button = Megerősítő kód újraküldése


delete-account-link = Fiók törlése
inactive-update-status-success-alert = Sikeresen bejelentkezett. A { -product-mozilla-account }ja és adatai aktívak maradnak.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Találja meg, hol kerülnek ki a személyes adatai, és vegye kezébe az irányítást
product-promo-monitor-cta = Ingyenes vizsgálat kérése
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Fedezze fel az anonim böngészés és védelem további rétegét.
product-promo-vpn-cta = { -product-mozilla-vpn-short } beszerzése


profile-heading = Profil
profile-picture =
    .header = Kép
profile-display-name =
    .header = Megjelenő név
profile-primary-email =
    .header = Elsődleges e-mail


progress-bar-aria-label-v2 = { $currentStep }. / { $numberOfSteps } lépés.


security-heading = Biztonság
security-password =
    .header = Jelszó
security-password-created-date = Létrehozva: { $date }
security-not-set = Nincs beállítva
security-action-create = Létrehozás
security-set-password = Állítson be jelszót a szinkronizáláshoz és bizonyos fiókbiztonsági funkciók használatához.
security-recent-activity-link = Legutóbbi fióktevékenységek megtekintése
signout-sync-header = A munkamenet lejárt
signout-sync-session-expired = Elnézést, hiba történt. Jelentkezzen ki a böngésző menüjéből, és próbálja újra.
signout-sync-page-title = A munkamenet lejárt


tfa-row-backup-codes-title = Tartalék hitelesítési kódok
tfa-row-backup-codes-not-available = Nem érhetők el kódok
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kód maradt
       *[other] { $numCodesAvailable } kód maradt
    }
tfa-row-backup-codes-get-new-cta-v2 = Új kódok létrehozása
tfa-row-backup-codes-add-cta = Hozzáadás
tfa-row-backup-codes-description-2 = Ez a legbiztonságosabb helyreállítási mód, ha nem tudja használni a mobileszközét vagy a hitelesítő alkalmazást.
tfa-row-backup-phone-title-v2 = Helyreállítási telefonszám
tfa-row-backup-phone-not-available-v2 = Nincs telefonszám hozzáadva
tfa-row-backup-phone-change-cta = Módosítás
tfa-row-backup-phone-add-cta = Hozzáadás
tfa-row-backup-phone-delete-button = Eltávolítás
tfa-row-backup-phone-delete-title-v2 = Helyreállítási telefonszám eltávolítása
tfa-row-backup-phone-delete-restriction-v2 = Ha el akarja távolítani a helyreállítási telefonszámát, adjon hozzá tartalék hitelesítési kódokat vagy először kapcsolja ki a kétlépcsős hitelesítést, hogy elkerülje azt, hogy kizárja magát a fiókjából.
tfa-row-backup-phone-description-v2 = Ez a legkönnyebb helyreállítási mód, ha nem tudja használni a hitelesítő alkalmazást.
tfa-row-backup-phone-sim-swap-risk-link = Tudjon meg többet a SIM-csere kockázatáról
passkey-sub-row-created-date = Létrehozva: { $createdDate }
passkey-sub-row-last-used-date = Utoljára használva: { $lastUsedDate }
passkey-sub-row-delete-title = Jelkulcs törlése
passkey-sub-row-delete-label = { $nickname } törlése
passkey-sub-row-remove-button = Eltávolítás
passkey-delete-modal-heading = Törli a jelkulcsot?
passkey-delete-modal-content-v3 = Ez a jelkulcs el lesz távolítva a fiókjából. Be kell jelentkeznie egy jelszóval, egy másik jelkulccsal vagy egy összekapcsolt fiókkal.
passkey-delete-modal-cancel-button = Mégse
passkey-delete-modal-confirm-button = Jelkulcs törlése
passkey-delete-success = Jelkulcs törölve
passkey-delete-error = Hiba történt a jelkulcs törlésekor. Próbálja újra néhány perc múlva.
passkey-sub-row-rename-title = Jelkulcs átnevezése
passkey-sub-row-rename-label = { $nickname } átnevezése
passkey-rename-modal-heading = Jelkulcs átnevezése
passkey-rename-modal-description = Adjon meg egy új nevet ennek a jelkulcsnak.
passkey-rename-input-label = Jelkulcs neve
passkey-rename-save-button = Mentés
passkey-rename-cancel-button = Mégse
passkey-rename-error-empty = Adjon meg egy nevet ennek a jelkulcsnak
passkey-rename-error-too-long = A névnek 256 karakternél rövidebbnek kell lennie.
passkey-rename-error-invalid = Csak betűk, számok, írásjelek és szimbólumok engedélyezettek.
passkey-rename-error-duplicate = Már létezik ilyen nevű jelkulcs
passkey-rename-success = Jelszó átnevezve
passkey-rename-error = Hiba történt a jelkulcs átnevezésekor. Próbálja újra néhány perc múlva.


switch-turn-off = Kikapcsolás
switch-turn-on = Bekapcsolás
switch-submitting = Beküldés…
switch-is-on = be
switch-is-off = ki


row-defaults-action-add = Hozzáadás
row-defaults-action-change = Módosítás
row-defaults-action-disable = Letiltás
row-defaults-status = Nincs


passkey-row-header = Jelkulcsok
passkey-row-enabled = Engedélyezve
passkey-row-not-set = Nincs beállítva
passkey-row-action-create = Létrehozás
passkey-row-action-create-label = Jelkulcs létrehozása
passkey-row-description = Tegye könnyebbé és biztonságosabbá a bejelentkezést a telefonjával vagy más támogatott eszközével, hogy belépjen a fiókjába.
passkey-row-info-link-2 = További tudnivalók
passkey-row-max-limit-banner =
    { $count ->
        [one] Használta mind a(z) { $count } jelkulcsot. Töröljön egy jelkulcsot, hogy újat hozhasson létre.
       *[other] Használta mind a(z) { $count } jelkulcsot. Töröljön egy jelkulcsot, hogy újat hozhasson létre.
    }
passkey-row-max-limit-disabled-reason = Elérte a jelkulcsok maximális számát.


rk-header-1 = Fiók-helyreállítási kulcs
rk-enabled = Engedélyezve
rk-not-set = Nincs beállítva
rk-action-create = Létrehozás
rk-action-change-button = Módosítás
rk-action-remove = Eltávolítás
rk-key-removed-2 = Fiók-helyreállítási kulcs eltávolítva
rk-cannot-remove-key = A fiók-helyreállítási kulcsot nem sikerült eltávolítani.
rk-refresh-key-1 = Fiók-helyreállítási kulcs frissítése
rk-content-explain = Állítsa vissza adatait, ha elfelejtette jelszavát.
rk-cannot-verify-session-4 = Sajnos probléma merült fel a munkamenet megerősítésekor
rk-remove-modal-heading-1 = Eltávolítja a fiók-helyreállítási kulcsot?
rk-remove-modal-content-1 =
    Ha visszaállítja jelszavát, akkor nem fogja tudni használni
    a fiók-helyreállítási kulcsot az adatai eléréséhez. Ezt a műveletet nem lehet visszavonni.
rk-remove-error-2 = A fiók-helyreállítási kulcsot nem sikerült eltávolítani
unit-row-recovery-key-delete-icon-button-title = Fiók-helyreállítási kulcs törlése


se-heading = Másodlagos e-mail
    .header = Másodlagos e-mail
se-cannot-refresh-email = Sajnos probléma merült fel az e-mail frissítésekor.
se-cannot-resend-code-3 = Sajnos probléma merült fel a megerősítő kód újraküldésekor
se-set-primary-successful-2 = A(z) { $email } az elsődleges e-mail-címe
se-set-primary-error-2 = Sajnos probléma merült fel az elsődleges e-mail-cím megváltoztatásakor
se-delete-email-successful-2 = A(z) { $email } sikeresen törölve
se-delete-email-error-2 = Sajnos probléma merült fel az e-mail-cím törlésekor
se-verify-session-3 = A művelet végrehajtásához meg kell erősítenie a jelenlegi munkamenetet
se-verify-session-error-3 = Sajnos probléma merült fel a munkamenet megerősítésekor
se-remove-email =
    .title = E-mail-cím eltávolítása
se-refresh-email =
    .title = E-mail-cím frissítése
se-unverified-2 = nem megerősített
se-resend-code-2 =
    Megerősítés szükséges. <button>Küldje újra a megerősítő kódot</button>,
    ha nincs a beérkezett levelek vagy a levélszemét mappában.
se-make-primary = Elsődlegessé tétel
se-default-content = Érje el a fiókját, ha nem tud bejelentkezni az elsődleges e-mail-fiókjába.
se-content-note-1 =
    Megjegyzés: a másodlagos e-mail-címe nem fogja visszaállítani az
    adatait – ahhoz <a>fiók-helyreállítási kulcs</a> szükséges.
se-secondary-email-none = Nincs


tfa-row-header = Kétlépcsős hitelesítés
tfa-row-enabled = Engedélyezve
tfa-row-disabled-status = Letiltva
tfa-row-action-add = Hozzáadás
tfa-row-action-disable = Letiltás
tfa-row-action-change = Módosítás
tfa-row-button-refresh =
    .title = Kétlépcsős hitelesítés frissítése
tfa-row-cannot-refresh =
    Sajnos probléma merült fel a kétlépéses hitelesítés
    frissítésekor.
tfa-row-enabled-description = Fiókját kétlépcsős hitelesítés védi. Meg kell adnia egy egyszer használatos jelkódot a hitelesítő alkalmazásból, amikor bejelentkezik a { -product-mozilla-account }jába.
tfa-row-enabled-info-link = Hogyan védi ez a fiókját
tfa-row-disabled-description-v2 = Segítsen biztonságban tartani fiókját azzal, hogy a bejelentkezés második lépéseként egy harmadik féltől származó hitelesítő alkalmazást használ.
tfa-row-cannot-verify-session-4 = Sajnos probléma merült fel a munkamenet megerősítésekor
tfa-row-disable-modal-heading = Letiltja a kétlépcsős hitelesítést?
tfa-row-disable-modal-confirm = Letiltás
tfa-row-disable-modal-explain-1 =
    Ezt a műveletet nem fogja tudni visszavonni. Arra is van
    lehetősége, hogy <linkExternal>lecserélje a tartalék hitelesítési kódjait</linkExternal>.
tfa-row-disabled-2 = Kétlépcsős hitelesítés letiltva
tfa-row-cannot-disable-2 = A kétlépcsős hitelesítést nem lehetett letiltani
tfa-row-verify-session-info = A kétlépcsős hitelesítés beállításához meg kell erősítenie a jelenlegi munkamenetet


terms-privacy-agreement-intro-3 = A továbblépéssel elfogadja a következőket:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Szolgáltatási feltételek</termsLink> és <privacyLink>Adatvédelmi nyilatkozat</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts }: <mozillaAccountsTos>Szolgáltatási feltételek</mozillaAccountsTos> és<mozillaAccountsPrivacy>Adatvédelmi nyilatkozat</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = A folytatással elfogadja a <mozillaAccountsTos>Szolgáltatási feltételeket</mozillaAccountsTos> és az <mozillaAccountsPrivacy>Adatvédelmi nyilatkozatot</mozillaAccountsPrivacy>.


third-party-auth-options-or = Vagy
continue-with-google-button = Folytatás a { -brand-google }-lel
continue-with-apple-button = Folytatás az { -brand-apple }-lel


auth-error-102 = Ismeretlen fiók
auth-error-103 = Helytelen jelszó
auth-error-105-2 = Érvénytelen megerősítő kód!
auth-error-110 = Érvénytelen token
auth-error-114-generic = Túl sokszor próbálkozott. Próbálja újra később.
auth-error-114 = Túl sokszor próbálkozott. Próbálja újra { $retryAfter }.
auth-error-125 = A kérés biztonsági okokból blokkolva lett
auth-error-129-2 = Érvénytelen telefonszámot adott meg. Ellenőrizze, és próbálja újra.
auth-error-138-2 = Meg nem erősített munkamenet
auth-error-139 = A másodlagos e-mail-címnek különböznie kell a fiók e-mail-címétől
auth-error-144 = Ezt az e-mail-címet egy másik fiók foglalta le. Próbálja újra később, vagy adjon meg egy másik e-mail-címet.
auth-error-155 = A TOTP token nem található
auth-error-156 = Nem található tartalék hitelesítési kód
auth-error-159 = Érvénytelen fiók-helyreállítási kulcs
auth-error-183-2 = Érvénytelen vagy lejárt megerősítő kód
auth-error-202 = A funkció nem engedélyezett
auth-error-203 = A rendszer nem érhető el, próbálja újra később
auth-error-206 = Nem hozható létre jelszó, mert már be van állítva egy
auth-error-214 = A helyreállítási telefonszám már létezik
auth-error-215 = A helyreállítási telefonszám nem létezik
auth-error-216 = Az SMS-ek korlátja elérve
auth-error-218 = Nem távolítható el a helyreállítási telefonszám, hiányoznak a tartalék hitelesítési kódok.
auth-error-219 = Ez a telefonszám túl sok fiókkal lett regisztrálva. Próbálkozzon egy másik számmal.
auth-error-224 = A jelkulcs nem található
auth-error-225 = A jelkulcs már regisztrálva van
auth-error-226 = A jelkulcsok korlátja elérve
auth-error-227 = A jelkulcsos hitelesítés sikertelen
auth-error-228 = A jelkulcs regisztrációja sikertelen
auth-error-233 = Jelkulcs létrehozásához állítson be képernyőzárat, PIN-kódot, ujjlenyomat- vagy arcfelismerést az eszközén, vagy egy biztonsági kulcsot. Ezután próbálja újra.
auth-error-238 = A jelkulcs kihívása sikertelen
auth-error-239 = Sajnáljuk, nem tudtuk törölni a fiókját. Próbálja újra, vagy lépjen kapcsolatba az ügyfélszolgálattal, ha a probléma továbbra is fennáll.
auth-error-240 = Ez a fiók le lett tiltva
auth-error-999 = Nem várt hiba
auth-error-1001 = Bejelentkezési kísérlet megszakítva
auth-error-1002 = A munkamenet lejárt. Jelentkezzen be a folytatáshoz.
auth-error-1003 = A helyi tároló vagy a sütik továbbra is le vannak tiltva
auth-error-1008 = Az új jelszónak különbözőnek kell lennie
auth-error-1010 = Érvényes jelszó szükséges
auth-error-1011 = Érvényes e-mail-cím szükséges
auth-error-1018 = A megerősítő e-mail visszapattant. Talán elgépelte az e-mail-címét?
auth-error-1020 = Elírta az e-mail-címet? A firefox.com nem érvényes levelezőszolgáltatás.
auth-error-1031 = A regisztrációhoz meg kell adnia az életkorát
auth-error-1032 = A regisztrációhoz érvényes életkort kell megadnia
auth-error-1054 = Érvénytelen kétlépcsős hitelesítési kód
auth-error-1056 = Érvénytelen tartalék hitelesítési kód
auth-error-1062 = Érvénytelen átirányítás
auth-error-1064 = Elírta az e-mail-címet? A(z) { $domain } nem érvényes levelezőszolgáltatás.
auth-error-1066 = Az e-mail-maszkok nem használhatók fiók létrehozásához.
auth-error-1067 = Elírta az e-mail-címet?
recovery-phone-number-ending-digits = { $lastFourPhoneNumber } végű szám
oauth-error-1000 = Hiba történt. Zárja be ezt a lapot, és próbálja újra.


passkey-registration-error-not-allowed = A jelkulcs beállítása sikertelen vagy nem érhető el. Próbálja újra, vagy válasszon másik módszert.
passkey-registration-error-not-allowed-existing = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Vagy az eszköz már regisztrálva lett, vagy a telepítési folyamat megszakításra került.
passkey-registration-error-timeout = A jelkulcsbeállítás meg lett szakítva. Próbálja újra.
passkey-registration-canceled-v2 = A jelkulcsbeállítás túllépte az időkorlátot vagy meg lett szakítva.
passkey-registration-canceled-link = További tudnivalók
passkey-registration-error-not-supported-v2 = A böngészője vagy az eszköze nem támogatja a jelkulcsokat.
passkey-registration-error-not-supported-link = További tudnivalók
passkey-registration-error-could-not-complete = A jelkulcs beállítása nem fejezhető be. Próbálkozzon másik módszerrel vagy eszközzel.
passkey-registration-error-could-not-complete-link = További tudnivalók
passkey-registration-error-security = Ezen az oldalon nem állíthatók be jelkulcsok. Használja a biztonságos webhelyet, és próbálja újra.
passkey-registration-error-invalid-state = Ez a jelkulcs már regisztrálva van. Használja a bejelentkezéshez, vagy adjon hozzá másik jelkulcsot.
passkey-registration-error-not-readable = Nem tudtuk elérni a hitelesítőt. Próbálja újra, vagy válasszon másik módszert.
passkey-registration-error-constraint = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Próbálkozzon másik módszerrel vagy eszközzel.
passkey-registration-error-unexpected = A jelkulcs beállítása sikertelen. Próbálja újra, vagy válasszon másik módszert.
passkey-authentication-trouble-heading = Nem sikerült jelkulccsal bejelentkezni
passkey-authentication-trouble-description = Próbálja újra, vagy használjon másik bejelentkezési lehetőséget.
passkey-authentication-trouble-link = Jelkulcsok használata
passkey-authentication-error-not-allowed = A jelkulccsal történő bejelentkezés sikertelen vagy nem érhető el. Próbálja újra, vagy válasszon másik módszert.
passkey-authentication-error-not-allowed-existing = A jelkulcsbeállítás nem érhető el ennél az eszköznél. Próbálja újra, vagy válasszon másik módszert.
passkey-authentication-error-timeout = A jelkulcskérés túllépte az időkorlátot. Próbálja újra.
passkey-authentication-error-timeout-v2 = A jelkulcsos bejelentkezés túllépte az időkorlátot. Próbálja újra.
passkey-authentication-error-not-supported-v2 = A böngészője vagy az eszköze nem támogatja a jelkulcsokat.
passkey-authentication-error-security = Ezen az oldalon nem használhatók jelkulcsok. Ellenőrizze, hogy a megfelelő biztonságos webhelyen jár-e, és próbálja újra.
passkey-authentication-error-invalid-state = Hiba történt a jelkulcsával. Próbálja újra, vagy használjon másik bejelentkezési módszert.
passkey-authentication-error-not-readable = Nem tudtuk elérni a hitelesítőt. Próbálja újra, vagy használjon másik bejelentkezési módszert.
passkey-authentication-error-unexpected = Hiba történt. Próbálja újra, vagy válasszon másik bejelentkezési módszert.
passkey-authentication-error-not-found = A jelkulcs nem ismerhető fel. Használjon másik bejelentkezési módot.


connect-another-device-signed-in-header = Bejelentkezett a { -brand-firefox(case: "illative") }
connect-another-device-email-confirmed-banner = E-mail-cím megerősítve
connect-another-device-signin-confirmed-banner = Bejelentkezés megerősítve
connect-another-device-signin-to-complete-message = Jelentkezzen be ebbe a { -brand-firefox(case: "illative") } a beállítás befejezéséhez
connect-another-device-signin-link = Bejelentkezés
connect-another-device-still-adding-devices-message = Még ad hozzá eszközöket? Jelentkezzen be a { -brand-firefox(case: "illative") } egy másik eszközről a beállítás befejezéséhez
connect-another-device-signin-another-device-to-complete-message = Jelentkezzen be a { -brand-firefox(case: "illative") } egy másik eszközről a beállítás befejezéséhez
connect-another-device-get-data-on-another-device-message = Szeretné átvinni lapjait, könyvjelzőit és jelszavait egy másik eszközre?
connect-another-device-cad-link = Másik eszköz csatlakoztatása
connect-another-device-not-now-link = Most nem
connect-another-device-android-complete-setup-message = Jelentkezzen be a { -brand-firefox } for Androidba a beállítás befejezéséhez
connect-another-device-ios-complete-setup-message = Jelentkezzen be a { -brand-firefox } for iOS-be a beállítás befejezéséhez
connect-another-device-page-title = Másik eszköz csatlakoztatása


cookies-disabled-header = Helyi tároló és sütik szükségesek
cookies-disabled-enable-prompt-2 = Kérjük, engedélyezze a sütiket és a helyi tárolást a böngészőjében, hogy elérje a { -product-mozilla-account }ját. Ezzel lehetővé válik olyan funkciók, mint az adatok megjegyzése a munkamenetek között.
cookies-disabled-button-try-again = Újrapróbálkozás
cookies-disabled-learn-more = További tudnivalók
cookies-disabled-page-title = Sütik és helyi tárhely szükséges


index-page-title = Jelentkezzen be vagy hozzon létre egy fiókot
index-header = Adja meg az e-mail-címét
index-sync-header = Tovább a { -product-mozilla-account }jához
index-sync-subheader = Szinkronizálja jelszavait, lapjait és könyvjelzőit mindenütt, ahol { -brand-firefox(case: "accusative") } használ.
index-relay-header = Hozzon létre egy e-mail-maszkot
index-relay-subheader = Adja meg azt az e-mail-címet, ahová a maszkolt e-mail-címből érkező leveleket továbbítani szeretné.
index-subheader-with-servicename = Tovább erre: { $serviceName }
index-subheader-default = Folytatás a fiókbeállításokhoz
index-cta = Regisztráljon vagy jelentkezzen be
index-account-info = Egy { -product-mozilla-account } a { -brand-mozilla } további adatvédelmi termékeihez is hozzáférést biztosít.
index-email-input =
    .label = Adja meg az e-mail-címét
index-account-delete-success = Fiók sikeresen törölve
index-delete-sync-data-success = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról.
index-delete-sync-data-success-still-signed-in = A szinkronizált adatai törölve lettek a { -brand-mozilla } kiszolgálóiról. Az adatok vissza lesznek szinkronizálva onnan, ahol még be van jelentkezve.
index-email-bounced = A megerősítő e-mail visszapattant. Talán elgépelte az e-mail-címét?


inline-passwordless-sync-setup-page-title = Legközelebb kihagyja a jelszót?
inline-passwordless-sync-setup-success-banner-v2 = Bejelentkezett, és a szinkronizálás be van kapcsolva
inline-passwordless-sync-setup-heading = Legközelebb kihagyja a jelszót?
inline-passwordless-sync-setup-description = Használja ezt a jelkulcsot a gyorsabb bejelentkezéshez.
inline-passwordless-sync-setup-enable-button = Jelkulcs engedélyezése
inline-passwordless-sync-setup-enabling = Engedélyezés…
inline-passwordless-sync-setup-not-now-button = Most nem
inline-passwordless-sync-setup-success-alert-v2 = Ez a jelkulcs engedélyezve van a szinkronizálásba való bejelentkezéshez
inline-passwordless-sync-setup-error-cancelled = A jelszó megerősítése nem fejeződött be
inline-passwordless-sync-setup-error-cancelled-description = Erősítse meg a jelkulcsával, hogy legközelebb kihagyja a jelszót.
inline-passwordless-sync-setup-error-generic-v2 = Nem tudtuk engedélyezni ezt a jelkulcsot a szinkronizálásba való bejelentkezésnél. Legközelebb szüksége lesz a jelszavára.


inline-recovery-key-setup-create-error = Hoppá! Nem tudtuk létrehozni a fiók-helyreállítási kulcsát. Próbálja újra később.
inline-recovery-key-setup-recovery-created = Fiók-helyreállítási kulcs létrehozva
inline-recovery-key-setup-download-header = Biztosítsa fiókját
inline-recovery-key-setup-download-subheader = Töltse le és tegye el most
inline-recovery-key-setup-download-info = Tárolja Olyan helyen ezt a kulcsot, amelyre emlékezni fog – később nem fog tudni visszatérni erre az oldalra.
inline-recovery-key-setup-hint-header = Biztonsági javaslat
inline-recovery-key-setup-create-page-title = Fiók-helyreállítási kulcs létrehozása
inline-recovery-key-setup-download-page-title = Fiók-helyreállítási kulcs letöltése
inline-recovery-key-setup-hint-page-title = Helyreállítási kulcs tippjének hozzáadása
inline-recovery-setup-choice-page-title = Válasszon helyreállítási módot
inline-recovery-setup-download-codes-page-title = Tartalék kódok mentése
inline-recovery-setup-confirm-code-page-title = Tartalék kód megerősítése
inline-recovery-setup-phone-number-page-title = Helyreállítási telefonszám hozzáadása
inline-recovery-setup-phone-code-page-title = Helyreállítási telefonszám megerősítése
inline-recovery-setup-complete-page-title = Kétlépcsős hitelesítés bekapcsolva


inline-totp-setup-cancel-setup-button = Beállítás megszakítása
inline-totp-setup-continue-button = Folytatás
inline-totp-setup-add-security-link = Adjon egy biztonsági réteget a fiókjához az <authenticationAppsLink>ezen hitelesítő alkalmazások</authenticationAppsLink> egyikéből származó hitelesítési kódok megkövetelésével.
inline-totp-setup-enable-two-step-authentication-default-header-2 = Engedélyezze a kétlépcsős hitelesítést, <span>a fiókbeállításokhoz való továbblépéshez</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Engedélyezze a kétlépcsős hitelesítést <span>a következőhöz való továbblépéshez: { $serviceName }</span>
inline-totp-setup-ready-button = Kész
inline-totp-setup-show-qr-custom-service-header-2 = Olvassa le a hitelesítési kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = Adja meg kézileg a kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = Olvassa le a hitelesítési kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
inline-totp-setup-no-qr-default-service-header-2 = Adja meg kézileg a kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
inline-totp-setup-enter-key-or-use-qr-instructions = Írja be ezt a titkos kulcsot a hitelesítő alkalmazásba. <toggleToQRButton>Inkább beolvassa a QR-kódot?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = Olvassa be a QR-kódot a hitelesítő alkalmazásában, és adja meg az általa biztosított hitelesítési kódot. <toggleToManualModeButton>Nem tudja leolvasni a kódot?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = Ha kész, megkezdi az Ön hitelesítési kódjainak előállítását.
inline-totp-setup-security-code-placeholder = Hitelesítési kód
inline-totp-setup-code-required-error = Hitelesítési kód szükséges
tfa-qr-code-alt = Használja a(z) { $code } kódot a kétlépcsős hitelesítés beállításához a támogatott alkalmazásokban.
inline-totp-setup-page-title = Kétlépcsős hitelesítés
inline-totp-setup-intro-page-title = Kétlépcsős hitelesítés beállítása
inline-totp-setup-enrol-page-title = Hitelesítő alkalmazás csatlakoztatása


page-not-found-heading = Az oldal nem található
page-not-found-description = A kért oldal nem található. Értesítést kaptunk, és kijavítunk minden, esetleg hibás hivatkozást.
page-not-found-home-button = Kezdőlap
page-not-found-page-title = Az oldal nem található


pair-auth-allow-heading-text = Most jelentkezett be a { -brand-firefox }ba?
pair-auth-allow-confirm-button = Igen, jóváhagyom az eszközt
pair-auth-allow-refuse-device-link = Ha nem Ön volt az, <a>változtassa meg jelszavát</a>
pair-auth-allow-page-title = { -brand-firefox } bejelentkezés jóváhagyása


pair-auth-complete-heading = Eszköz csatlakoztatva
pair-auth-complete-now-syncing-device-text = Most már szinkronizál a következővel: { $deviceFamily } a következőn: { $deviceOS }
pair-auth-complete-sync-benefits-text = Mostantól az összes eszközén elérheti nyitott lapjait, jelszavait és könyvjelzőit.
pair-auth-complete-see-tabs-button = Lapok megtekintése más szinkronizált eszközökről
pair-auth-complete-manage-devices-link = Eszközök kezelése


pair-auth-complete-send-tab-heading = Készen áll néhány lap küldésére
pair-auth-complete-send-tab-device-connected = A { $deviceFamily } for { $deviceOS } kapcsolódik.
pair-auth-complete-send-tab-benefits = A megnyitott lapokat, jelszavakat és könyvjelzőket azonnal átküldheti az eszközök között.
pair-auth-complete-page-title = Eszköz csatlakoztatva
pair-auth-complete-send-tab-page-title = Készen áll a lapok küldésére


auth-totp-heading-w-default-service = Adja meg a hitelesítési kódot <span>a fiókbeállításokhoz való továbblépéshez</span>
auth-totp-heading-w-custom-service = Adja meg a hitelesítési kódot <span>a következőhöz való továbblépéshez: { $serviceName }</span>
auth-totp-instruction = Nyissa meg a hitelesítő alkalmazását, és adja meg az általa adott hitelesítési kódot.
auth-totp-input-label = Adja meg a 6 számjegyű kódot
auth-totp-confirm-button = Megerősítés
auth-totp-code-required-error = Hitelesítési kód szükséges
auth-totp-page-title = Párosítás kétlépcsős hitelesítéssel


pair-wait-for-supp-heading-text = Most jóváhagyás szükséges <span>a másik eszközéről</span>
pair-wait-for-supp-page-title = Jóváhagyás a másik eszközén


pair-failure-header-v2 = Nem sikerült az eszközpárosítás
pair-failure-message-v2 = A telepítés nem fejezhető be. Jelentkezzen be az e-mail-címével.
pair-failure-try-again-link = Újrapróbálkozás
pair-failure-page-title = Nem sikerült az eszközpárosítás


pair-sync-header = Szinkronizálja a { -brand-firefox(case: "accusative") } a telefonján vagy táblagépén
pair-cad-header-v2 = Másik eszköz csatlakoztatása
pair-already-have-firefox-paragraph = Már van { -brand-firefox } a telefonján vagy a táblagépén?
pair-sync-your-device-button = Szinkronizálja az eszközét
pair-or-download-subheader = Vagy töltse le
pair-scan-to-download-message = Olvassa be a { -brand-firefox } mobilra történő letöltéséhez, vagy küldjön magának egy <linkExternal>letöltési hivatkozást</linkExternal>.
pair-not-now-button = Most nem
pair-take-your-data-message = Vigye el lapjait, könyvjelzőit és jelszavait bárhová, ahol { -brand-firefox(case: "accusative") } használ.
pair-get-started-button = Kezdő lépések
pair-qr-code-aria-label = QR-kód


pair-choice-subheader = Szinkronizálja a { -brand-firefox }-élményét
pair-choice-description = Tekintse meg a mentett jelszavait, lapjait, böngészési előzményeit és egyebeit – az összes eszközén.
pair-choice-header-send-tab = Töltse le vagy nyissa meg a { -brand-firefox }ot azon az eszközön, ahová a lapokat szeretné küldeni
pair-choice-legend = Válasszon egy lehetőséget a folytatáshoz:
pair-choice-has-mobile-title = Már van mobilos { -brand-firefox }om
pair-choice-has-mobile-description = Indítsa el a szinkronizálást most, ha már rendelkezik { -brand-firefox }szal a mobileszközén.
pair-choice-needs-mobile-title = Nincs mobilos { -brand-firefox }om
pair-choice-needs-mobile-description = Töltse le a { -brand-firefox }ot a mobileszközére, majd indítsa el a szinkronizálást.
pair-choice-continue-button = Folytatás
pair-signed-in-successfully = Sikeresen bejelentkezett!
pair-account-created-now-syncing = Fiók létrehozva. Most már szinkronizál.
pair-password-created-now-syncing = Jelszó létrehozva. Most már szinkronizál.


pair-download-subheader = { -brand-firefox } letöltése mobilra
pair-download-description = A { -brand-firefox } telefonján vagy táblagépén történő szinkronizálásához először le kell töltenie a mobilos { -brand-firefox }ot. Így teheti:
pair-download-step-scan-qr = <b>{ $stepNumber }. lépés</b>: Töltse le a { -brand-firefox }ot úgy, hogy leolvassa ezt a QR-kódot a mobileszköze kamerájával:
pair-download-step-continue-sync = <b>{ $stepNumber }. lépés</b>: Válassza a „Tovább a szinkronizáláshoz” lehetőséget, hogy szinkronizálja a { -brand-firefox }-élményét a mobileszközén.
pair-continue-to-sync-button = Tovább a szinkronizáláshoz
pair-choice-page-title = Másik eszköz csatlakoztatása
pair-choice-send-tab-page-title = Lapok küldése másik eszközre
pair-download-page-title = { -brand-firefox } letöltése mobilra


pair-success-header-2 = Eszköz csatlakoztatva
pair-success-message-2 = A párosítás sikeres volt.
pair-success-tab-close-message = A { -brand-firefox } automatikusan bezárja ezt a lapot.
pair-success-page-title = Eszköz csatlakoztatva


pair-supp-allow-heading-text = Párosítás megerősítése<span> a következővel: { $email }</span>
pair-supp-allow-confirm-button = Párosítás megerősítése
pair-supp-allow-cancel-link = Mégse
pair-supp-allow-page-title = Párosítás megerősítése


pair-wait-for-auth-heading-text = Most jóváhagyás szükséges <span>a másik eszközéről</span>
pair-wait-for-auth-page-title = Jóváhagyás a másik eszközén


pair-unsupported-header = Párosítás egy alkalmazás segítségével
pair-unsupported-message = Használta a rendszerkamerát? Párosítania kell egy { -brand-firefox } alkalmazásból.
pair-unsupported-oops-header = Hoppá! Úgy tűnik, hogy nem { -brand-firefox }ot használ.
pair-unsupported-switch-to-firefox = Váltson a { -brand-firefox }ra, és nyissa meg ezt az oldalt egy másik eszköz csatlakoztatásához.
pair-unsupported-oops-mobile = Hoppá! Úgy tűnik, hogy nem a { -brand-firefox }ot használja.
pair-unsupported-connecting-mobile-header-v2 = A mobileszköze összekapcsolása a { -product-mozilla-account }jával
pair-unsupported-connecting-mobile-instructions-v2 = Nyissa meg a { -brand-firefox }ot a számítógépén, keresse fel a <b>firefox.com/pair</b> oldalt, és kövesse a képernyőn megjelenő utasításokat a mobileszköz csatlakoztatásához.
pair-unsupported-learn-more-link-v2 = További tudnivalók
pair-unsupported-desktop-firefox-fallback-header-v2 = Hoppá, hiba történt.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zárja be ezt a lapot, és próbálja újra.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } szükséges
pair-unsupported-system-camera-page-title = Párosítás egy alkalmazás segítségével
pair-unsupported-mobile-page-title = Mobileszköz csatlakoztatása
pair-unsupported-desktop-firefox-fallback-page-title = Hiba történt


pair2-authority-approve-sign-in-heading = Jóváhagyja a bejelentkezést?
pair2-authority-approve-sign-in-confirm-button = Igen, a bejelentkezés jóváhagyása
pair2-authority-approve-sign-in-change-password = Nem Ön az? <changePassword>Változtassa meg a jelszavát</changePassword>
pair2-authority-approve-sign-in-page-title = Bejelentkezés jóváhagyása


pair2-authority-continue-on-mobile-heading = Folytatás a mobileszközén
pair2-authority-continue-on-mobile-description = Kövesse a lépéseket a telefonján vagy táblagépén.
pair2-authority-continue-on-mobile-cancel-button = Mégse
pair2-authority-continue-on-mobile-page-title = Folytatás a mobileszközén


pair2-authority-download-firefox-heading = A { -brand-firefox } megnyitása a szinkronizáláshoz
pair2-authority-download-firefox-instruction-v2 = Az eszközök közti szinkronizálás beállításához nyissa meg a { -brand-firefox } böngészőt ezen az eszközön, és keresse fel a <b>firefox.com/pair</b> oldalt.
pair2-authority-download-firefox-cta = A { -brand-firefox } letöltése
pair2-authority-download-firefox-page-title = A { -brand-firefox } megnyitása a szinkronizáláshoz


pair2-authority-scan-qr-heading = Olvassa le a mobileszköze csatlakoztatásához
pair2-authority-scan-qr-instruction = Olvassa le a QR-kódot telefonjával vagy táblagépével, és szinkronizálja a { -brand-firefox } könyvjelzőit, lapjait és egyebeit.
pair2-authority-scan-qr-code-aria-label = QR-kód a mobileszköz csatlakoztatásához
pair2-authority-scan-qr-other-ways-link = A bejelentkezés egyéb módjai
pair2-authority-scan-qr-skip-button = Kihagyás
pair2-authority-scan-qr-page-title = Leolvasás a mobileszköze csatlakoztatásához


pair2-authority-sync-success-heading-v2 = Az eszköze csatlakoztatva van
pair2-authority-sync-success-description-v2 = A szinkronizálás folyamatban. Eltarthat egy ideig, amíg megjelennek a szinkronizált adatok. Nyugodtan böngésszen.
pair2-authority-sync-success-sync-settings-button-v2 = Szinkronizálási beállítások kezelése
pair2-authority-sync-success-page-title = Eszköz csatlakoztatva


pair2-authority-timeout-and-cancel-timeout-heading = Még mindig csatlakoztatni szeretne egy eszközt?
pair2-authority-timeout-and-cancel-timeout-description = Úgy tűnik, túlléptük az időkorlátot. Próbálja újra, ha továbbra is csatlakoztatni szeretné mobileszközét, és szinkronizálni szeretné a { -brand-firefox } adatait:.
pair2-authority-timeout-and-cancel-cancelled-heading = Megszakítva
pair2-authority-timeout-and-cancel-canceled-description = Ha meggondolja magát, vagy egy másik eszközt szeretne csatlakoztatni, próbálja újra.
pair2-authority-timeout-and-cancel-try-again-button = Újrapróbálkozás
pair2-authority-timeout-and-cancel-sync-settings-button = Szinkronizálási beállítások
pair2-authority-timeout-and-cancel-timeout-page-title = A kapcsolat időtúllépés miatt megszakadt.
pair2-authority-timeout-and-cancel-cancelled-page-title = Párosítás megszakítva


pair2-supplicant-approve-sign-in-heading = Még egy utolsó lépés a szinkronizáláshoz
pair2-supplicant-approve-sign-in-instruction = Hagyja jóvá a bejelentkezést a számítógépén.
pair2-supplicant-approve-sign-in-cancel-button = Mégse
pair2-supplicant-approve-sign-in-page-title = Még egy utolsó lépés a szinkronizáláshoz


pair2-supplicant-connect-this-device-heading = Összekapcsolja ezt az eszközt a fiókjával?
pair2-supplicant-connect-this-device-connect-button = Kapcsolódás
pair2-supplicant-connect-this-device-cancel-button = Mégse
pair2-supplicant-connect-this-device-page-title = Eszköz csatlakoztatása


pair2-supplicant-download-firefox-heading-v2 = Nyissa meg a { -brand-firefox }ot ezen az eszközön
pair2-supplicant-download-firefox-description-v2 = Töltse le a { -brand-firefox }ot, és szinkronizálja a könyvjelzőket, az előzményeket és egyebeket az eszközök között.
pair2-supplicant-download-firefox-continue-button = Folytatás a { -brand-firefox }ban
pair2-supplicant-download-firefox-opening-button = A { -brand-firefox } megnyitása…
pair2-supplicant-download-firefox-download-button = A { -brand-firefox } letöltése
pair2-supplicant-download-firefox-have-firefox-button = Már van { -brand-firefox }om
pair2-supplicant-download-firefox-learn-more-link = További tudnivalók
pair2-supplicant-download-firefox-page-title = A { -brand-firefox } megnyitása ezen az eszközön


pair2-supplicant-connect-hint-page-title = Párosítás befejezése az alkalmazásban


pair2-supplicant-ready-to-scan-heading = Eszköz csatlakoztatása
pair2-supplicant-ready-to-scan-instruction = Nyissa meg a { -brand-firefox }ot a számítógépén, lépjen a <b>firefox.com/pair</b> oldalra, és kövesse a képernyőn megjelenő utasításokat a mobileszköze csatlakoztatásához.
pair2-supplicant-ready-to-scan-learn-more-link = További tudnivalók
pair2-supplicant-ready-to-scan-page-title = Leolvasásra kész


pair2-supplicant-sync-success-heading = Az eszköze csatlakoztatva van
pair2-supplicant-sync-success-description-v2 = A szinkronizálás folyamatban. Eltarthat egy ideig, amíg megjelennek a szinkronizált adatok. Nyugodtan böngésszen.
pair2-supplicant-sync-success-page-title = Eszköz csatlakoztatva


pair2-supplicant-timeout-and-cancel-timeout-heading = Úgy tűnik, túlléptük az időkorlátot
pair2-supplicant-timeout-and-cancel-timeout-description = A mobileszköz csatlakoztatásához és a { -brand-firefox } adatainak szinkronizálásához keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén.
pair2-supplicant-timeout-and-cancel-cancelled-heading = Megszakítva
pair2-supplicant-timeout-and-cancel-canceled-description = Eszköz csatlakoztatásához keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén.
pair2-supplicant-timeout-and-cancel-signed-in-heading = Ez az eszköz már be van jelentkezve
pair2-supplicant-timeout-and-cancel-signed-in-description = Az asztali fiókjához való csatlakozáshoz jelentkezzen ki a { -brand-firefox }ból ezen az eszközön, majd keresse fel a <b>firefox.com/pair</b> oldalt a számítógépén a bejelentkezés befejezéséhez.
pair2-supplicant-timeout-and-cancel-timeout-page-title = A kapcsolat időtúllépés miatt megszakadt
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Párosítás megszakítva
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Az eszköz már be van jelentkezve


permissions-heading = A(z) { $serviceName } hozzáférést kér a következőhöz:
permissions-label-email = E-mail-cím
permissions-label-display-name = Megjelenítendő név
permissions-label-avatar = Fiók képe
permissions-continue-button = Folytatás
permissions-cancel-button = Mégse
permissions-page-title = Engedélyek áttekintése


force-password-change-heading = Változtassa meg a jelszavát
force-password-change-info = Gyanús viselkedést észleltünk a { -product-mozilla-account }jánál. Fiókja védelme érdekében hozzon létre egy új jelszót. Ezzel a jelszóval újra bejelentkezhet a { -product-mozilla-account }ja összes szolgáltatásába.
force-password-change-data-info = A szinkronizált előzmények, könyvjelzők, bejelentkezések és egyéb személyes adatok nem vesznek el.
force-password-change-page-title = Jelszó megváltoztatása


service-welcome-signup-success-banner = A { -product-mozilla-account } megerősítve
service-welcome-signin-success-banner = Sikeresen bejelentkezett!
service-welcome-vpn-heading = Következő: A VPN bekapcsolása
service-welcome-vpn-description = Még egy lépés a böngészője adatvédelmének megerősítéséhez. Ugorjon a nyitott panelre, és kapcsolja be.
service-welcome-vpn-page-title = VPN bekapcsolása


set-password-heading-v2 = Jelszó létrehozása a szinkronizáláshoz
set-password-info-v2 = Ez titkosítja az adatait. Különböznie kell a { -brand-google } vagy { -brand-apple }-fiókjához tartozó jelszavától.


set-password-passwordless-info = Ez a jelszó titkosítja és biztonságban tartja a szinkronizált adatait.
set-password-page-title = Jelszó létrehozása a szinkronizáláshoz


third-party-auth-callback-message = Kis türelmet, át lesz irányítva az engedélyezett alkalmazáshoz.


account-recovery-confirm-key-heading = Adja meg a fiók-helyreállítási kulcsát
account-recovery-confirm-key-instruction = Ez a kulcs helyreállítja a titkosított böngészési adatait, mint a jelszavak és a könyvjelzők, a { -brand-firefox } kiszolgálóiról.
account-recovery-confirm-key-input-label =
    .label = Adja meg a 32 karakteres fiók-helyreállítási kulcsát
account-recovery-confirm-key-hint = A tárolási emlékeztető:
account-recovery-confirm-key-button-2 = Folytatás
account-recovery-lost-recovery-key-link-2 = Nem találja a fiók-helyreállítási kulcsát?
account-recovery-confirm-key-page-title = Jelszó visszaállítása helyreállítási kulccsal


complete-reset-pw-header-v2 = Új jelszó létrehozása
complete-reset-password-success-alert = Jelszó megadva
complete-reset-password-error-alert = Sajnos probléma merült fel a jelszó megadásakor
complete-reset-pw-recovery-key-link = Fiók-helyreállítási kulcs használata
reset-password-complete-banner-heading = A mesterjelszó törölve
reset-password-complete-banner-message = Ne felejtsen el egy új fiók-helyreállítási kulcsot előállítani a { -product-mozilla-account } beállításaiban, hogy megakadályozza a jövőbeli bejelentkezési problémákat.
complete-reset-password-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
complete-reset-password-page-title = Új jelszó létrehozása
confirm-backup-code-reset-password-input-label = Adja meg a 10 karakteres kódot
confirm-backup-code-reset-password-confirm-button = Megerősítés
confirm-backup-code-reset-password-subheader = Adjon meg egy tartalék hitelesítési kódot
confirm-backup-code-reset-password-instruction = Adja meg a kétlépcsős hitelesítés beállításakor mentett egyszer használatos kódok egyikét.
confirm-backup-code-reset-password-locked-out-link = Kizárta magát?
confirm-backup-code-reset-password-page-title = Jelszó visszaállítása egy tartalék kóddal


confirm-reset-password-with-code-heading = Ellenőrizze a leveleit
confirm-reset-password-with-code-instruction = Elküldtünk egy megerősítő kódot a következő címre: <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = Adja meg a 8 számjegyű kódot 10 percen belül
confirm-reset-password-otp-submit-button = Folytatás
confirm-reset-password-otp-resend-code-button = Kód újraküldése
confirm-reset-password-otp-different-account-link = Másik fiók használata
confirm-reset-password-with-code-page-title = Ellenőrizze az e-mailjeit, hogy visszaállítsa a jelszavát


confirm-totp-reset-password-header = Jelszó visszaállítása
confirm-totp-reset-password-subheader-v2 = Adja meg a kétlépcsős hitelesítési kódot
confirm-totp-reset-password-instruction-v2 = Ellenőrizze a <strong>hitelesítő alkalmazását</strong>, hogy visszaállítsa a jelszavát.
confirm-totp-reset-password-trouble-code = Nem tudja beírni a kódot?
confirm-totp-reset-password-confirm-button = Megerősítés
confirm-totp-reset-password-input-label-v2 = Adja meg a 6 számjegyű kódot
confirm-totp-reset-password-use-different-account = Másik fiók használata
confirm-totp-reset-password-page-title = Jelszó visszaállítása kétlépcsős hitelesítéssel


password-reset-flow-heading = Jelszó visszaállítása
password-reset-forgot-heading = Elfelejtette a jelszavát?
password-reset-alternatives-body = <signInLink>Próbáljon meg bejelentkezni a { -brand-google }, az { -brand-apple } vagy egy jelkulcs használatával.</signInLink> Vagy adja meg az e-mail-címét, és küldünk egy kódot, amellyel visszaállíthatja a jelszavát.
password-reset-email-input =
    .label = Adja meg az e-mail-címét
password-reset-submit-button-2 = Folytatás
password-reset-data-recovery-warning = A jelszó visszaállítása befolyásolhatja, hogy visszaállíthatja-e a szinkronizált böngészőadatokat. <learnMoreLink>További tudnivalók</learnMoreLink>
password-reset-flow-page-title = Jelszó visszaállítása


reset-password-complete-header = A jelszó vissza lett állítva
reset-password-confirmed-cta = Tovább erre: { $serviceName }
reset-password-confirmed-page-title = Jelszó-visszaállítás kész


password-reset-recovery-method-header = Jelszó visszaállítása
password-reset-recovery-method-subheader = Válasszon helyreállítási módot
password-reset-recovery-method-details = A helyreállítási módok segítségével meggyőződünk arról, hogy Ön az.
password-reset-recovery-method-phone = Helyreállítási telefonszám
password-reset-recovery-method-code = Tartalék hitelesítési kódok
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kód maradt
       *[other] { $numBackupCodes } kód maradt
    }
password-reset-recovery-method-send-code-error-heading = Hiba történt a kód helyreállítási telefonra küldésekor
password-reset-recovery-method-send-code-error-description = Próbálja meg később, vagy használja a tartalék hitelesítési kódjait.
password-reset-recovery-method-page-title = Jelszó visszaállítása helyreállítási módszerrel


reset-password-recovery-phone-flow-heading = Jelszó visszaállítása
reset-password-recovery-phone-heading = Adja meg a helyreállítási kódot
reset-password-recovery-phone-instruction-v3 = SMS-ben egy 6 számjegyű kód lett küldve a(z) <span>{ $lastFourPhoneDigits }</span> végű telefonszámra. Ez a kód 5 perc után lejár. Ne ossza meg ezt a kódot másokkal.
reset-password-recovery-phone-input-label = Adja meg a 6 számjegyű kódot
reset-password-recovery-phone-code-submit-button = Megerősítés
reset-password-recovery-phone-resend-code-button = Kód újraküldése
reset-password-recovery-phone-resend-success = Kód elküldve
reset-password-recovery-phone-locked-out-link = Kizárta magát?
reset-password-recovery-phone-send-code-error-heading = Hiba történt a kód küldésekor
reset-password-recovery-phone-code-verification-error-heading = Hiba történt a kód ellenőrzésekor
reset-password-recovery-phone-general-error-description = Próbálja meg újra később.
reset-password-recovery-phone-invalid-code-error-description = A kód érvénytelen vagy lejárt.
reset-password-recovery-phone-invalid-code-error-link = Inkább tartalék hitelesítési kódokat használ?
reset-password-recovery-phone-page-title = Jelszó visszaállítása a helyreállítási telefonszámmal
reset-password-with-recovery-key-verified-page-title = Jelszó sikeresen visszaállítva
reset-password-complete-new-password-saved = Új jelszó elmentve!
reset-password-complete-recovery-key-created = Új fiók-helyreállítási kulcs létrehozva. Töltse le és tárolja most.
reset-password-complete-recovery-key-download-info =
    Ez a kulcs elengedhetetlen az adat-helyreállításhoz,
    ha elfelejti a jelszavát. <b>Töltse le és tárolja biztonságosan most,
    mert később nem fogja tudni újra elérni ezt az oldalt.</b>
reset-password-with-recovery-key-verified-hint-page-title = Helyreállítási kulcs tippjének hozzáadása


server-error-heading = 500-as hiba
server-error-description = Ó jaj, valami hiba történt. Értesítést kaptunk, és elkezdünk a javításon dolgozni.
server-error-home-button = Kezdőlap
server-error-page-title = Kiszolgálóhiba


error-label = Hiba:
validating-signin = Bejelentkezés ellenőrzése…
complete-signin-error-header = Megerősítési hiba
signin-link-expired-header = A megerősítő hivatkozás lejárt
signin-link-expired-message-2 = A hivatkozás, amelyre kattintott, lejárt, vagy már használták.
complete-signin-error-page-title = Hiba a bejelentkezés megerősítésekor
complete-signin-validating-page-title = Bejelentkezés megerősítése


signin-password-page-title = Írja be a jelszavát
signin-cached-page-title = Bejelentkezés
signin-alternative-auth-page-title = Válasszon bejelentkezési módot
signin-password-needed-header-2 = Adja meg a <span>{ -product-mozilla-account }</span> jelszavát
signin-button-start-syncing = Szinkronizálás indítása
signin-subheader-without-logo-with-servicename = Tovább erre: { $serviceName }
signin-subheader-without-logo-default = Folytatás a fiókbeállításokhoz
signin-button = Bejelentkezés
signin-header = Bejelentkezés
signin-use-a-different-account-link = Másik fiók használata
signin-forgot-password-link = Elfelejtette a jelszót?
signin-password-button-label = Jelszó
signin-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
signin-code-expired-error = A kód lejárt. Jelentkezzen be újra.
signin-recovery-error = Hiba történt. Jelentkezzen be újra.
signin-account-locked-banner-heading = Jelszó visszaállítása
signin-account-locked-banner-description = Fiókját zároltuk, hogy biztonságban legyen a gyanús tevékenységektől.
signin-account-locked-banner-link = A bejelentkezéshez állítsa vissza a jelszavát


report-signin-link-damaged-body = A hivatkozásból karakterek hiányoztak, ezt az e-mail-kliense ronthatta el. Másolja be a címet körültekintően, és próbálja újra.
report-signin-header = Jelenti a jogosulatlan bejelentkezést?
report-signin-body = Levelet kapott arról, hogy megpróbáltak hozzáférni a fiókjához. Szeretné gyanúsnak jelenteni ezt a tevékenységet?
report-signin-submit-button = Tevékenység jelentése
report-signin-support-link = Miért történik ez?
report-signin-error = Elnézést, hiba történt a jelentés beküldésekor.
report-signin-page-title = Jogosulatlan bejelentkezés jelentése
signin-bounced-header = Sajnáljuk. A fiókját zároltuk.
signin-bounced-message = A megerősítő e-mail elküldésre került ide: { $email }, de az visszatért, így zároltuk a fiókját, hogy megvédjük a { -brand-firefox(case: "inessive") } tárolt adatait.
signin-bounced-help = Ha ez egy érvényes e-mail-cím, <linkExternal>tudassa velünk</linkExternal>, és segítünk feloldani a fiókját.
signin-bounced-create-new-account = Már nem az Öné az e-mail-cím? Hozzon létre új fiókot
back = Vissza
signin-bounced-page-title = Fiók zárolva


signin-passkey-fallback-header = Bejelentkezés befejezése
signin-passkey-fallback-heading = Adja meg a jelszavát a szinkronizáláshoz
signin-passkey-fallback-body = Hogy adatait biztonságban tartsa, meg kell adnia a jelszavát, amikor ezt a jelkulcsot használja.
signin-passkey-fallback-password-label = Jelszó
signin-passkey-fallback-continue = Folytatás
signin-passkey-fallback-forgot-password-link = Elfelejtette a jelszót?
signin-passkey-fallback-no-prf-heading = Jelszó szükséges ezen az eszközön
signin-passkey-fallback-no-prf-description = Ez a böngésző vagy eszköz nem használhatja a jelkulcsot, hogy magától jelentkezzen be a szinkronizáláshoz.
signin-passkey-fallback-unwrap-failed-heading = A jelkulcs nem tudta feloldani a szinkronizálást
signin-passkey-fallback-unwrap-failed-description = Valami hiba történt, így most szüksége lesz a jelszavára.
signin-passkey-fallback-wrap-unusable-link = További tudnivalók
signin-passkey-fallback-page-title = Jelszó megadása a szinkronizáláshoz


signin-passwordless-code-heading = Adja meg a megerősítő kódot
signin-passwordless-code-subheading = A bejelentkezés csak egy lépésből áll, ha ezt a kódot használja.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Adja meg { $expirationMinutes } percen belül a(z) <email>{ $email }</email> címre küldött kódot.
       *[other] Adja meg { $expirationMinutes } percen belül a(z) <email>{ $email }</email> címre küldött kódot.
    }
signin-passwordless-code-input-label-v2 = Adja meg a 6 számjegyű kódot
signin-passwordless-code-confirm-button = Megerősítés
signin-passwordless-code-required-error = Megerősítési kód szükséges
signin-passwordless-code-expired = A kód lejárt?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
signin-passwordless-code-resend-link = Új kód elküldése e-mailben.
signin-passwordless-code-resend-error = Hiba történt. Nem sikerült új kódot küldeni.
signin-passwordless-code-other-account-link = Másik fiók használata


signup-passwordless-code-subheading = A regisztráció csak egy lépésből áll, ha ezt a kódot használja.


signin-passwordless-totp-required = A kétlépcsős hitelesítés engedélyezve van a fiókjában. Jelentkezzen be a jelszavával.
signin-passwordless-code-page-title = Bejelentkezés e-mailben kapott kóddal
signup-passwordless-code-page-title = Regisztráció e-mailben kapott kóddal


signin-recovery-method-header = Bejelentkezés
signin-recovery-method-subheader = Válasszon helyreállítási módot
signin-recovery-method-details = A helyreállítási módok segítségével meggyőződünk arról, hogy Ön az.
signin-recovery-method-phone = Helyreállítási telefonszám
signin-recovery-method-code-v2 = Tartalék hitelesítési kódok
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kód maradt
       *[other] { $numBackupCodes } kód maradt
    }
signin-recovery-method-send-code-error-heading = Hiba történt a kód helyreállítási telefonra küldésekor
signin-recovery-method-send-code-error-description = Próbálja meg később, vagy használja a tartalék hitelesítési kódjait.
signin-recovery-method-page-title = Bejelentkezés helyreállítási móddal


signin-recovery-code-heading = Bejelentkezés
signin-recovery-code-sub-heading = Adjon meg egy tartalék hitelesítési kódot
signin-recovery-code-instruction-v3 = Adja meg a kétlépcsős hitelesítés beállításakor mentett egyszer használatos kódok egyikét.
signin-recovery-code-input-label-v2 = Adja meg a 10 karakteres kódot
signin-recovery-code-confirm-button = Megerősítés
signin-recovery-code-phone-link = Helyreállítási telefonszám használata
signin-recovery-code-support-link = Kizárta magát?
signin-recovery-code-required-error = Tartalék hitelesítési kód szükséges
signin-recovery-code-use-phone-failure = Hiba történt a kód helyreállítási telefonra küldésekor
signin-recovery-code-use-phone-failure-description = Próbálja meg újra később.
signin-recovery-code-page-title = Bejelentkezés biztonsági kóddal


signin-recovery-phone-flow-heading = Bejelentkezés
signin-recovery-phone-heading = Adja meg a helyreállítási kódot
signin-recovery-phone-instruction-v3 = SMS-ben egy hatjegyű kód lett küldve a(z) <span>{ $lastFourPhoneDigits }</span> végű telefonszámra. Ez a kód 5 perc után lejár. Ne ossza meg ezt a kódot másokkal.
signin-recovery-phone-input-label = Adja meg a 6 számjegyű kódot
signin-recovery-phone-code-submit-button = Megerősítés
signin-recovery-phone-resend-code-button = Kód újraküldése
signin-recovery-phone-resend-success = Kód elküldve
signin-recovery-phone-locked-out-link = Kizárta magát?
signin-recovery-phone-send-code-error-heading = Hiba történt a kód küldésekor
signin-recovery-phone-code-verification-error-heading = Hiba történt a kód ellenőrzésekor
signin-recovery-phone-general-error-description = Próbálja meg újra később.
signin-recovery-phone-invalid-code-error-description = A kód érvénytelen vagy lejárt.
signin-recovery-phone-invalid-code-error-link = Inkább tartalék hitelesítési kódokat használ?
signin-recovery-phone-success-message = Sikeresen bejelentkezett. Korlátozások merülhetnek fel, ha újra használja a helyreállítási telefonszámát.
signin-recovery-phone-page-title = Bejelentkezés helyreállítási telefonszámmal


signin-reported-header = Köszönjük az éberségét
signin-reported-message = Értesítette csapatunkat. Az ilyen jelentések segítenek kivédeni a behatolókat.
signin-reported-page-title = Bejelentkezés jelentve


signin-token-code-heading-2 = Adja meg a megerősítő kódot<span> a { -product-mozilla-account }</span> számára
signin-token-code-instruction-v2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött kódot.
signin-token-code-input-label-v2 = Adja meg a 6 számjegyű kódot
signin-token-code-confirm-button = Megerősítés
signin-token-code-code-expired = A kód lejárt?
signin-token-code-resend-code-link = Új kód elküldése e-mailben.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
signin-token-code-required-error = Megerősítési kód szükséges
signin-token-code-resend-error = Hiba történt. Nem sikerült új kódot küldeni.
signin-token-code-instruction-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
signin-token-code-page-title = Bejelentkezés megerősítése e-mailben kapott kóddal


signin-totp-code-header = Bejelentkezés
signin-totp-code-subheader-v2 = Adja meg a kétlépcsős hitelesítési kódot
signin-totp-code-instruction-v4 = Ellenőrizze a <strong>hitelesítő alkalmazását</strong>, hogy megerősítse bejelentkezését.
signin-totp-code-input-label-v4 = Adja meg a 6 számjegyű kódot
signin-totp-code-aal-banner-header = Miért kérjük, hogy hitelesítsen?
signin-totp-code-aal-banner-content = Beállította a kétlépcsős hitelesítést a fiókjában, de még nem jelentkezett be kóddal ezen az eszközön.
signin-totp-code-aal-sign-out = Jelentkezzen ki ezen az eszközön
signin-totp-code-aal-sign-out-error = Sajnos probléma merült fel a kijelentkezésekor
signin-totp-code-confirm-button = Megerősítés
signin-totp-code-other-account-link = Másik fiók használata
signin-totp-code-recovery-code-link = Nem tudja beírni a kódot?
signin-totp-code-required-error = Hitelesítési kód szükséges
signin-totp-code-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
signin-totp-code-page-title = Bejelentkezés kétlépcsős hitelesítéssel


signin-unblock-header = Bejelentkezés engedélyezése
signin-unblock-body = Ellenőrizze a leveleit, hogy megérkezett-e az ide küldött engedélyezési kód: { $email }.
signin-unblock-code-input = Adja meg az engedélyezési kódot
signin-unblock-submit-button = Folytatás
signin-unblock-code-required-error = Engedélyezési kód szükséges
signin-unblock-code-incorrect-length = Az engedélyezési kódnak 8 karakterből kell állnia
signin-unblock-code-incorrect-format-2 = Az engedélyezési kód csak betűket és/vagy számokat tartalmazhat
signin-unblock-resend-code-button = Nincs a beérkezett vagy a levélszemét mappában? Újraküldés
signin-unblock-support-link = Miért történik ez?
signin-unblock-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.
signin-unblock-page-title = Bejelentkezés engedélyezése


confirm-signup-code-page-title-2 = E-mail-cím megerősítése
confirm-signup-code-heading-2 = Adja meg a megerősítő kódot <span>a { -product-mozilla-account }</span> számára
confirm-signup-code-instruction-v2 = Adja meg 5 percen belül a(z) <email>{ $email }</email> címre küldött kódot.
confirm-signup-code-input-label = Adja meg a 6 számjegyű kódot
confirm-signup-code-confirm-button = Megerősítés
confirm-signup-code-sync-button = Szinkronizálás indítása
confirm-signup-code-code-expired = A kód lejárt?
confirm-signup-code-resend-code-link = Új kód elküldése e-mailben.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Új kód elküldése e-mailben { $seconds } másodperc múlva
       *[other] Új kód elküldése e-mailben { $seconds } másodperc múlva
    }
confirm-signup-code-success-alert = A fiók sikeresen megerősítve
confirm-signup-code-is-required-error = Megerősítési kód szükséges
confirm-signup-code-desktop-relay = Bejelentkezés után a { -brand-firefox } megpróbálja visszaküldeni Önt az e-mail-maszk használatához.


signup-heading-v2 = Jelszó létrehozása
signup-relay-info = Egy jelszóra van szükség a maszkolt e-mailek biztonságos kezeléséhez és a { -brand-mozilla } biztonsági eszközeinek eléréséhez.
signup-sync-info = Szinkronizálja jelszavait, könyvjelzőit és egyebeket mindenhol, ahol a { -brand-firefox }ot használja.
signup-sync-info-with-payment = Szinkronizálja jelszavait, fizetési módjait, könyvjelzőit és egyebeket mindenhol, ahol a { -brand-firefox }ot használja.
signup-change-email-link = E-mail-cím módosítása
signup-page-title = Fiók létrehozása


signup-confirmed-sync-header = A szinkronizálás be van kapcsolva
signup-confirmed-sync-success-banner = A { -product-mozilla-account } megerősítve
signup-confirmed-sync-button = Böngészés megkezdése
signup-confirmed-sync-description-with-payment-v2 = Jelszavai, fizetési módjai, címei, könyvjelzői, előzményei és egyebei mindenhol szinkronizálhatóak, ahol a { -brand-firefox }ot használja.
signup-confirmed-sync-description-v2 = Jelszavai, címei, könyvjelzői, előzményei és egyebei mindenhol szinkronizálhatóak, ahol a { -brand-firefox }ot használja.
signup-confirmed-sync-add-device-link = További eszköz hozzáadása
signup-confirmed-sync-manage-sync-button = Szinkronizálás kezelése
signup-confirmed-sync-set-password-success-banner = Szinkronizálási jelszó létrehozva
signup-confirmed-sync-page-title = Szinkronizálás bekapcsolva


update-firefox-heading = { -brand-firefox } frissítés szükséges
update-firefox-description = A { -product-mozilla-account } olyan funkciókat használ, amelyek nem támogatottak a { -brand-firefox }-verziójában. A folytatáshoz töltse le és telepítse a { -brand-firefox } legfrissebb verzióját.
update-firefox-download-button = Legfrissebb letöltése
update-firefox-page-title = { -brand-firefox } frissítés szükséges
