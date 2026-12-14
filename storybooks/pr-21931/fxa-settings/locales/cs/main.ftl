



-brand-mozilla =
    { $case ->
        [gen] Mozilly
        [dat] Mozille
        [acc] Mozillu
        [voc] Mozillo
        [loc] Mozille
        [ins] Mozillou
       *[nom] Mozilla
    }
    .gender = feminine
-brand-firefox =
    { $case ->
        [gen] Firefoxu
        [dat] Firefoxu
        [acc] Firefox
        [voc] Firefoxe
        [loc] Firefoxu
        [ins] Firefoxem
       *[nom] Firefox
    }
    .gender = masculine
-product-firefox-accounts =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [dat]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [acc]
            { $capitalization ->
                [lower] účet Firefoxu
               *[upper] Účet Firefoxu
            }
        [voc]
            { $capitalization ->
                [lower] účte Firefoxu
               *[upper] Účte Firefoxu
            }
        [loc]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [ins]
            { $capitalization ->
                [lower] účtem Firefoxu
               *[upper] Účtem Firefoxu
            }
       *[nom]
            { $capitalization ->
                [lower] účet Firefoxu
               *[upper] Účet Firefoxu
            }
    }
-product-mozilla-account =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [dat]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [acc]
            { $capitalization ->
                [lower] účet Mozilla
                [upper] Účet Mozilla
                [lowercase] účet Mozilla
               *[uppercase] Účet Mozilla
            }
        [voc]
            { $capitalization ->
                [lower] účte Mozilla
                [upper] Účte Mozilla
                [lowercase] účte Mozilla
               *[uppercase] Účte Mozilla
            }
        [loc]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [ins]
            { $capitalization ->
                [lower] účtem Mozilla
                [upper] Účtem Mozilla
                [lowercase] účtem Mozilla
               *[uppercase] Účtem Mozilla
            }
       *[nom]
            { $capitalization ->
                [lower] účet Mozilla
                [upper] Účet Mozilla
                [lowercase] účet Mozilla
               *[uppercase] Účet Mozilla
            }
    }
-product-mozilla-accounts =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [dat]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [acc]
            { $capitalization ->
                [lower] účet Mozilla
                [upper] Účet Mozilla
                [lowercase] účet Mozilla
               *[uppercase] Účet Mozilla
            }
        [voc]
            { $capitalization ->
                [lower] účte Mozilla
                [upper] Účte Mozilla
                [lowercase] účte Mozilla
               *[uppercase] Účte Mozilla
            }
        [loc]
            { $capitalization ->
                [lower] účtu Mozilla
                [upper] Účtu Mozilla
                [lowercase] účtu Mozilla
               *[uppercase] Účtu Mozilla
            }
        [ins]
            { $capitalization ->
                [lower] účtem Mozilla
                [upper] Účtem Mozilla
                [lowercase] účtem Mozilla
               *[uppercase] Účtem Mozilla
            }
       *[nom]
            { $capitalization ->
                [lower] účet Mozilla
                [upper] Účet Mozilla
                [lowercase] účet Mozilla
               *[uppercase] Účet Mozilla
            }
    }
-product-firefox-account =
    { $case ->
        [gen]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [dat]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [acc]
            { $capitalization ->
                [lower] účet Firefoxu
               *[upper] Účet Firefoxu
            }
        [voc]
            { $capitalization ->
                [lower] účte Firefoxu
               *[upper] Účte Firefoxu
            }
        [loc]
            { $capitalization ->
                [lower] účtu Firefoxu
               *[upper] Účtu Firefoxu
            }
        [ins]
            { $capitalization ->
                [lower] účtem Firefoxu
               *[upper] Účtem Firefoxu
            }
       *[nom]
            { $capitalization ->
                [lower] účet Firefoxu
               *[upper] Účet Firefoxu
            }
    }
-product-mozilla-vpn =
    { $case ->
        [gen] Mozilly VPN
        [dat] Mozille VPN
        [acc] Mozillu VPN
        [voc] Mozillo VPN
        [loc] Mozille VPN
        [ins] Mozillou VPN
       *[nom] Mozilla VPN
    }
    .gender = feminine
-product-mozilla-vpn-short = VPN
-product-mozilla-hubs = Mozilla Hubs
-product-mdn = MDN
-product-mdn-plus = MDN Plus
-product-firefox-cloud =
    { $case ->
        [gen] Firefox Cloudu
        [dat] Firefox Cloudu
        [acc] Firefox Cloud
        [voc] Firefox Cloude
        [loc] Firefox Cloudu
        [ins] Firefox Cloudem
       *[nom] Firefox Cloud
    }
    .gender = masculine
-product-mozilla-monitor = Mozilla Monitor
-product-mozilla-monitor-short =
    { $case ->
        [gen] Monitoru
        [dat] Monitoru
        [acc] Monitor
        [voc] Monitore
        [loc] Monitoru
        [ins] Monitorem
       *[nom] Monitor
    }
    .gender = masculine
-product-firefox-relay =
    { $case ->
        [gen] Firefoxu Relay
        [dat] Firefoxu Relay
        [acc] Firefox Relay
        [voc] Firefoxe Relay
        [loc] Firefoxu Relay
        [ins] Firefoxem Relay
       *[nom] Firefox Relay
    }
    .gender = masculine
-product-firefox-relay-short = Relay
-brand-apple =
    { $case ->
        [gen] Applu
        [dat] Applu
        [acc] Apple
        [voc] Apple
        [loc] Applu
        [ins] Applem
       *[nom] Apple
    }
    .gender = masculine
-brand-apple-pay = Apple Pay
-brand-google =
    { $case ->
        [gen] Googlu
        [dat] Googlu
        [acc] Google
        [voc] Google
        [loc] Googlu
        [ins] Googlem
       *[nom] Google
    }
    .gender = masculine
-brand-google-pay = Google Pay
-brand-paypal =
    { $case ->
        [gen] PayPalu
        [dat] PayPalu
        [acc] PayPal
        [voc] PayPale
        [loc] PayPalu
        [ins] PayPalem
       *[nom] PayPal
    }
    .gender = masculine
-brand-name-stripe =
    { $case ->
        [gen] Stripu
        [dat] Stripu
        [acc] Stripe
        [voc] Stripe
        [loc] Stripu
        [ins] Stripem
       *[nom] Stripe
    }
    .gender = masculine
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
        [gen] App Storu
        [dat] App Storu
        [acc] App Store
        [voc] App Store
        [loc] App Storu
        [ins] App Storem
       *[nom] App Store
    }
    .gender = masculine
-google-play = Google Play

app-something-went-wrong-heading = Něco se pokazilo
app-something-went-wrong-message = O tomto problému jsme byli informováni. Obnovte stránku a zkuste to znovu.
app-error-id = ID chyby: { $errorId }
app-error-details-summary = Podrobnosti o chybě
app-query-parameter-err-heading = Špatný požadavek: neplatné parametry v dotazu


app-footer-mozilla-logo-label = logo { -brand-mozilla(case: "gen") }
app-footer-privacy-notice = Zásady ochrany osobních údajů
app-footer-terms-of-service = Podmínky služby


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = Otevře se v novém okně


app-loading-spinner-aria-label-loading = Načítání…


app-logo-alt-3 =
    .alt = Logo { -brand-mozilla } m



resend-code-success-banner-heading = Na váš e-mail byl odeslán nový kód.
resend-link-success-banner-heading = Na váš e-mail byl odeslán nový odkaz.
resend-success-banner-description = Pro jistotu si přidejte adresu { $accountsEmail } do svých kontaktů.


button-back-aria-label = Zpět
button-back-title = Zpět


recovery-key-download-button-v4 = Stáhnout a pokračovat
recovery-key-pdf-download-error = Je nám líto, ale při stahování klíče pro obnovení účtu došlo k problému.


button-passkey-signin = Přihlaste se pomocí přístupového klíče
button-passkey-signin-loading = Bezpečné přihlašování…


dark-mode-toggle-light = Světlý
dark-mode-toggle-dark = Tmavý
dark-mode-toggle-system = Systémový
dark-mode-toggle-label = Přepnout motiv vzhledu


datablock-download =
    .message = Staženo
datablock-copy =
    .message = Zkopírováno
datablock-print =
    .message = Vytištěno


datablock-copy-success =
    { $count ->
        [one] Kód zkopírován
        [few] Kódy zkopírovány
       *[other] Kódy zkopírovány
    }
datablock-download-success =
    { $count ->
        [one] Kód byl stažen
        [few] Kódy staženy
       *[other] Kódy staženy
    }
datablock-print-success =
    { $count ->
        [one] Kód vytištěn
        [few] Kódy vytištěny
       *[other] Kódy vytištěny
    }


datablock-inline-copy =
    .message = Zkopírováno


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (odhad)
device-info-block-location-region-country = { $region }, { $country } (odhad)
device-info-block-location-city-country = { $city }, { $country } (odhad)
device-info-block-location-country = { $country } (odhad)
device-info-block-location-unknown = Neznámá poloha
device-info-browser-os = { $browserName } na { $genericOSName }
device-info-browser-device = { $browserName } na zařízení { $deviceName }
device-info-ip-address = IP adresa: { $ipAddress }


firefox-promo-banner-mobile-heading = Mějte { -brand-firefox(case: "acc") } s sebou kdekoliv se nacházíte
firefox-promo-banner-mobile-description = Synchronizujte si panely, záložky a hesla napříč všemi svými zařízeními. Navíc je vše bezpečně zašifrováno.
firefox-promo-banner-mobile-cta = Připojit zařízení
firefox-promo-banner-switch-heading = Rychlé přepnutí. Snadné zapojení.
firefox-promo-banner-switch-description = Když přejdete na { -brand-firefox }, můžete si přenést své záložky, hesla, historii a další údaje, abyste mohli pokračovat v prohlížení webu bez problémů.
firefox-promo-banner-switch-cta = Přejít na { -brand-firefox(case: "acc") }


footer-nav-label = Patička
footer-help-link = Nápověda
footer-preferences-button = Jazyk a vzhled
footer-preferences-button-language = Jazyk
footer-preferences-button-theme = Vzhled
footer-theme-legend = Vzhled


form-password-with-inline-criteria-signup-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-signup-submit-button = Vytvořit účet
form-password-with-inline-criteria-reset-new-password =
    .label = Nové heslo
form-password-with-inline-criteria-confirm-password =
    .label = Potvrdit heslo
form-password-with-inline-criteria-reset-submit-button = Vytvořit nové heslo
form-password-with-inline-criteria-old-password-label =
    .label = Staré heslo
form-password-with-inline-criteria-change-password-submit-button = Změna hesla
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Heslo
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Zopakujte heslo
form-password-with-inline-criteria-set-password-submit-button = Spustit synchronizaci
form-password-with-inline-criteria-match-error = Hesla se neshodují
form-password-with-inline-criteria-sr-too-short-message = Heslo musí obsahovat alespoň 8 znaků.
form-password-with-inline-criteria-sr-not-email-message = Heslo nesmí obsahovat vaši e-mailovou adresu.
form-password-with-inline-criteria-sr-not-common-message = Heslo nesmí být běžně používaným heslem.
form-password-with-inline-criteria-sr-requirements-met = Zadané heslo respektuje všechny požadavky na heslo.
form-password-with-inline-criteria-sr-passwords-match = Zadaná hesla se shodují.


form-verify-code-default-error = Toto pole je povinné


form-verify-totp-disabled-button-title-numeric = Pro pokračování vložte { $codeLength }-místný číselný kód
form-verify-totp-disabled-button-title-alphanumeric = Pro pokračování vložte { $codeLength } znakový kód
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Klíč k obnovení účtu { -brand-firefox }
get-data-trio-title-backup-verification-codes = Záložní ověřovací kódy
get-data-trio-download-2 =
    .aria-label = Stáhnout
    .title = Stáhnout
get-data-trio-copy-2 =
    .aria-label = Kopírovat
    .title = Kopírovat
get-data-trio-print-2 =
    .aria-label = Vytisknout
    .title = Vytisknout


alert-icon-aria-label =
    .aria-label = Upozornění
icon-attention-aria-label =
    .aria-label = Upozornění
icon-warning-aria-label =
    .aria-label = Varování
authenticator-app-aria-label =
    .aria-label = Ověřovací aplikace
backup-codes-icon-aria-label-v2 =
    .aria-label = Záložní ověřovací kódy povoleny
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Záložní ověřovací kódy jsou zakázány
backup-recovery-sms-icon-aria-label =
    .aria-label = Obnovovací SMS povoleny
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Obnovovací SMS jsou zakázány
canadian-flag-icon-aria-label =
    .aria-label = Kanadská vlajka
checkmark-icon-aria-label =
    .aria-label = Zaškrtnout
checkmark-success-icon-aria-label =
    .aria-label = Úspěch
checkmark-enabled-icon-aria-label =
    .aria-label = Povoleno
chevron-right-icon-aria-label =
    .aria-label = Šipka vpravo
close-icon-aria-label =
    .aria-label = Zavřít zprávu
code-icon-aria-label =
    .aria-label = Kód
edit-icon-aria-label =
    .aria-label = Upravit
error-icon-aria-label =
    .aria-label = Chyba
info-icon-aria-label =
    .aria-label = Informace
usa-flag-icon-aria-label =
    .aria-label = Vlajka Spojených států amerických
icon-loading-arrow-aria-label =
    .aria-label = Načítání
icon-passkey-aria-label =
    .aria-label = Přístupový klíč
hearts-broken-image-aria-label =
    .aria-label = Počítač a mobil a na každém obrázek zlomeného srdce
hearts-verified-image-aria-label =
    .aria-label = Počítač, mobilní telefon a tablet a na každém pulzující srdíčko
signin-recovery-code-image-description =
    .aria-label = Dokument, který obsahuje skrytý text.
signin-totp-code-image-label =
    .aria-label = Zařízení se skrytým 6místným kódem.
security-shield-aria-label =
    .aria-label = Ilustrace představující klíč pro obnovení účtu.
recovery-key-image-aria-label =
    .aria-label = Ilustrace představující klíč pro obnovení účtu.
password-image-aria-label =
    .aria-label = Ilustrace při zadávání hesla.
lightbulb-aria-label =
    .aria-label = Ilustrace znázorňující vytvoření nápovědy k úložišti.
email-code-image-aria-label =
    .aria-label = Ilustrace znázorňující e-mail obsahující kód.
recovery-phone-image-description =
    .aria-label = Mobilní zařízení, které přijímá kód prostřednictvím textové zprávy.
recovery-phone-code-image-description =
    .aria-label = Kód byl přijat na mobilní zařízení.
backup-recovery-phone-image-aria-label =
    .aria-label = Mobilní zařízení s možností zasílání SMS zpráv
backup-authentication-codes-image-aria-label =
    .aria-label = Obrazovka zařízení s kódy
sync-clouds-image-aria-label =
    .aria-label = Mraky s ikonou synchronizace
confetti-falling-image-aria-label =
    .aria-label = Animované padající konfety
vpn-welcome-image-aria-label =
    .aria-label = Okno { -brand-firefox(case: "gen") } s kruhovým odznakem, na kterém je zelená zaškrtávací značka a nápis „VPN“, což signalizuje, že je VPN aktivní.
sync-devices-image-aria-label =
    .aria-label = Okno prohlížeče na stolním počítači a mobilní telefon, oba se synchronizují, a vedle nich maskot aplikace { -brand-firefox }
firefox-wordmark-image-aria-label =
    .aria-label = Logo { -brand-firefox(case: "gen") }
password-success-image-aria-label =
    .aria-label = Ilustrace znázorňující úspěšnou změnu hesla.


inline-recovery-key-setup-signed-in-firefox-2 = Jste přihlášeni do { -brand-firefox(case: "gen") }.
inline-recovery-key-setup-create-header = Zabezpečte svůj účet
inline-recovery-key-setup-create-subheader = Máte minutku na ochranu svých údajů?
inline-recovery-key-setup-info = Vytvořte si k účtu obnovovací klíč, abyste mohli obnovit synchronizovaná data o prohlížení v případě, že zapomenete své heslo.
inline-recovery-key-setup-start-button = Vytvořit obnovovací klíč k účtu
inline-recovery-key-setup-later-button = Udělám to později


input-password-hide = Skrýt heslo
input-password-show = Zobrazit heslo
input-password-hide-aria-2 = Vaše heslo je aktuálně viditelné na obrazovce.
input-password-show-aria-2 = Vaše heslo je aktuálně skryté.
input-password-sr-only-now-visible = Vaše heslo je nyní viditelné na obrazovce.
input-password-sr-only-now-hidden = Vaše heslo je nyní skryté.


input-phone-number-country-list-aria-label = Vyberte zemi
input-phone-number-enter-number = Zadejte telefonní číslo
input-phone-number-country-united-states = Spojené státy
input-phone-number-country-canada = Kanada


reset-pwd-link-damaged-header = Odkaz pro obnovení je poškozen
signin-link-damaged-header = Odkaz pro potvrzení je poškozen
report-signin-link-damaged-header = Odkaz je poškozen
report-signin-link-damaged-page-title = Odkaz pro nahlášení je poškozený
reset-pwd-link-damaged-message = Adresa odkazu, na který jste klikli, nebyla kompletní, a mohla být poškozena například vaším e-mailovým klientem. Zkopírujte pečlivě celou adresu a zkuste to znovu.


link-expired-new-link-button = Získat nový odkaz


remember-password-text = Pamatujete si své heslo?
remember-password-passkey-text = Máte přístupový kód nebo si pamatujete heslo?
remember-password-signin-link = Přihlásit se


locale-toggle-select-label = Vyberte jazyk
locale-toggle-browser-default = Předvolený jazyk prohlížeče
error-bad-request = Špatný požadavek
error-bad-request-page-title = Chybný požadavek


pair-unsupported-hint-heading = Dokončete párování v aplikaci
pair-unsupported-hint-step-close-page = Zavřít tuto stránku
pair-unsupported-hint-step-app-menu = Klepněte na <b>nabídku aplikace</b>
pair-unsupported-hint-step-sign-in = <b>Přihlaste se</b>, a poté naskenujte kód
pair-unsupported-hint-learn-more-link = Zjistit více


password-strength-long-instruction = Zvolte si silné heslo, které jste na jiných stránkách ještě nepoužívali. Ujistěte se, že splňuje bezpečnostní požadavky:
password-strength-short-instruction = Zvolte silné heslo:
password-strength-inline-min-length = Alespoň 8 znaků
password-strength-inline-not-email = Není vaše e-mailová adresa
password-strength-inline-not-common = Není běžně používané heslo
password-strength-inline-confirmed-must-match = Potvrzení odpovídá novému heslu
password-strength-inline-passwords-match = Hesla se shodují


promo-qr-mobile-heading = Váš telefon. Vaše pravidla.
promo-qr-mobile-heading-treatment-a = Pokračujte tam, kde jste přestali, ať už jste kdekoli
promo-qr-mobile-heading-treatment-b = Vaše panely a další funkce – vše připraveno ve vašem telefonu
promo-qr-mobile-heading-treatment-c = Prohlížeč, kterému důvěřujete, přímo ve vašem telefonu
promo-qr-mobile-heading-treatment-d = Stejný { -brand-firefox }. Jiná obrazovka.
promo-qr-mobile-heading-treatment-e = Vaše soukromí by tím nemělo končit
promo-qr-mobile-heading-treatment-f = Nechte si více svého prohlížení pro sebe
promo-qr-mobile-heading-treatment-g = Tvůj telefon by snesl trochu méně rušení
promo-qr-mobile-heading-treatment-h = Vezměte si s sebou klidnější způsob procházení webu
promo-qr-mobile-description-v2 = Naskenujte tento kód a stáhněte si mobilní aplikaci
promo-qr-mobile-qr-alt =
    .alt = QR kód ke stažení mobilní aplikace { -brand-firefox }. Nasměrujte fotoaparát telefonu do pravého dolního rohu obrazovky a naskenujte jej.


account-recovery-notification-cta = Vytvořit
account-recovery-notification-header-value = Neztraťte svá data, pokud zapomenete své heslo
account-recovery-notification-header-description = Vytvořte si k účtu obnovovací klíč pro obnovení synchronizovaných dat v případě, že zapomenete své heslo.
recovery-phone-promo-cta = Přidat telefon pro obnovení
recovery-phone-promo-heading = Přidejte do svého účtu další ochranu pomocí telefonu pro obnovení
recovery-phone-promo-description = Nyní se můžete přihlásit pomocí jednorázového hesla přes SMS, pokud nemůžete použít svou aplikaci pro dvoufázové ověření.
recovery-phone-promo-info-link = Přečtěte si více o riziku pro obnovu a výměnu SIM
promo-banner-dismiss-button =
    .aria-label = Zavřít banner


ready-complete-set-up-instruction = Dokončete nastavení zadáním nového hesla na ostatní zařízeních s { -brand-firefox(case: "ins") }.
manage-your-account-button = Správa účtu
ready-use-service = Nyní můžete používat službu { $serviceName }
ready-use-service-default = Nyní jste připraveni použít nastavení účtu
ready-account-ready = Váš účet je dokončen!
ready-continue = Pokračovat
sign-in-complete-header = Přihlášení potvrzeno
sign-up-complete-header = Účet ověřen
primary-email-verified-header = Hlavní e-mailová adresa byla potvrzena
sign-in-complete-page-title = Přihlášení potvrzeno
sign-up-complete-page-title = Účet ověřen
primary-email-verified-page-title = Hlavní e-mailová adresa byla potvrzena


flow-recovery-key-download-storage-ideas-heading-v2 = Místa pro uložení vašeho klíče:
flow-recovery-key-download-storage-ideas-folder-v2 = Složka na zabezpečeném zařízení
flow-recovery-key-download-storage-ideas-cloud = Důvěryhodné cloudové úložiště
flow-recovery-key-download-storage-ideas-print-v2 = Tištěná fyzická kopie
flow-recovery-key-download-storage-ideas-pwd-manager = Správce hesel


flow-recovery-key-hint-header-v2 = Přidejte nápovědu, která vám pomůže najít klíč
flow-recovery-key-hint-message-v3 = Tato nápověda by vám měla pomoci zapamatovat si, kam jste si uložili obnovovací klíč k účtu. Můžeme vám ji zobrazit v průběhu obnovy hesla a pomoci vám tak obnovit vaše data.
flow-recovery-key-hint-input-v2 =
    .label = Zadejte nápovědu (volitelné)
flow-recovery-key-hint-cta-text = Dokončit
flow-recovery-key-hint-char-limit-error = Nápověda musí mít méně než 255 znaků.
flow-recovery-key-hint-unsafe-char-error = Nápověda nemůže obsahovat nebezpečné znaky Unicode. Povoleny jsou pouze písmena, číslice, interpunkční znaménka a symboly.


password-reset-warning-icon = Varování
password-reset-chevron-expanded = Skrýt varování
password-reset-chevron-collapsed = Rozbalit varování
password-reset-warning-review-sign-in-options = Projděte si možnosti přihlášení, abyste si zachovali data prohlížeče
password-reset-warning-have-key = Máte k účtu obnovovací klíč?
password-reset-warning-use-key-link-v2 = Použijte tuto možnost k obnovení hesla a zachování údajů v prohlížeči
password-reset-warning-signed-in-device = Jste stále přihlášeni na jiném zařízení?
password-reset-warning-signed-in-device-description = Možná jsou k dispozici údaje z vašeho prohlížeče. Obnovte si heslo, a poté se na daném zařízení přihlaste, abyste obnovili a synchronizovali svá data.
password-reset-warning-restore-data-link = Zjistěte, jak obnovit data prohlížeče ze zařízení, na kterém jste přihlášeni
password-reset-warning-new-device = Používáte nové zařízení, ale nemáte přístup ke svým starým?
password-reset-warning-new-device-description = Po obnovení hesla nebudou na tomto zařízení k dispozici šifrovaná data prohlížeče uložená na serverech { -brand-firefox(case: "gen") }.


alert-bar-close-message = Zavřít zprávu


avatar-your-avatar =
    .alt = Váš avatar
avatar-default-avatar =
    .alt = Výchozí avatar


bento-menu-title-3 = produkty { -brand-mozilla(case: "gen") }
bento-menu-tagline = Další produkty od { -brand-mozilla(case: "gen") }, které chrání vaše soukromí
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Prohlížeč { -brand-firefox } pro počítač
bento-menu-firefox-mobile = Prohlížeč { -brand-firefox } pro mobily
bento-menu-made-by-mozilla = Od { -brand-mozilla(case: "gen") }


connect-another-fx-mobile = Získejte { -brand-firefox(case: "acc") } na mobil nebo tablet
connect-another-find-fx-mobile-2 = { -brand-firefox } najdete na { -google-play } a { -app-store }.
connect-another-play-store-image-2 =
    .alt = Stáhnout { -brand-firefox } z { -google-play }
connect-another-app-store-image-3 =
    .alt = Stáhnout { -brand-firefox } z { -app-store }


cs-heading = Propojené služby
cs-description = Co vše používáte a kde jste přihlášeni.
cs-cannot-refresh = Nepodařilo se obnovit seznam propojených služeb.
cs-cannot-disconnect = Klient nebyl nalezen, nelze se odpojit
cs-logged-out-2 = Byli jste odhlášeni ze služby { $service }
cs-refresh-button =
    .title = Aktualizovat propojené služby
cs-connect-device-button = Připojit zařízení
cs-missing-device-help = Chybějící nebo duplicitní položky?
cs-disconnect-sync-heading = Odpojit od Syncu


cs-disconnect-sync-content-3 = Vaše data o prohlížení zůstanou v zařízení <span>{ $device }</span>, ale už nebudou synchronizována s vaším účtem.
cs-disconnect-sync-reason-3 = Jaký byl váš hlavní důvod pro odpojení zařízení <span>{ $device }</span>?


cs-disconnect-sync-opt-prefix = Zařízení je:
cs-disconnect-sync-opt-suspicious = podezřelé
cs-disconnect-sync-opt-lost = ztracené nebo ukradené
cs-disconnect-sync-opt-old = staré nebo nahrazené
cs-disconnect-sync-opt-duplicate = duplicitní
cs-disconnect-sync-opt-not-say = Raději neupřesňovat


cs-disconnect-advice-confirm = Ok, rozumím
cs-disconnect-lost-advice-heading = Ztracené nebo ukradené zařízení bylo odpojeno
cs-disconnect-lost-advice-content-3 =
    Pokud bylo vaše zařízení ztraceno nebo ukradeno,
    pro zabezpečení vašich dat byste si měli změnit heslo svého { -product-mozilla-account(capitalization: "lower", case: "gen") }.
    Doporučujeme také u výrobce svého zařízení zjistit možnosti pro jeho vzdálené vymazání.
cs-disconnect-suspicious-advice-heading = Podezřelé zařízení bylo odpojeno
cs-disconnect-suspicious-advice-content-2 =
    Pokud je odpojované zařízení skutečně podezřejmé,
    pro zabezpečení vašich dat byste si měli změnit heslo svého { -product-mozilla-account(capitalization: "lower", case: "gen") }.
    Doporučujeme také změnit všechna hesla uložená ve { -brand-firefox(case: "loc") }, která najdete po zadání about:logins do adresního řádku.
cs-sign-out-button = Odhlásit se


cs-scope-firefox-vpn = Vestavěná VPN aplikace { -brand-firefox }


dc-heading = Sběr dat a jejich použití
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Prohlížeč { -brand-firefox }
dc-subheader-content-2 = Povolte { -product-mozilla-accounts(capitalization: "lower", case: "dat") } zasílat { -brand-mozilla(case: "dat") } technické údaje a údaje o interakcích
dc-subheader-ff-content = Pokud chcete zkontrolovat nebo aktualizovat nastavení odesílání technických údajů a údajů o interakcích prohlížečem { -brand-firefox }, otevřete nastavení { -brand-firefox } a přejděte do sekce Soukromí a zabezpečení.
dc-opt-out-success-2 = Sdílení dat bylo úspěšně zrušeno. { -product-mozilla-accounts } nebude { -brand-mozilla(case: "dat") } odesílat technické údaje a údaje o interakcích.
dc-opt-in-success-2 = Díky! Sdílení těchto dat nám pomáhá vylepšovat { -product-mozilla-accounts(capitalization: "lower", case: "acc") }.
dc-opt-in-out-error-2 = Při změně předvolby shromažďování dat došlo k problému
dc-learn-more = Zjistit více


dc-subheader-synced-data = Synchronizovaná data
dc-synced-data-content = Smazat synchronizovaná data uložená na serverech aplikace { -brand-mozilla }. Tímto automaticky nesmažete data na vašich zařízeních ani nevypnete synchronizaci. Pro správu toho, co se má synchronizovat na tomto zařízení, <accountSettingsLink>přejděte do Účtu a synchronizace</accountSettingsLink> v nastavení { -brand-firefox }.
dc-synced-data-delete-button = Smazat synchronizovaná data
drop-down-menu-title-2 = Nabídka { -product-mozilla-account(capitalization: "lower", case: "gen") }
drop-down-menu-signed-in-as-v2 = Přihlášen(a) jako
drop-down-menu-sign-out = Odhlásit se
drop-down-menu-sign-out-error-2 = Omlouváme se, odhlášení se nezdařilo


flow-container-back = Zpět


delete-sync-data-step-1 = Krok 1 ze 2
delete-sync-data-confirm-pwd-heading = Z důvodu zabezpečení zadejte znovu své heslo
delete-sync-data-confirm-pwd-input-label = Zadejte své heslo
delete-sync-data-confirm-pwd-submit-button = Pokračovat


delete-sync-data-step-2 = Krok 2 ze 2
delete-sync-data-heading = Smazat synchronizovaná data?
delete-sync-data-content = Tímto smažete synchronizovaná data ze serverů aplikace { -brand-mozilla }, nikoliv ze svých zařízení. Pokud je synchronizace zapnutá, vaše data se budou synchronizovat zpět na servery aplikace { -brand-mozilla }. Synchronizace bude pokračovat všude, kde budete přihlášeni.
delete-sync-data-this-device = { $deviceName } (toto zařízení)
delete-sync-data-unknown-device = Neznámé zařízení
delete-sync-data-sign-out-heading = Odhlášením zastavíte synchronizaci dat
delete-sync-data-sign-out-badge = Odhlásit se
delete-sync-data-cancel = Zrušit
delete-sync-data-delete = Smazat
delete-sync-data-delete-and-sign-out = Smazat a odhlásit se


flow-recovery-key-confirm-pwd-heading-v2 = Z důvodu zabezpečení zadejte znovu své heslo
flow-recovery-key-confirm-pwd-input-label = Zadání hesla
flow-recovery-key-confirm-pwd-submit-button = Vytvořit obnovovací klíč k účtu
flow-recovery-key-confirm-pwd-submit-button-change-key = Vytvořit nový obnovovací klíč k účtu


flow-recovery-key-download-heading-v2 = Obnovovací klíč k účtu byl vytvořen — stáhněte si jej a uložte
flow-recovery-key-download-info-v2 = Tento klíč umožňuje obnovit data, pokud zapomenete heslo. Stáhněte si jej nyní a uložte na místo, které si budete pamatovat — později se na tuto stránku nebudete moci vrátit.
flow-recovery-key-download-next-link-v2 = Pokračovat bez stahování


flow-recovery-key-success-alert = Obnovovací klíč k účtu byl vytvořen


flow-recovery-key-info-header = Vytvořte si obnovovací klíč k účtu pro případ, když zapomenete své heslo
flow-recovery-key-info-header-change-key = Změna vašeho obnovovacího klíče k účtu
flow-recovery-key-info-shield-bullet-point-v2 = Šifrujeme data prohlížení – hesla, záložky a další věci. Je to skvělé pro ochranu soukromí, ale znamená to, že pokud zapomenete heslo, můžete ztratit svá data.
flow-recovery-key-info-key-bullet-point-v2 = Proto je vytvoření obnovovacího klíče k účtu tak důležité – svůj klíč můžete použít k obnovu svých dat.
flow-recovery-key-info-cta-text-v3 = Začít
flow-recovery-key-info-cancel-link = Zrušit


flow-setup-2fa-qr-heading = Připojte se ke své ověřovací aplikaci
flow-setup-2a-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocí libovolné ověřovací aplikace, např. Duo nebo Google Authenticator.
flow-setup-2fa-qr-alt-text =
    .alt = QR kód pro nastavení dvoufázového ověřování. Naskenujte ho, nebo zvolte „Nemůžete QR kód naskenovat?“
flow-setup-2fa-cant-scan-qr-button = Nemůžete QR kód naskenovat?
flow-setup-2fa-manual-key-heading = Zadejte kód ručně
flow-setup-2fa-manual-key-instruction = <strong>Krok 1:</strong> Zadejte tento kód do preferované ověřovací aplikace.
flow-setup-2fa-scan-qr-instead-button = Místo toho naskenovat QR kód?
flow-setup-2fa-more-info-link = Zjistit více o ověřovacích aplikacích
flow-setup-2fa-button = Pokračovat
flow-setup-2fa-step-2-instruction = <strong>Krok 2:</strong>Zadejte kód z vaší ověřovací aplikace.
flow-setup-2fa-input-label = Zadejte šestimístný kód
flow-setup-2fa-code-error = Neplatný nebo prošlý kód. Zkontrolujte údaj ve své ověřovací aplikaci a zkuste to znovu.


flow-setup-2fa-backup-choice-heading = Vyberte způsob obnovení
flow-setup-2fa-backup-choice-description = Díky tomu se můžete přihlásit, pokud nemáte přístup ke svému mobilnímu zařízení nebo své ověřovací aplikaci.
flow-setup-2fa-backup-choice-phone-title = Telefon pro obnovení
flow-setup-2fa-backup-choice-phone-badge = Nejjednodušší
flow-setup-2fa-backup-choice-phone-info = Získejte obnovovací kód prostřednictvím textové zprávy. Momentálně dostupné v USA a Kanadě.
flow-setup-2fa-backup-choice-code-title = Záložní ověřovací kódy
flow-setup-2fa-backup-choice-code-badge = Nejbezpečnější
flow-setup-2fa-backup-choice-code-info = Vytvářejte a ukládejte jednorázové ověřovací kódy.
flow-setup-2fa-backup-choice-learn-more-link = Další informace o riziku obnovení a výměně SIM


flow-setup-2fa-backup-code-confirm-heading = Zadejte záložní ověřovací kód
flow-setup-2fa-backup-code-confirm-confirm-saved = Potvrďte uložení kódů zadáním jednoho z nich. Bez těchto kódů se možná nebudete moci přihlásit, pokud nemáte ověřovací aplikaci.
flow-setup-2fa-backup-code-confirm-code-input = Zadejte 10místný kód
flow-setup-2fa-backup-code-confirm-button-finish = Dokončit


flow-setup-2fa-backup-code-dl-heading = Uložit záložní ověřovací kódy
flow-setup-2fa-backup-code-dl-save-these-codes = Uložte si je na místo, které si budete pamatovat. Pokud nemáte přístup ke své ověřovací aplikaci, budete muset při přihlašování jeden z nich zadat.
flow-setup-2fa-backup-code-dl-button-continue = Pokračovat


flow-setup-2fa-inline-complete-success-banner = Dvoufázové ověřování je zapnuto
flow-setup-2fa-inline-complete-success-banner-description = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí nového dvoufázového ověření.
flow-setup-2fa-inline-complete-backup-code = Záložní ověřovací kódy
flow-setup-2fa-inline-complete-backup-phone = Telefon pro obnovení
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] Zbývá { $count } kód
        [few] Zbývají { $count } kódy
       *[other] Zbývá { $count } kódů
    }
flow-setup-2fa-inline-complete-backup-code-description = Toto je nejbezpečnější způsob obnovení, pokud se nemůžete přihlásit pomocí svého mobilního zařízení nebo své ověřovací aplikace.
flow-setup-2fa-inline-complete-backup-phone-description = Toto je nejjednodušší způsob obnovení, pokud se nemůžete přihlásit pomocí své ověřovací aplikace.
flow-setup-2fa-inline-complete-learn-more-link = Jak tato funkce chrání váš účet
flow-setup-2fa-inline-complete-continue-button = Pokračovat do služby { $serviceName }
flow-setup-2fa-prompt-heading = Nastavení dvoufázového ověřování
flow-setup-2fa-prompt-description = { $serviceName } vyžaduje, abyste si nastavili dvoufázové ověřování, aby byl váš účet v bezpečí.
flow-setup-2fa-prompt-passkey-success-banner = Přihlášení pomocí klíče bylo úspěšné
flow-setup-2fa-prompt-passkey-description = Služba { $serviceName } také vyžaduje dvoufázové ověření pro váš { -product-mozilla-account(capitalization: "lower", case: "acc") }. Po dokončení nastavení už ho nebudete potřebovat, když se přihlásíte pomocí přístupového klíče.
flow-setup-2fa-prompt-use-authenticator-apps = Pro pokračování můžete použít kteroukoliv z <authenticationAppsLink>těchto ověřovacích aplikací</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = Pokračovat


flow-setup-phone-confirm-code-heading = Zadejte ověřovací kód
flow-setup-phone-confirm-code-instruction = Na číslo <span>{ $phoneNumber }</span> byl odeslán šestimístný kód jako textová zpráva. Tento kód vyprší po 5 minutách.
flow-setup-phone-confirm-code-input-label = Zadejte šestimístný kód
flow-setup-phone-confirm-code-button = Potvrdit
flow-setup-phone-confirm-code-expired = Platnost kódu vypršela?
flow-setup-phone-confirm-code-resend-code-button = Znovu odeslat kód
flow-setup-phone-confirm-code-resend-code-success = Kód byl odeslán
flow-setup-phone-confirm-code-success-message-v2 = Telefon pro obnovení byl přidán
flow-change-phone-confirm-code-success-message = Telefon pro obnovení se změnil
flow-setup-phone-submit-number-heading = Ověřte své telefonní číslo
flow-setup-phone-verify-number-instruction = { -brand-mozilla } vám zašle textovou zprávu s kódem pro ověření vašeho čísla. Tento kód s nikým nesdílejte.
flow-setup-phone-submit-number-info-message-v2 = Telefon pro obnovení je k dispozici pouze ve Spojených státech a Kanadě. VoIP čísla a telefonní masky se nedoporučují.
flow-setup-phone-submit-number-legal = Poskytnutím vašeho telefonního čísla souhlasíte s jeho uložením, abychom vám mohli posílat textové zprávy pouze pro ověření účtu. Mohou být účtovány poplatky za zprávy a data.
flow-setup-phone-submit-number-button = Zaslat kód


header-menu-open = Zavřít nabídku
header-menu-closed = Nabídka navigace na webu
header-back-to-top-link =
    .title = Zpět nahoru
header-back-to-settings-link =
    .title = Zpět na nastavení { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Nápověda


la-heading = Propojené účty
la-description = Máte autorizovaný přístup k následujícím účtům.
la-unlink-button = Odpojit
la-unlink-account-button = Odpojit
la-set-password-button = Nastavení hesla
la-unlink-heading = Odpojit od účtu třetí strany
la-unlink-content-3 = Opravdu chcete odpojit svůj účet? Jeho odpojení vás automaticky neodhlásí z vašich propojených služeb. K tomu je třeba se odhlásit ručně v sekci Propojené služby.
la-unlink-content-4 = Před odpojením účtu je nutné nastavit heslo. Bez hesla byste se po odpojení účtu neměli moci jak přihlásit.
nav-linked-accounts = { la-heading }


modal-close-title = Zavřít
modal-cancel-button = Zrušit
modal-default-confirm-button = Potvrdit


modal-mfa-protected-title = Zadejte potvrzovací kód
modal-mfa-protected-subtitle = Pomozte nám ujistit se, že jste to vy, kdo mění informace o vašem účtu.
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Vložte kód, který vám byl během { $expirationTime } minuty zaslán na adresu <email>{ $email }</email>.
        [few] Vložte kód, který vám byl během { $expirationTime } minut zaslán na adresu <email>{ $email }</email>.
       *[other] Vložte kód, který vám byl během { $expirationTime } minut zaslán na adresu <email>{ $email }</email>.
    }
modal-mfa-protected-input-label = Zadejte šestimístný kód
modal-mfa-protected-cancel-button = Zrušit
modal-mfa-protected-confirm-button = Potvrdit
modal-mfa-protected-code-expired = Platnost kódu vypršela?
modal-mfa-protected-resend-code-link = Zaslat e-mailem nový kód.
modal-mfa-protected-clock-skew-error = Čas na vašem zařízení není nastaven správně. Upravte datum a čas a zkuste to znovu.


mvs-verify-your-email-2 = Potvrďte svou e-mailovou adresu
mvs-enter-verification-code-2 = Zadejte potvrzovací kód
mvs-enter-verification-code-desc-2 = Vložte prosím během 5 minut potvrzovací kód, který vám byl zaslán na <email>{ $email }</email>.
msv-cancel-button = Zrušit
msv-submit-button-2 = Potvrdit


nav-settings = Nastavení
nav-profile = Profil
nav-security = Zabezpečení
nav-connected-services = Propojené služby
nav-data-collection = Sběr dat a jejich použití
nav-paid-subs = Předplatné
nav-email-prefs = Předvolby e-mailu


page-2fa-change-title = Změnit dvoufázové ověřování
page-2fa-change-success = Dvoufázové ověřování bylo aktualizováno
page-2fa-change-success-additional-message = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí nového dvoufázového ověření.
page-2fa-change-totpinfo-error = Při výměně vaší aplikace pro dvoufázové ověřování nastala chyba. Zkuste to znovu později.
page-2fa-change-qr-instruction = <strong>Krok 1:</strong> Naskenujte tento QR kód pomocí libovolné aplikace, jako je Duo nebo Google Authenticator. Tím se vytvoří nové připojení a všechna stará připojení přestanou fungovat.


tfa-backup-codes-page-title = Záložní ověřovací kódy
tfa-replace-code-error-3 = Při výměně záložních ověřovacích kódů se vyskytl problém
tfa-create-code-error = Při vytváření záložních ověřovacích kódů se vyskytl problém
tfa-replace-code-success-alert-4 = Záložní ověřovací kódy byly aktualizovány
tfa-create-code-success-alert = Záložní ověřovací kódy byly vytvořeny
tfa-replace-code-download-description = Uložte si je na místo, které si budete pamatovat. Vaše staré kódy budou nahrazeny po dokončení dalšího kroku.
tfa-replace-code-confirm-description = Potvrďte uložení kódů zadáním jednoho z nich. Vaše staré záložní ověřovací kódy budou po dokončení tohoto kroku deaktivovány.
tfa-incorrect-recovery-code-1 = Nesprávný záložní ověřovací kód


page-2fa-setup-title = Dvoufázové ověřování
page-2fa-setup-totpinfo-error = Při nastavování dvoufázového ověřování došlo k chybě. Zkuste to znovu později.
page-2fa-setup-incorrect-backup-code-error = Tento kód není správný. Zkuste to znovu.
page-2fa-setup-success = Bylo povoleno dvoufázové ověřování
page-2fa-setup-success-additional-message = Pro ochranu všech vašich připojených zařízení byste se měli odhlásit všude, kde používáte tento účet, a poté se znovu přihlaste pomocí dvoufázového ověření.


avatar-page-title =
    .title = Profilový obrázek
avatar-page-add-photo = Přidat fotografii
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Pořídit fotografii
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Odstranit fotografii
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Znovu pořídit fotografii
avatar-page-cancel-button = Zrušit
avatar-page-save-button = Uložit
avatar-page-saving-button = Ukládání…
avatar-page-zoom-out-button =
    .title = Zmenšit
avatar-page-zoom-in-button =
    .title = Zvětšit
avatar-page-rotate-button =
    .title = Otočit
avatar-page-camera-error = Nepodařilo se inicializovat fotoaparát
avatar-page-new-avatar =
    .alt = nový profilový obrázek
avatar-page-file-upload-error-3 = Váš profilový obrázek se nepodařilo nahrát
avatar-page-delete-error-3 = Váš profilový obrázek se nepodařilo smazat
avatar-page-image-too-large-error-2 = Obrázek je pro nahrání příliš velký


pw-change-header =
    .title = Změna hesla
pw-8-chars = Alespoň 8 znaků
pw-not-email = Není vaše e-mailová adresa
pw-change-must-match = odpovídá potvrzení
pw-commonly-used = Není běžně používané heslo
pw-tips = Nepřepoužívejte stejné heslo a přečtěte si další tipy pro <linkExternal>vytváření silných hesel</linkExternal>.
pw-change-cancel-button = Zrušit
pw-change-save-button = Uložit
pw-change-forgot-password-link = Zapomněli jste heslo?
pw-change-current-password =
    .label = Zadejte stávající heslo
pw-change-new-password =
    .label = Zadejte nové heslo
pw-change-confirm-password =
    .label = Potvrďte nové heslo
pw-change-success-alert-2 = Heslo změněno


pw-create-header =
    .title = Vytvoření hesla
pw-create-success-alert-2 = Heslo nastaveno
pw-create-error-2 = Vaše heslo se nepodařilo nastavit


delete-account-header =
    .title = Smazat účet
delete-account-step-1-2 = Krok 1 ze 2
delete-account-step-2-2 = Krok 2 ze 2
delete-account-confirm-title-4 = Možná jste svůj { -product-mozilla-account(capitalization: "lower", case: "acc") }  připojili k jednomu nebo více z následujících produktů nebo služeb od { -brand-mozilla(case: "gen") }, které vám zajišťují bezpečnost a produktivitu na webu:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synchronizují se údaje { -brand-firefox(case: "gen") }
delete-account-product-firefox-addons = Doplňky { -brand-firefox(case: "gen") }
delete-account-acknowledge = Potvrďte prosím, že berete na vědomí, že smazáním svého účtu:
delete-account-chk-box-1-v4 =
    .label = Veškeré placené předplatné, které máte, bude zrušeno.
delete-account-chk-box-2 =
    .label = V produktech { -brand-mozilla(case: "gen") } můžete přijít o uložené informace a funkce
delete-account-chk-box-3 =
    .label = Opětovná aktivace pomocí tohoto e-mailu nemusí obnovit vaše uložené informace
delete-account-chk-box-4 =
    .label = Všechna rozšíření a vzhledy vámi zveřejněná na serveru addons.mozilla.org budou smazána
delete-account-continue-button = Pokračovat
delete-account-delete-button-passwordless = Smazat účet
delete-account-password-input =
    .label = Zadejte heslo
delete-account-cancel-button = Zrušit
delete-account-delete-button-2 = Smazat


delete-sync-data-page-title = Smazat synchronizovaná data
delete-sync-data-back-button-title = Zpět na nastavení
delete-sync-data-success = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }.
delete-sync-data-success-still-signed-in = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Data se budou zpětně synchronizovat všude, kde jste ještě přihlášeni.
delete-sync-data-error = Nemohli jsme smazat vaše synchronizovaná data ze serverů aplikace { -brand-mozilla }. Zkuste to znovu později.
delete-sync-data-sign-out-error = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Odhlášení z některých zařízení se nezdařilo. Zkuste to znovu později.


display-name-page-title =
    .title = Zobrazované jméno
display-name-input =
    .label = Zadejte zobrazované jméno
submit-display-name = Uložit
cancel-display-name = Zrušit
display-name-update-error-2 = Vaši zobrazované jméno se nepodařilo změnit
display-name-success-alert-2 = Zobrazované jméno aktualizováno


page-passkey-add-creating-heading = Vytváření přístupového klíče…
page-passkey-add-follow-prompts = Postupujte podle pokynů na vašem zařízení.
page-passkey-add-cancel = Zrušit


page-passkey-add-success = Přístupový klíč byl vytvořen
page-passkey-add-error-system-v2 = Při vytváření vašeho přístupového klíče se vyskytl problém. Zkuste to znovu později.


recent-activity-title = Nedávná aktivita účtu
recent-activity-show-more-button = Zobrazit více
recent-activity-account-create-v2 = Účet vytvořen
recent-activity-account-disable-v2 = Účet deaktivován
recent-activity-account-enable-v2 = Účet povolen
recent-activity-account-login-v2 = Přihlašování pomocí účtu
recent-activity-account-reset-v2 = Spuštěno obnovení hesla
recent-activity-emails-clearBounces-v2 = E-maily o nedoručení vymazány
recent-activity-account-login-failure = Pokus o přihlášení selhal
recent-activity-account-two-factor-added = Povoleno dvoufázové ověřování.
recent-activity-account-two-factor-requested = Vyžaduje se dvoufázové ověření
recent-activity-account-two-factor-failure = Dvoufázové ověření selhalo
recent-activity-account-two-factor-success = Dvoufázové ověření bylo úspěšné
recent-activity-account-two-factor-removed = Dvoufázové ověřování zrušeno
recent-activity-account-password-reset-requested = Vyžádáno obnovení hesla u účtu
recent-activity-account-password-reset-success = Obnovení hesla u účtu bylo úspěšné
recent-activity-account-recovery-key-added = Povolen obnovovací klíč k účtu
recent-activity-account-recovery-key-verification-failure = Ověření pomocí obnovovacího klíče selhalo
recent-activity-account-recovery-key-verification-success = Ověření obnovovacího klíče k účtu bylo úspěšné
recent-activity-account-recovery-key-removed = Odstraněn obnovovací klíč k účtu
recent-activity-account-password-added = Nastaveno nové heslo
recent-activity-account-password-changed = Heslo změněno
recent-activity-account-secondary-email-added = Přidán záložní e-mail
recent-activity-account-secondary-email-removed = Odebrán záložní e-mail
recent-activity-account-emails-swapped = Prohozen hlavní a záložní e-mail
recent-activity-session-destroy = Odhlášení z relace
recent-activity-account-recovery-phone-send-code = Obnovovací kód na telefonu byl odeslán
recent-activity-account-recovery-phone-setup-complete = Nastavení telefonu pro obnovení bylo dokončeno
recent-activity-account-recovery-phone-signin-complete = Přihlášení pomocí telefonního čísla pro obnovení bylo dokončeno
recent-activity-account-recovery-phone-signin-failed = Přihlášení pomocí telefonního čísla pro obnovení selhalo
recent-activity-account-recovery-phone-removed = Telefon pro obnovení byl odebrán
recent-activity-account-recovery-codes-replaced = Obnovovací kódy byly nahrazeny
recent-activity-account-recovery-codes-created = Obnovovací kódy byly vytvořeny
recent-activity-account-recovery-codes-signin-complete = Přihlášení pomocí obnovovacích kódů bylo dokončeno
recent-activity-password-reset-otp-sent = Potvrzovací kód pro obnovu hesla byl odeslán
recent-activity-password-reset-otp-verified = Potvrzovací kód pro obnovení hesla byl ověřen
recent-activity-must-reset-password = Je vyžadována obnova hesla
recent-activity-account-recovery-phone-replace-complete = Telefon pro obnovení vyměněn
recent-activity-account-recovery-phone-replace-failure = Náhrada telefonu pro obnovení se nezdařila
recent-activity-account-two-factor-replace-success = Dvoufázové ověřování bylo nahrazeno
recent-activity-account-two-factor-replace-failure = Nahrazení dvoufázového ověřování se nezdařilo
recent-activity-account-recovery-phone-setup-failed = Nastavení telefonu pro obnovení se nezdařilo
recent-activity-account-recovery-phone-reset-password-complete = Obnovení hesla pomocí záložního telefonního čísla bylo dokončeno
recent-activity-account-recovery-phone-reset-password-failed = Obnovení hesla pomocí záložního telefonního čísla se nezdařilo
recent-activity-account-mfa-otp-sent = Žádost o schválení změny účtu
recent-activity-account-mfa-otp-verified = Změna účtu byla schválena
recent-activity-account-mfa-otp-failed = Autorizace změny účtu selhala
recent-activity-account-passkey-registration-success = Přístupový klíč byl přidán
recent-activity-account-passkey-registration-failure = Registrace přístupového klíče selhala
recent-activity-account-passkey-removed = Přístupový klíč byl odebrán
recent-activity-account-passkey-authentication-success = Přihlášení pomocí přístupového klíče bylo dokončeno
recent-activity-account-passkey-authentication-failure = Přihlášení pomocí přístupového klíče selhalo
recent-activity-account-passwordless-login-otp-sent = Byl odeslán kód pro přihlášení bez hesla
recent-activity-account-passwordless-login-otp-failed = Selhal kód pro přihlášení bez hesla
recent-activity-account-passwordless-login-otp-verified = Ověřen kód pro přihlášení bez hesla
recent-activity-account-passwordless-registration-complete = Registrace účtu bez hesla byla dokončena
recent-activity-account-recovery-codes-set = Obnovovací kódy jsou nastaveny
recent-activity-account-passkey-wrap-created = Přístupový klíč byl povolen pro synchronizaci
recent-activity-account-passkey-wrap-creation-failure = Nastavení synchronizace s přístupovým klíčem selhalo
recent-activity-account-passkey-wrap-deleted = Přístup k synchronizaci pomocí přístupového klíče byl odstraněn
recent-activity-account-passkey-wrap-deletion-failure = Odstranění přístupu k synchronizaci pomocí přístupového klíče se nezdařilo
recent-activity-account-passkey-wrap-invalidated = Po resetování hesla byl zrušen přístup k synchronizaci pomocí přístupového klíče
recent-activity-unknown = Jiná aktivita u účtu


recovery-key-create-page-title = Obnovovací klíč k účtu
recovery-key-create-back-button-title = Zpět do nastavení


recovery-phone-remove-header = Odebrat telefonní číslo pro obnovení
settings-recovery-phone-remove-info = Tímto odstraníte <strong>{ $formattedFullPhoneNumber }</strong> jako své telefonní číslo pro obnovení.
settings-recovery-phone-remove-recommend = Tuto metodu doporučujeme ponechat, protože je jednodušší než ukládání záložních ověřovacích kódů.
settings-recovery-phone-remove-recovery-methods = Pokud ji smažete, ujistěte se, že máte uložené záložní ověřovací kódy. <linkExternal>Porovnání metod obnovení</linkExternal>
settings-recovery-phone-remove-button = Odebrat telefonní číslo
settings-recovery-phone-remove-cancel = Zrušit
settings-recovery-phone-remove-success = Telefon pro obnovení byl odebrán


page-setup-recovery-phone-heading = Přidat telefon pro obnovení
page-change-recovery-phone = Změna telefonu pro obnovení
page-setup-recovery-phone-back-button-title = Zpět na nastavení
page-setup-recovery-phone-step2-back-button-title = Změna telefonního čísla


add-secondary-email-step-1 = Krok 1 ze 2
add-secondary-email-error-2 = Při vytvoření tohoto e-mailu došlo k chybě
add-secondary-email-page-title =
    .title = Záložní e-mailová adresa
add-secondary-email-enter-address =
    .label = Zadejte e-mailovou adresu
add-secondary-email-cancel-button = Zrušit
add-secondary-email-save-button = Uložit
add-secondary-email-mask = E-mailové masky nelze použít jako záložní e-mailovou adresu


add-secondary-email-step-2 = Krok 2 ze 2
verify-secondary-email-page-title =
    .title = Záložní e-mailová adresa
verify-secondary-email-verification-code-2 =
    .label = Zadejte potvrzovací kód
verify-secondary-email-cancel-button = Zrušit
verify-secondary-email-verify-button-2 = Potvrdit
verify-secondary-email-please-enter-code-2 = Zadejte prosím potvrzovací kód, který bude během 5 minut doručen na adresu <strong>{ $email }</strong>.
verify-secondary-email-success-alert-2 = Adresa { $email } úspěšně přidána
verify-secondary-email-resend-code-button = Znovu odeslat potvrzovací kód


delete-account-link = Smazat účet
inactive-update-status-success-alert = Přihlášení bylo úspěšné. Váš { -product-mozilla-account(capitalization: "lower") } a jeho údaje zůstanou aktivní.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Zjistěte, kde jsou vaše soukromé informace vystaveny, a převezměte kontrolu
product-promo-monitor-cta = Zkontrolovat
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Objevte další úroveň anonymního prohlížení a ochrany.
product-promo-vpn-cta = Získejte { -product-mozilla-vpn-short }


profile-heading = Profil
profile-picture =
    .header = Obrázek
profile-display-name =
    .header = Zobrazované jméno
profile-primary-email =
    .header = Hlavní e-mailová adresa


progress-bar-aria-label-v2 = Krok { $currentStep } z { $numberOfSteps }.


security-heading = Zabezpečení
security-password =
    .header = Heslo
security-password-created-date = Vytvořeno { $date }
security-not-set = Nenastaveno
security-action-create = Vytvořit
security-set-password = Pro synchronizaci a některé bezpečnostní funkce vašeho účtu si nastavte heslo.
security-recent-activity-link = Zobrazit nedávnou aktivitu u účtu
signout-sync-header = Relace vypršela
signout-sync-session-expired = Omlouváme se, něco se pokazilo. Odhlaste se prosím z nabídky prohlížeče a zkuste to znovu.
signout-sync-page-title = Relace vypršela


tfa-row-backup-codes-title = Záložní ověřovací kódy
tfa-row-backup-codes-not-available = Žádné kódy nejsou k dispozici
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] Zbývá { $numCodesAvailable } kód
        [few] Zbývající kódy: { $numCodesAvailable }
       *[other] Zbývající kódy: { $numCodesAvailable }
    }
tfa-row-backup-codes-get-new-cta-v2 = Vytvořit nové kódy
tfa-row-backup-codes-add-cta = Přidat
tfa-row-backup-codes-description-2 = Pokud nemůžete použít mobilní zařízení nebo ověřovací aplikaci, je to nejbezpečnější způsob obnovy.
tfa-row-backup-phone-title-v2 = Telefon pro obnovení
tfa-row-backup-phone-not-available-v2 = Nebylo přidáno žádné telefonní číslo
tfa-row-backup-phone-change-cta = Změnit
tfa-row-backup-phone-add-cta = Přidat
tfa-row-backup-phone-delete-button = Odebrat
tfa-row-backup-phone-delete-title-v2 = Odebrat telefon pro obnovení
tfa-row-backup-phone-delete-restriction-v2 = Pokud chcete odebrat telefon pro obnovení, přidejte nejprve záložní ověřovací kódy nebo vypněte dvoufázové ověřování, abyste se vyhnuli zablokování účtu.
tfa-row-backup-phone-description-v2 = Jedná se o nejjednodušší způsob obnovení, pokud nemůžete použít ověřovací aplikaci.
tfa-row-backup-phone-sim-swap-risk-link = Další informace o riziku při výměně karty SIM
passkey-sub-row-created-date = Vytvořeno: { $createdDate }
passkey-sub-row-last-used-date = Naposledy použito: { $lastUsedDate }
passkey-sub-row-delete-title = Smazat přístupový klíč
passkey-sub-row-delete-label = Smazat { $nickname }
passkey-sub-row-remove-button = Odebrat
passkey-delete-modal-heading = Smazat přístupový klíč?
passkey-delete-modal-content-v3 = Tento přístupový klíč bude z vašeho účtu odebrán. Poté se budete muset přihlásit pomocí hesla, jiného přístupového klíče nebo propojeného účtu.
passkey-delete-modal-cancel-button = Zrušit
passkey-delete-modal-confirm-button = Smazat přístupový klíč
passkey-delete-success = Přístupový klíč byl smazán
passkey-delete-error = Váš přístupový kód se nepodařilo smazat. Zkuste to znovu za několik minut.
passkey-sub-row-rename-title = Přejmenovat přístupový klíč
passkey-sub-row-rename-label = Přejmenovat { $nickname }
passkey-rename-modal-heading = Přejmenovat přístupový klíč
passkey-rename-modal-description = Zadejte nový název pro tento přístupový klíč.
passkey-rename-input-label = Název přístupového klíče
passkey-rename-save-button = Uložit
passkey-rename-cancel-button = Zrušit
passkey-rename-error-empty = Zadejte název pro tento přístupový klíč
passkey-rename-error-too-long = Název musí obsahovat méně než 256 znaků.
passkey-rename-error-invalid = Jsou povolena pouze písmena, čísla, interpunkční znaménka a symboly.
passkey-rename-error-duplicate = Přístupový klíč s tímto názvem už existuje
passkey-rename-success = Přístupový klíč byl přejmenován
passkey-rename-error = Při přejmenování vašeho přístupového klíče došlo k problému. Zkuste to znovu za pár minut.


switch-turn-off = Vypnout
switch-turn-on = Zapnout
switch-submitting = Odesílá se…
switch-is-on = zapnuto
switch-is-off = vypnuto


row-defaults-action-add = Přidat
row-defaults-action-change = Změnit
row-defaults-action-disable = Zakázat
row-defaults-status = Žádné


passkey-row-header = Přístupové klíče
passkey-row-enabled = Povolený
passkey-row-not-set = Nenastavený
passkey-row-action-create = Vytvořit
passkey-row-action-create-label = Vytvořit přístupový klíč
passkey-row-description = Usnadněte si přihlašování a přihlaste se do svého účtu pomocí svého telefonu nebo jiného podporovaného zařízení.
passkey-row-info-link-2 = Zjistit více
passkey-row-max-limit-banner =
    { $count ->
        [one] Už jste použili { $count } přístupový klíč. Smažte přístupový klíč, pokud chcete vytvořit nový.
        [few] Už jste použili všech { $count } přístupových klíčů. Smažte přístupový klíč, pokud chcete vytvořit nový.
       *[other] Už jste použili všech { $count } přístupových klíčů. Smažte přístupový klíč, pokud chcete vytvořit nový.
    }
passkey-row-max-limit-disabled-reason = Dosáhli jste maximálního počtu přístupových klíčů.


rk-header-1 = Obnovovací klíč k účtu
rk-enabled = Povoleno
rk-not-set = Není nastaven
rk-action-create = Vytvořit
rk-action-change-button = Změnit
rk-action-remove = Odebrat
rk-key-removed-2 = Obnovovací klíč k účtu byl odstraněn
rk-cannot-remove-key = Obnovovací klíč k vašemu účtu se nepodařilo odebrat.
rk-refresh-key-1 = Aktualizovat obnovovací klíč k účtu
rk-content-explain = Získejte přístup ke svým datům, pokud zapomenete své heslo.
rk-cannot-verify-session-4 = Omlouváme se, nastal problém s potvrzením vaší relace
rk-remove-modal-heading-1 = Odebrat obnovovací klíč k účtu?
rk-remove-modal-content-1 = Pokud obnovíte své heslo, nebudete už moci pro přístup ke svým datům použít svůj obnovovací klíč k účtu. Tuto akci nelze vzít zpět.
rk-remove-error-2 = Obnovovací klíč k vašemu účtu se nepodařilo odebrat
unit-row-recovery-key-delete-icon-button-title = Smazat obnovovací klíč k účtu


se-heading = Záložní e-mailová adresa
    .header = Záložní e-mailová adresa
se-cannot-refresh-email = Obnovení tohoto e-mailu se nezdařilo.
se-cannot-resend-code-3 = Potvrzovací kód se nepodařilo znovu odeslat
se-set-primary-successful-2 = Adresa je { $email } nyní nastavena jako vaše hlavní
se-set-primary-error-2 = Nepodařilo se změnit vaši hlavní e-mailovou adresu
se-delete-email-successful-2 = Adresa { $email } byla odebrána
se-delete-email-error-2 = Tuto e-mailovou adresu se nepodařilo odebrat
se-verify-session-3 = Pro provedení této akce je potřeba potvrdit vaši stávající relaci
se-verify-session-error-3 = Omlouváme se, nastal problém s potvrzením vaší relace
se-remove-email =
    .title = Odebrat e-mail
se-refresh-email =
    .title = Obnovit e-mail
se-unverified-2 = nepotvrzeno
se-resend-code-2 =
    Je nutné potvrzení. Pokud jste potvrzovací kód nenašli v doručené ani nevyžádané
    poště, můžete ho nechat <button>znovu odeslat</button>.
se-make-primary = Nastavit jako hlavní
se-default-content = Získejte přístup do svého účtu, pokud se vám nepodaří přihlásit svým hlavním e-mailem.
se-content-note-1 = Poznámka: záložní e-mailová adresa neumožní obnovit vaše informace — na to budete potřebovat <a>obnovovací klíč k účtu</a>.
se-secondary-email-none = Žádná


tfa-row-header = Dvoufázové ověřování
tfa-row-enabled = Povoleno
tfa-row-disabled-status = Zakázáno
tfa-row-action-add = Přidat
tfa-row-action-disable = Vypnout
tfa-row-action-change = Změnit
tfa-row-button-refresh =
    .title = Obnovit nastavení dvoufázového ověřování
tfa-row-cannot-refresh = Nepodařilo se obnovit nastavení dvoufázového ověřování.
tfa-row-enabled-description = Váš účet je chráněn dvoufázovým ověřováním. Při přihlašování se do účtu { -product-mozilla-account } musíte zadat jednorázový přístupový kód z ověřovací aplikace.
tfa-row-enabled-info-link = Jak to chrání váš účet
tfa-row-disabled-description-v2 = Pomozte zabezpečit svůj účet pomocí ověřovací aplikace třetí strany jakožto druhého kroku přihlášení.
tfa-row-cannot-verify-session-4 = Omlouváme se, nastal problém s potvrzením vaší relace
tfa-row-disable-modal-heading = Vypnout dvoufázové ověřování?
tfa-row-disable-modal-confirm = Vypnout
tfa-row-disable-modal-explain-1 =
    Tuto akci nelze vzít zpět. Máte také možnost
    <linkExternal>své záložní ověřovací kódy vyměnit</linkExternal>.
tfa-row-disabled-2 = Dvoufázové ověřování je vypnuto
tfa-row-cannot-disable-2 = Dvoufázové ověřování se nepodařilo vypnout
tfa-row-verify-session-info = Pro nastavení dvoufázového ověřování je potřeba potvrdit svou aktuální relaci


terms-privacy-agreement-intro-3 = Pokračováním souhlasíte s následujícím:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Podmínky poskytování služby</termsLink> a <privacyLink>Oznámení o ochraně osobních údajů</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Podmínky poskytování služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Oznámení o ochraně osobních údajů</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = Pokračováním vyjadřujete souhlas s <mozillaAccountsTos>Podmínkami poskytování služby</mozillaAccountsTos> a <mozillaAccountsPrivacy>Oznámením o ochraně osobních údajů</mozillaAccountsPrivacy>.


third-party-auth-options-or = Nebo
continue-with-google-button = Pokračovat pomocí { -brand-google }
continue-with-apple-button = Pokračovat pomocí { -brand-apple }


auth-error-102 = Neznámý účet
auth-error-103 = Nesprávné heslo
auth-error-105-2 = Špatný potvrzovací kód
auth-error-110 = Neplatný token
auth-error-114-generic = Vyčerpali jste příliš mnoho pokusů. Prosím zkuste to znovu později.
auth-error-114 = Vyčerpali jste příliš mnoho pokusů. Zkuste to znovu { $retryAfter }.
auth-error-125 = Z bezpečnostních důvodů byl požadavek zablokován
auth-error-129-2 = Vložili jste neplatné telefonní číslo. Zkontrolujte ho a zkuste to znovu.
auth-error-138-2 = Nepotvrzená relace
auth-error-139 = Záložní e-mailová adresa musí být jiná než adresa účtu
auth-error-144 = Tento e-mail je rezervován jiným účtem. Zkuste to znovu později nebo použijte jinou e-mailovou adresu.
auth-error-155 = TOTP token nenalezen
auth-error-156 = Záložní ověřovací kód nebyl nalezen
auth-error-159 = Neplatný obnovovací klíč k účtu
auth-error-183-2 = Neplatný nebo starý potvrzovací kód
auth-error-202 = Funkce není povolena
auth-error-203 = Systém je nedostupný, zkuste to znovu později
auth-error-206 = Nepodařilo se vytvořit heslo, heslo je již nastaveno
auth-error-214 = Telefonní číslo pro obnovení už existuje
auth-error-215 = Telefonní číslo pro obnovení neexistuje
auth-error-216 = Dosažen limit textových zpráv
auth-error-218 = Telefon pro obnovení nelze odebrat. Chybí záložní ověřovací kódy.
auth-error-219 = K tomuto telefonnímu číslu je již zaregistrováno příliš mnoho účtů. Zkuste prosím jiné číslo.
auth-error-224 = Přístupový klíč nebyl nalezen
auth-error-225 = Přístupový klíč je již zaregistrován
auth-error-226 = Dosažen limit přístupových klíčů
auth-error-227 = Ověření přístupovým klíčem selhalo
auth-error-228 = Registrace přístupového klíče selhala
auth-error-233 = Chcete-li vytvořit přístupový klíč, nastavte na svém zařízení nebo bezpečnostním klíči zámek obrazovky, PIN, otisk prstu nebo rozpoznávání obličeje. Poté to zkuste znovu.
auth-error-238 = Ověření pomocí přístupového klíče se nezdařilo
auth-error-239 = Je nám líto, ale váš účet se nepodařilo smazat. Zkuste to znovu nebo kontaktujte podporu, pokud problém přetrvává.
auth-error-240 = Tento účet byl deaktivován
auth-error-999 = Neočekávaná chyba
auth-error-1001 = Pokus o přihlášení zrušen
auth-error-1002 = Relace vypršela. Pro pokračování se přihlaste.
auth-error-1003 = Místní úložiště nebo cookies jsou stále zakázány
auth-error-1008 = Vaše staré a nové heslo nesmí být stejné
auth-error-1010 = Je požadováno platné heslo
auth-error-1011 = Je požadován platný e-mail
auth-error-1018 = Váš potvrzovací e-mail byl právě vrácen. Nesprávně zadaný e-mail?
auth-error-1020 = Chybně zadaný e-mail? firefox.com není platná e-mailová služba
auth-error-1031 = Pro registraci musíte zadat svůj věk
auth-error-1032 = Pro registraci musíte zadat platný věk
auth-error-1054 = Neplatný kód pro dvoufázové ověření
auth-error-1056 = Neplatný záložní ověřovací kód
auth-error-1062 = Neplatné přesměrování
auth-error-1064 = Chybně zadaný e-mail? { $domain } není platná e-mailová služba
auth-error-1066 = E-mailové masky nelze použít k vytvoření účtu.
auth-error-1067 = Chybně zadaný e-mail?
recovery-phone-number-ending-digits = Číslo končící na { $lastFourPhoneNumber }
oauth-error-1000 = Nastala nespecifikovaná chyba. Zavřete prosím tento panel a zkuste to znovu.


passkey-registration-error-not-allowed = Nastavení přístupového klíče selhalo nebo je nedostupné. Zkuste to znovu nebo zvolte jiný způsob.
passkey-registration-error-not-allowed-existing = Nastavení přístupového klíče není u tohoto zařízení k dispozici. Zařízení je buď již zaregistrováno, nebo byl proces nastavení zrušen.
passkey-registration-error-timeout = Nastavení přístupového klíče bylo zrušeno. Zkuste to znovu.
passkey-registration-canceled-v2 = Nastavení přístupového klíče vypršelo nebo bylo zrušeno.
passkey-registration-canceled-link = Zjistit více
passkey-registration-error-not-supported-v2 = Váš prohlížeč nebo zařízení nepodporuje přístupové klíče.
passkey-registration-error-not-supported-link = Zjistit více
passkey-registration-error-could-not-complete = Nastavení přístupového klíče se nepodařilo dokončit. Zkuste jinou metodu nebo jiné zařízení.
passkey-registration-error-could-not-complete-link = Zjistit více
passkey-registration-error-security = Přístupové klíče na této stránce nelze nastavit. Použijte zabezpečený server a zkuste to znovu.
passkey-registration-error-invalid-state = Tento přístupový klíč je již zaregistrován. Použijte jej k přihlášení nebo přidejte jiný přístupový klíč.
passkey-registration-error-not-readable = Nepodařilo se nám přistoupit k ověřovacímu modulu. Zkuste to znovu nebo zvolte jiný způsob.
passkey-registration-error-constraint = Nastavení přístupového klíče není na tomto zařízení dostupné. Zkuste jinou metodu nebo zařízení.
passkey-registration-error-unexpected = Nastavení přístupového klíče selhalo. Zkuste to znovu nebo zvolte jiný způsob.
passkey-authentication-trouble-heading = Přihlášení pomocí přístupového klíče se nezdařilo
passkey-authentication-trouble-description = Zkuste to znovu nebo použijte jinou možnost přihlášení.
passkey-authentication-trouble-link = Jak používat přístupové klíče
passkey-authentication-error-not-allowed = Přihlášení pomocí přístupového klíče selhalo nebo je nedostupné. Zkuste to znovu nebo zvolte jiný způsob.
passkey-authentication-error-not-allowed-existing = Nastavení přístupového klíče není u tohoto zařízení k dispozici. Zkuste to prosím znovu nebo zvolte jinou metodu.
passkey-authentication-error-timeout = Vypršel časový limit požadavku na přístupový klíč. Zkuste to prosím znovu.
passkey-authentication-error-timeout-v2 = Vypršela časová lhůta pro přihlášení pomocí přístupového klíče. Zkuste to znovu.
passkey-authentication-error-not-supported-v2 = Váš prohlížeč nebo zařízení nepodporuje přístupové klíče.
passkey-authentication-error-security = Na této stránce nelze použít přístupové klíče. Zkontrolujte, zda jste na správné zabezpečené stránce, a zkuste to znovu.
passkey-authentication-error-invalid-state = S vaším přístupovým klíčem se něco pokazilo. Zkuste to znovu nebo použijte jinou metodu přihlášení.
passkey-authentication-error-not-readable = Nepodařilo se nám přistoupit k ověřovacímu modulu. Zkuste to znovu nebo použijte jinou metodu přihlášení.
passkey-authentication-error-unexpected = Něco se pokazilo. Zkuste to znovu nebo zvolte jiný způsob přihlášení.
passkey-authentication-error-not-found = Přístupový klíč nebyl rozpoznán. Použije jinou metodu přihlášení.


connect-another-device-signed-in-header = Jste přihlášen(a) do { -brand-firefox(case: "gen") }
connect-another-device-email-confirmed-banner = E-mail potvrzen
connect-another-device-signin-confirmed-banner = Přihlášení potvrzeno
connect-another-device-signin-to-complete-message = Pro dokončení nastavení se přihlaste do { -brand-firefox(case: "gen") }
connect-another-device-signin-link = Přihlásit se
connect-another-device-still-adding-devices-message = Potřebujete přidat zařízení? Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } na jiném zařízení
connect-another-device-signin-another-device-to-complete-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } na jiném zařízení
connect-another-device-get-data-on-another-device-message = Chcete mít své panely, záložky a hesla na dalším zařízení?
connect-another-device-cad-link = Připojte další zařízení
connect-another-device-not-now-link = Teď ne
connect-another-device-android-complete-setup-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } pro Android
connect-another-device-ios-complete-setup-message = Pro dokončení nastavení se přihlaste k { -brand-firefox(case: "dat") } pro iOS
connect-another-device-page-title = Připojení dalšího zařízení


cookies-disabled-header = Je vyžadováno místní úložiště a cookies
cookies-disabled-enable-prompt-2 = Abyste mohli používat { -product-mozilla-account(capitalization: "lower", case: "acc") }, povolte prosím cookies a local storage. Díky tomu si vás budeme moci zapamatovat mezi jednotlivými relacemi.
cookies-disabled-button-try-again = Zkusit znovu
cookies-disabled-learn-more = Zjistit více
cookies-disabled-page-title = Jsou vyžadovány cookies a místní úložiště


index-page-title = Přihlášení nebo vytvoření účtu
index-header = Zadejte svoji e-mailovou adresu
index-sync-header = Pokračovat do svého { -product-mozilla-account(capitalization: "lower", case: "gen") }
index-sync-subheader = Synchronizujte svá hesla, panely a záložky všude, kde používáte { -brand-firefox }.
index-relay-header = Vytvoření e-mailové masky
index-relay-subheader = Uveďte e-mailovou adresu, na kterou chcete přeposílat e-maily z maskovaného e-mailu.
index-subheader-with-servicename = Pokračovat do služby { $serviceName }
index-subheader-default = Pokračujte do nastavení účtu
index-cta = Přihlásit nebo registrovat
index-account-info = { -product-mozilla-account } odemyká přístup k dalším produktům { -brand-mozilla(case: "gen") }, které chrání soukromí.
index-email-input =
    .label = Zadejte svoji e-mailovou adresu
index-account-delete-success = Účet byl úspěšně smazán
index-delete-sync-data-success = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }.
index-delete-sync-data-success-still-signed-in = Synchronizovaná data byla smazána ze serverů aplikace { -brand-mozilla }. Data se budou zpětně synchronizovat všude, kde jste ještě přihlášeni.
index-email-bounced = Odeslaná potvrzující e-mailová zpráva se právě vrátila zpět. Nemáte překlep v e-mailové adrese?


inline-passwordless-sync-setup-page-title = Chcete příště přeskočit zadávání hesla?
inline-passwordless-sync-setup-success-banner-v2 = Přihlášení proběhlo úspěšně a synchronizace je aktivní
inline-passwordless-sync-setup-heading = Chcete příště přeskočit zadávání hesla?
inline-passwordless-sync-setup-description = Tento přístupový kód vám umožní rychlejší přihlášení.
inline-passwordless-sync-setup-enable-button = Povolit přístupový klíč
inline-passwordless-sync-setup-enabling = Zapínání…
inline-passwordless-sync-setup-not-now-button = Teď ne
inline-passwordless-sync-setup-success-alert-v2 = Tento přístupový klíč umožňuje přihlášení a synchronizaci bez hesla
inline-passwordless-sync-setup-error-cancelled = Potvrzení přístupového klíče nebylo dokončeno
inline-passwordless-sync-setup-error-cancelled-description = Potvrďte svou totožnost přístupovým klíčem, abyste příště nemuseli zadávat heslo.
inline-passwordless-sync-setup-error-generic-v2 = Tento přístupový klíč se nepodařilo nastavit pro přihlášení se synchronizací. Příště budete potřebovat heslo.


inline-recovery-key-setup-create-error = Jejda! Obnovovací klíč se pro váš účet nepodařilo vytvořit. Zkuste to prosím znovu později.
inline-recovery-key-setup-recovery-created = Obnovovací klíč k účtu byl vytvořen
inline-recovery-key-setup-download-header = Zabezpečte svůj účet
inline-recovery-key-setup-download-subheader = Stáhněte a uložte jej
inline-recovery-key-setup-download-info = Uložte si tento klíč na místo, které si budete pamatovat — později se na tuto stránku nebudete moci vrátit.
inline-recovery-key-setup-hint-header = Bezpečnostní doporučení
inline-recovery-key-setup-create-page-title = Vytvoření obnovovacího klíče k účtu
inline-recovery-key-setup-download-page-title = Stažení obnovovacího klíče k účtu
inline-recovery-key-setup-hint-page-title = Přidání nápovědy k obnovovacímu klíči
inline-recovery-setup-choice-page-title = Výběr způsobu obnovení
inline-recovery-setup-download-codes-page-title = Uložení záložních kódů
inline-recovery-setup-confirm-code-page-title = Potvrzení záložních kódů
inline-recovery-setup-phone-number-page-title = Přidání telefonního čísla pro obnovení
inline-recovery-setup-phone-code-page-title = Potvrzení telefonního čísla pro obnovení
inline-recovery-setup-complete-page-title = Dvoufázové ověřování je zapnuto


inline-totp-setup-cancel-setup-button = Zrušit nastavení
inline-totp-setup-continue-button = Pokračovat
inline-totp-setup-add-security-link = Přidejte do svého účtu další úroveň zabezpečení tím, že budete vyžadovat ověřovací kódy z jedné z <authenticationAppsLink>těchto ověřovacích aplikací</authenticationAppsLink>.
inline-totp-setup-enable-two-step-authentication-default-header-2 = Povolte dvoufázové ověření <span>a pokračujte do nastavení účtu</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Povolte dvoufázové ověření <span>a pokračujte do služby { $serviceName }</span>
inline-totp-setup-ready-button = Připraveno
inline-totp-setup-show-qr-custom-service-header-2 = Naskenujte ověřovací kód <span>a pokračujte do služby { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = Ručně zadejte kód <span>a pokračujte do služby { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = Naskenujte ověřovací kód a <span>pokračujte do nastavení účtu</span>
inline-totp-setup-no-qr-default-service-header-2 = Ručně zadejte kód a <span>pokračujte do nastavení účtu</span>
inline-totp-setup-enter-key-or-use-qr-instructions = Zadejte tento tajný klíč do aplikace pro ověřování. <toggleToQRButton>Naskenovat místo toho QR kód?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = Naskenujte QR kód ve své ověřovací aplikaci, a poté zadejte ověřovací kód, který poskytuje. <toggleToManualModeButton>Nemůžete naskenovat kód?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = Po dokončení začne generovat ověřovací kódy, které můžete zadat.
inline-totp-setup-security-code-placeholder = Ověřovací kód
inline-totp-setup-code-required-error = Je vyžadován ověřovací kód
tfa-qr-code-alt = Pro nastavení dvoufázového ověřování v podporovaných aplikacích použijte kód { $code }.
inline-totp-setup-page-title = Dvoufázové ověřování
inline-totp-setup-intro-page-title = Nastavení dvoufázového ověřování
inline-totp-setup-enrol-page-title = Připojení ověřovací aplikace


page-not-found-heading = Stránka nebyla nalezena
page-not-found-description = Požadovaná stránka nebyla nalezena. Byli jsme o tom informováni a opravíme všechny nefunkční odkazy.
page-not-found-home-button = Domů
page-not-found-page-title = Stránka nebyla nalezena


pair-auth-allow-heading-text = Přihlásili jste se právě do { -brand-firefox(case: "gen") }?
pair-auth-allow-confirm-button = Ano, schválit zařízení
pair-auth-allow-refuse-device-link = Pokud jste to nebyli vy, <a>změňte si heslo</a>
pair-auth-allow-page-title = Schválení přihlášení aplikace { -brand-firefox }


pair-auth-complete-heading = Zařízení připojeno
pair-auth-complete-now-syncing-device-text = Nyní synchronizujete: { $deviceFamily } ({ $deviceOS })
pair-auth-complete-sync-benefits-text = Nyní máte přístup k otevřeným panelům, heslům a záložkám na všech svých zařízeních.
pair-auth-complete-see-tabs-button = Zobrazit panely ze synchronizovaných zařízení
pair-auth-complete-manage-devices-link = Správa zařízení


pair-auth-complete-send-tab-heading = Jste připraveni odeslat několik panelů
pair-auth-complete-send-tab-device-connected = { $deviceFamily } pro { $deviceOS } je připojený.
pair-auth-complete-send-tab-benefits = Můžete si mezi zařízeními okamžitě sdílet otevřené panely, hesla a záložky.
pair-auth-complete-page-title = Zařízení připojeno
pair-auth-complete-send-tab-page-title = Panely můžete odeslat


auth-totp-heading-w-default-service = Zadejte ověřovací kód <span>pro pokračování do nastavení účtu</span>
auth-totp-heading-w-custom-service = Zadejte ověřovací kód <span>a pokračujte do služby { $serviceName }</span>
auth-totp-instruction = Otevřete svoji ověřovací aplikaci a zadejte ověřovací kód, který vám poskytne.
auth-totp-input-label = Zadejte šestimístný kód
auth-totp-confirm-button = Potvrdit
auth-totp-code-required-error = Je vyžadován ověřovací kód
auth-totp-page-title = Spárováno s dvoufázovým ověřováním


pair-wait-for-supp-heading-text = Je požadováno schválení <span>z vašeho dalšího zařízení</span>
pair-wait-for-supp-page-title = Schválit na dalším zařízení


pair-failure-header-v2 = Párování zařízení se nezdařilo
pair-failure-message-v2 = Nastavení se nepodařilo dokončit. Přihlaste se prosím pomocí své e-mailové adresy.
pair-failure-try-again-link = Zkusit znovu
pair-failure-page-title = Párování se zařízením selhalo


pair-sync-header = Synchronizujte { -brand-firefox(case: "acc") }  se svým telefonem či tabletem
pair-cad-header-v2 = Připojit další zařízení
pair-already-have-firefox-paragraph = Už máte { -brand-firefox } na telefonu nebo tabletu?
pair-sync-your-device-button = Synchronizovat zařízení
pair-or-download-subheader = Nebo stáhnout
pair-scan-to-download-message = Naskenujte a stáhněte si { -brand-firefox } pro mobil, nebo si pošlete <linkExternal>odkaz ke stažení</linkExternal>.
pair-not-now-button = Teď ne
pair-take-your-data-message = Vezměte si své panely, záložky a hesla všude tam, kde používáte { -brand-firefox }.
pair-get-started-button = Začít
pair-qr-code-aria-label = QR kód


pair-choice-subheader = Synchronizujte si svůj { -brand-firefox(case: "acc") }
pair-choice-description = Prohlížejte si uložená hesla, otevřené panely, historii prohlížení a další údaje — na všech svých zařízeních.
pair-choice-header-send-tab = Stáhněte si nebo otevřete { -brand-firefox(case: "acc") } na zařízení, na které chcete panely odeslat
pair-choice-legend = Pro pokračování zvolte:
pair-choice-has-mobile-title = Už mám { -brand-firefox } pro mobilní zařízení
pair-choice-has-mobile-description = Pokud už máte aplikaci { -brand-firefox } na svém mobilním zařízení, spusťte synchronizaci.
pair-choice-needs-mobile-title = Nemám { -brand-firefox } pro mobilní zařízení
pair-choice-needs-mobile-description = Stáhněte si aplikaci { -brand-firefox } do svého mobilního zařízení, a poté spusťte synchronizaci.
pair-choice-continue-button = Pokračovat
pair-signed-in-successfully = Přihlášení bylo úspěšné!
pair-account-created-now-syncing = Účet byl vytvořen. Nyní probíhá synchronizace.
pair-password-created-now-syncing = Heslo vytvořeno. Nyní probíhá synchronizace.


pair-download-subheader = Stáhněte si { -brand-firefox(case: "acc") } pro mobilní zařízení
pair-download-description = Pro synchronizaci aplikace { -brand-firefox } do svého telefonu nebo tabletu si nejdříve stáhněte aplikaci { -brand-firefox } pro mobilní zařízení. Jak na to:
pair-download-step-scan-qr = <b>Krok { $stepNumber }</b>: Stáhněte si aplikaci { -brand-firefox } naskenováním tohoto QR kódu pomocí fotoaparátu svého mobilního zařízení:
pair-download-step-continue-sync = <b>Krok { $stepNumber }</b>: Zvolte „Pokračovat“ pro synchronizaci aplikace { -brand-firefox } s vaším mobilním zařízením.
pair-continue-to-sync-button = Pokračovat se synchronizací
pair-choice-page-title = Připojení dalšího zařízení
pair-choice-send-tab-page-title = Posílání panelů do jiného zařízení
pair-download-page-title = Stáhněte si { -brand-firefox(case: "acc") } pro mobilní zařízení


pair-success-header-2 = Zařízení připojeno
pair-success-message-2 = Párování dokončeno.
pair-success-tab-close-message = Tento panel { -brand-firefox } automaticky zavře.
pair-success-page-title = Zařízení připojeno


pair-supp-allow-heading-text = Potvrdit párování <span>pro { $email }</span>
pair-supp-allow-confirm-button = Potvrdit párování
pair-supp-allow-cancel-link = Zrušit
pair-supp-allow-page-title = Potvrzení párování


pair-wait-for-auth-heading-text = Je požadováno schválení <span>z vašeho dalšího zařízení</span>
pair-wait-for-auth-page-title = Schválení na dalším zařízení


pair-unsupported-header = Spárovat pomocí aplikace
pair-unsupported-message = Použili jste systémový fotoaparát? Párování je potřeba zahájit z { -brand-firefox(case: "gen") }.
pair-unsupported-oops-header = Jejda! Zdá se, že nepoužíváte { -brand-firefox(case: "acc") }.
pair-unsupported-switch-to-firefox = Přepněte na { -brand-firefox } a otevřete tuto stránku, abyste připojili další zařízení.
pair-unsupported-oops-mobile = Jejda! Zdá se, že nepoužíváte { -brand-firefox(case: "acc") }.
pair-unsupported-connecting-mobile-header-v2 = Propojení mobilního zařízení s vaším { -product-mozilla-account(capitalization: "lower", case: "ins") }
pair-unsupported-connecting-mobile-instructions-v2 = Otevřete { -brand-firefox } na svém počítači, navštivte <b>firefox.com/pair</b> a postupujte podle pokynů na obrazovce pro připojení svého mobilního zařízení.
pair-unsupported-learn-more-link-v2 = Zjistit více
pair-unsupported-desktop-firefox-fallback-header-v2 = Jejda! Něco se pokazilo.
pair-unsupported-desktop-firefox-fallback-message-v2 = Zavřete prosím tento panel a zkuste to znovu.
pair-unsupported-desktop-non-firefox-page-title = Vyžadován { -brand-firefox }
pair-unsupported-system-camera-page-title = Párování pomocí aplikace
pair-unsupported-mobile-page-title = Připojení vašeho mobilního zařízení
pair-unsupported-desktop-firefox-fallback-page-title = Něco se pokazilo


pair2-authority-approve-sign-in-heading = Schválit přihlášení?
pair2-authority-approve-sign-in-confirm-button = Ano, schválit přihlášení
pair2-authority-approve-sign-in-change-password = Nejste to vy? <changePassword>Změňte si své heslo</changePassword>
pair2-authority-approve-sign-in-page-title = Potvrzení přihlášení


pair2-authority-continue-on-mobile-heading = Pokračujte na svém mobilním zařízení
pair2-authority-continue-on-mobile-description = Postupujte podle pokynů na telefonu či tabletu.
pair2-authority-continue-on-mobile-cancel-button = Zrušit
pair2-authority-continue-on-mobile-page-title = Pokračujte na svém mobilním zařízení


pair2-authority-download-firefox-heading = Otevřete { -brand-firefox(case: "acc") } pro synchronizaci
pair2-authority-download-firefox-instruction-v2 = Chcete-li nastavit synchronizaci mezi zařízeními, spusťte na tomto zařízení { -brand-firefox(case: "acc") } a přejděte na <b>firefox.com/pair</b>.
pair2-authority-download-firefox-cta = Stáhnout { -brand-firefox }
pair2-authority-download-firefox-page-title = Otevřete { -brand-firefox(case: "acc") } a synchronizujte


pair2-authority-scan-qr-heading = Naskenujte a připojte své mobilní zařízení
pair2-authority-scan-qr-instruction = Naskenujte QR kód svým telefonem nebo tabletem a synchronizujte své záložky, panely a další data ve { -brand-firefox(case: "loc") }.
pair2-authority-scan-qr-code-aria-label = QR kód pro připojení vašeho mobilního zařízení
pair2-authority-scan-qr-other-ways-link = Jiné možnosti přihlášení
pair2-authority-scan-qr-skip-button = Nyní přeskočit
pair2-authority-scan-qr-page-title = Naskenováním připojte mobilní zařízení


pair2-authority-sync-success-heading-v2 = Vaše zařízení je připojeno
pair2-authority-sync-success-description-v2 = Probíhá synchronizace. Zobrazení synchronizovaných dat může chvíli trvat. Mezitím můžete klidně pokračovat v prohlížení.
pair2-authority-sync-success-sync-settings-button-v2 = Spravovat nastavení synchronizace
pair2-authority-sync-success-page-title = Zařízení připojeno


pair2-authority-timeout-and-cancel-timeout-heading = Stále chcete připojit zařízení?
pair2-authority-timeout-and-cancel-timeout-description = Zdá se, že vypršel časový limit. Zkuste to znovu, pokud stále chcete připojit své mobilní zařízení a synchronizovat svá data { -brand-firefox(case: "gen") }.
pair2-authority-timeout-and-cancel-cancelled-heading = Zrušeno
pair2-authority-timeout-and-cancel-canceled-description = Pokud změníte názor nebo chcete připojit jiné zařízení, zkuste to znovu.
pair2-authority-timeout-and-cancel-try-again-button = Zkusit znovu
pair2-authority-timeout-and-cancel-sync-settings-button = Nastavení synchronizace
pair2-authority-timeout-and-cancel-timeout-page-title = Čas pro spojení vypršel
pair2-authority-timeout-and-cancel-cancelled-page-title = Párování bylo zrušeno


pair2-supplicant-approve-sign-in-heading = Poslední krok k synchronizaci
pair2-supplicant-approve-sign-in-instruction = Schvalte přihlášení na svém počítači.
pair2-supplicant-approve-sign-in-cancel-button = Zrušit
pair2-supplicant-approve-sign-in-page-title = Poslední krok k synchronizaci


pair2-supplicant-connect-this-device-heading = Připojit toto zařízení k vašemu účtu?
pair2-supplicant-connect-this-device-connect-button = Připojit
pair2-supplicant-connect-this-device-cancel-button = Zrušit
pair2-supplicant-connect-this-device-page-title = Připojení tohoto zařízení


pair2-supplicant-download-firefox-heading-v2 = Otevřít { -brand-firefox } na tomto zařízení
pair2-supplicant-download-firefox-description-v2 = Stáhněte si { -brand-firefox(case: "acc") } a synchronizujte záložky, historii a další data mezi zařízeními.
pair2-supplicant-download-firefox-continue-button = Pokračujte za { -brand-firefox(case: "gen") }
pair2-supplicant-download-firefox-opening-button = Spouští se { -brand-firefox }…
pair2-supplicant-download-firefox-download-button = Stáhnout { -brand-firefox }
pair2-supplicant-download-firefox-have-firefox-button = Již mám { -brand-firefox }
pair2-supplicant-download-firefox-learn-more-link = Zjistit více
pair2-supplicant-download-firefox-page-title = Spustíte { -brand-firefox(case: "acc") } v tomto zařízení


pair2-supplicant-connect-hint-page-title = Dokončení párování v aplikaci


pair2-supplicant-ready-to-scan-heading = Pro připojení zařízení
pair2-supplicant-ready-to-scan-instruction = Na počítači otevřete { -brand-firefox(case: "acc") }, přejděte na <b>firefox.com/pair</b> a podle pokynů na obrazovce připojte toto mobilní zařízení.
pair2-supplicant-ready-to-scan-learn-more-link = Zjistit více
pair2-supplicant-ready-to-scan-page-title = Připraveno na skenování


pair2-supplicant-sync-success-heading = Vaše zařízení je připojeno
pair2-supplicant-sync-success-description-v2 = Probíhá synchronizace. Zobrazení synchronizovaných dat může chvíli trvat. Mezitím můžete klidně pokračovat v prohlížení.
pair2-supplicant-sync-success-page-title = Zařízení připojeno


pair2-supplicant-timeout-and-cancel-timeout-heading = Zdá se, že vypršel časový limit
pair2-supplicant-timeout-and-cancel-timeout-description = Chcete-li připojit své mobilní zařízení a synchronizovat data { -brand-firefox(case: "gen") }, přejděte na svém počítači na stránku <b>firefox.com/pair</b>.
pair2-supplicant-timeout-and-cancel-cancelled-heading = Zrušeno
pair2-supplicant-timeout-and-cancel-canceled-description = Pro připojení svého zařízení prosím navštivte <b>firefox.com/pair</b> na svém počítači.
pair2-supplicant-timeout-and-cancel-signed-in-heading = Na tomto zařízení už jste přihlášeni
pair2-supplicant-timeout-and-cancel-signed-in-description = Chcete-li se připojit k účtu na počítači, odhlaste se na tomto zařízení z { -brand-firefox(case: "gen") } a poté na počítači přejděte na <b>firefox.com/pair</b> a dokončete přihlášení.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Čas pro spojení vypršel
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Párování bylo zrušeno
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Zařízení je již přihlášeno


permissions-heading = Služba { $serviceName } požaduje přístup k:
permissions-label-email = E-mailová adresa
permissions-label-display-name = Zobrazované jméno
permissions-label-avatar = Profilový obrázek
permissions-continue-button = Pokračovat
permissions-cancel-button = Zrušit
permissions-page-title = Kontrola oprávnění


force-password-change-heading = Změňte si prosím heslo
force-password-change-info = Na vašem { -product-mozilla-account(case: "gen") } jsme zaznamenali podezřelou aktivitu. Vytvořte si prosím nové heslo, abychom váš účet ochránili. Pomocí tohoto hesla se znovu přihlásíte ke všem službám svého { -product-mozilla-account(case: "gen") }.
force-password-change-data-info = O synchronizovanou historii, záložky, přihlašovací údaje ani další osobní data nepřijdete.
force-password-change-page-title = Změna hesla


service-welcome-signup-success-banner = { -product-mozilla-account } potvrzen
service-welcome-signin-success-banner = Přihlášení bylo úspěšné!
service-welcome-vpn-heading = Další: Zapněte VPN
service-welcome-vpn-description = Ještě jeden krok k posílení ochrany soukromí ve vašem prohlížeči. Přejděte do otevřeného panelu a zapněte jej.
service-welcome-vpn-page-title = Zapnout VPN


set-password-heading-v2 = Pro potřeby synchronizace si vytvořte heslo
set-password-info-v2 = Tím se vaše data zašifrují. Musí se lišit od hesla k účtu { -brand-google } nebo { -brand-apple }.


set-password-passwordless-info = Toto heslo slouží k zašifrování vašich synchronizovaných dat a jejich bezpečí.
set-password-page-title = Vytvořit heslo pro synchronizaci


third-party-auth-callback-message = Čekejte prosím, budete přesměrováni na autorizovanou aplikaci.


account-recovery-confirm-key-heading = Zadejte váš obnovovací klíč k účtu
account-recovery-confirm-key-instruction = Tento klíč obnovuje vaše zašifrovaná data o prohlížení, jako jsou hesla a záložky, ze serverů { -brand-firefox(case: "gen") }.
account-recovery-confirm-key-input-label =
    .label = Zadejte 32místný obnovovací klíč
account-recovery-confirm-key-hint = Vaše nápověda k uložení je:
account-recovery-confirm-key-button-2 = Pokračovat
account-recovery-lost-recovery-key-link-2 = Nemůžete najít svůj obnovovací klíč k účtu?
account-recovery-confirm-key-page-title = Obnovit heslo pomocí obnovovacího klíče


complete-reset-pw-header-v2 = Vytvořte si nové heslo
complete-reset-password-success-alert = Heslo nastaveno
complete-reset-password-error-alert = Vaše heslo se nepodařilo nastavit
complete-reset-pw-recovery-key-link = Použít obnovovací klíč
reset-password-complete-banner-heading = Vaše heslo bylo obnoveno.
reset-password-complete-banner-message = Abyste předešli budoucím problémům s přihlášením, nezapomeňte si v nastavení { -product-mozilla-account(capitalization: "lower", case: "gen") } vygenerovat nový obnovovací klíč k účtu.
complete-reset-password-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
complete-reset-password-page-title = Nastavit nové heslo
confirm-backup-code-reset-password-input-label = Zadejte 10místný kód
confirm-backup-code-reset-password-confirm-button = Potvrdit
confirm-backup-code-reset-password-subheader = Zadejte záložní ověřovací kód
confirm-backup-code-reset-password-instruction = Zadejte jeden z jednorázových kódů, které jste uložili při nastavení dvoufázového ověřování.
confirm-backup-code-reset-password-locked-out-link = Ztratili jste přístup?
confirm-backup-code-reset-password-page-title = Obnova hesla pomocí záložního kódu


confirm-reset-password-with-code-heading = Zkontrolujte svou e-mailovou schránku
confirm-reset-password-with-code-instruction = Potvrzovací kód jsme odeslali na adresu <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = Zadejte 8místný kód do 10 minut
confirm-reset-password-otp-submit-button = Pokračovat
confirm-reset-password-otp-resend-code-button = Znovu odeslat kód
confirm-reset-password-otp-different-account-link = Použít jiný účet
confirm-reset-password-with-code-page-title = Zkontrolujte e-mail a obnovte heslo


confirm-totp-reset-password-header = Obnovit heslo
confirm-totp-reset-password-subheader-v2 = Zadejte kód pro dvoufázové ověření
confirm-totp-reset-password-instruction-v2 = Pro obnovení hesla se podívejte do své <strong>ověřovací aplikace</strong>.
confirm-totp-reset-password-trouble-code = Problém se zadáváním kódu?
confirm-totp-reset-password-confirm-button = Potvrdit
confirm-totp-reset-password-input-label-v2 = Zadejte šestimístný kód
confirm-totp-reset-password-use-different-account = Použít jiný účet
confirm-totp-reset-password-page-title = Obnova hesla pomocí dvoufázového ověřování


password-reset-flow-heading = Obnovení hesla
password-reset-forgot-heading = Nepamatujete si heslo?
password-reset-alternatives-body = <signInLink>Zkuste se přihlásit přes { -brand-google }, { -brand-apple } nebo pomocí přístupového klíče.</signInLink> Případně zadejte svůj e-mail a my vám pošleme kód k obnovení hesla.
password-reset-email-input =
    .label = Zadejte svoji e-mailovou adresu
password-reset-submit-button-2 = Pokračovat
password-reset-data-recovery-warning = Obnovení hesla může ovlivnit možnost obnovy synchronizovaných dat prohlížeče. <learnMoreLink>Další informace</learnMoreLink>
password-reset-flow-page-title = Obnova hesla


reset-password-complete-header = Vaše heslo bylo obnoveno
reset-password-confirmed-cta = Pokračovat do služby { $serviceName }
reset-password-confirmed-page-title = Obnova hesla dokončena


password-reset-recovery-method-header = Obnovit heslo
password-reset-recovery-method-subheader = Vyberte způsob obnovení
password-reset-recovery-method-details = Ujistěte se, že jste to vy, kdo používá vaše metody obnovy.
password-reset-recovery-method-phone = Telefon pro obnovení
password-reset-recovery-method-code = Záložní ověřovací kódy
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] Zbývá { $numBackupCodes } kód
        [few] Zbývají { $numBackupCodes } kódy
       *[other] Zbývá { $numBackupCodes } kódů
    }
password-reset-recovery-method-send-code-error-heading = Došlo k problému s odesláním kódu do telefonu pro obnovení
password-reset-recovery-method-send-code-error-description = Zkuste to prosím později nebo použijte záložní ověřovací kódy.
password-reset-recovery-method-page-title = Obnova hesla pomocí metody pro obnovení


reset-password-recovery-phone-flow-heading = Obnovit heslo
reset-password-recovery-phone-heading = Zadejte obnovovací kód
reset-password-recovery-phone-instruction-v3 = Na telefonní číslo končící číslicemi <span>{ $lastFourPhoneDigits }</span> byl odeslán šestimístný kód formou textové zprávy. Tento kód vyprší po 5 minutách. Tento kód s nikým nesdílejte.
reset-password-recovery-phone-input-label = Zadejte šestimístný kód
reset-password-recovery-phone-code-submit-button = Potvrdit
reset-password-recovery-phone-resend-code-button = Znovu odeslat kód
reset-password-recovery-phone-resend-success = Kód byl odeslán
reset-password-recovery-phone-locked-out-link = Ztratili jste přístup?
reset-password-recovery-phone-send-code-error-heading = Při odesílání kódu se vyskytl problém
reset-password-recovery-phone-code-verification-error-heading = Váš kód se nepodařilo ověřit
reset-password-recovery-phone-general-error-description = Prosím zopakujte pokus později
reset-password-recovery-phone-invalid-code-error-description = Kód je neplatný nebo jeho platnost vypršela.
reset-password-recovery-phone-invalid-code-error-link = Chcete místo toho použít záložní ověřovací kódy?
reset-password-recovery-phone-page-title = Obnova hesla pomocí telefonního čísla pro obnovení
reset-password-with-recovery-key-verified-page-title = Heslo bylo úspěšně obnoveno
reset-password-complete-new-password-saved = Nové heslo uloženo!
reset-password-complete-recovery-key-created = Nový obnovovací klíč k účtu byl vytvořen. Stáhněte si ho a uložte.
reset-password-complete-recovery-key-download-info = Tento klíč je nezbytný pro obnovu dat v případě, že zapomenete své heslo. <b>Hned si ho stáhněte a bezpečně uložte, později už k němu nebudete moci přistupovat.</b>
reset-password-with-recovery-key-verified-hint-page-title = Přidání nápovědy k obnovovacímu klíči


server-error-heading = Chyba 500
server-error-description = Ach ne, něco se tam pokazilo. Byli jsme o tom informováni a začneme pracovat na opravě.
server-error-home-button = Domů
server-error-page-title = Chyba serveru


error-label = Chyba:
validating-signin = Ověřuje se přihlášení…
complete-signin-error-header = Chyba při potvrzení
signin-link-expired-header = Platnost odkazu pro potvrzení vypršela
signin-link-expired-message-2 = Odkaz, na který jste klepli, vypršel nebo byl již použit.
complete-signin-error-page-title = Chyba při potvrzení přihlášení
complete-signin-validating-page-title = Potvrzení přihlášení


signin-password-page-title = Zadání hesla
signin-cached-page-title = Přihlášení
signin-alternative-auth-page-title = Výběr způsobu přihlášení
signin-password-needed-header-2 = Zadejte své heslo <span>k účtu { -product-mozilla-account }</span>
signin-button-start-syncing = Spustit synchronizaci
signin-subheader-without-logo-with-servicename = Pokračovat do služby { $serviceName }
signin-subheader-without-logo-default = Pokračujte do nastavení účtu
signin-button = Přihlásit se
signin-header = Přihlásit se
signin-use-a-different-account-link = Použít jiný účet
signin-forgot-password-link = Zapomněli jste heslo?
signin-password-button-label = Heslo
signin-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
signin-code-expired-error = Platnost kódu vypršela. Přihlaste se prosím znovu.
signin-recovery-error = Něco se pokazilo. Přihlaste se prosím znovu.
signin-account-locked-banner-heading = Obnovit heslo
signin-account-locked-banner-description = Váš účet jsme uzamkli, abychom ho ochránili před podezřelou aktivitou.
signin-account-locked-banner-link = Před přihlášením si obnovte heslo


report-signin-link-damaged-body = V odkazu, na který jste klepli, chyběly znaky a váš e-mailový klient jej mohl poškodit. Pečlivě si adresu zkopírujte a zkuste to znovu.
report-signin-header = Nahlásit neoprávněné přihlášení?
report-signin-body = Obdrželi jste e-mail o pokusu o přihlášení do vašeho účtu. Chcete tuto aktivitu nahlásit jako podezřelou?
report-signin-submit-button = Nahlásit aktivitu
report-signin-support-link = Proč se to stalo?
report-signin-error = Omlouváme se, ale při odesílání hlášení nastal problém.
report-signin-page-title = Nahlášení neoprávněného přihlášení
signin-bounced-header = Omlouváme se, váš účet byl uzamčen.
signin-bounced-message = Potvrzovací e-mail, který jsme poslali na adresu { $email }, se vrátil zpět. Uzamkli jsme proto váš účet, abychom ochránili vaše data { -brand-firefox(case: "gen") }.
signin-bounced-help = Pokud se jedná o platnou e-mailovou adresu, <linkExternal>dejte nám vědět</linkExternal> a my vám pomůžeme odemknout váš účet.
signin-bounced-create-new-account = Už tento e-mail nevlastníte? Vytvořte si nový účet
back = Zpět
signin-bounced-page-title = Účet je uzamčen


signin-passkey-fallback-header = Dokončit přihlášení
signin-passkey-fallback-heading = Pro synchronizaci zadejte své heslo
signin-passkey-fallback-body = Aby byla vaše data v bezpečí, musíte při použití tohoto přístupového klíče zadat své heslo.
signin-passkey-fallback-password-label = Heslo
signin-passkey-fallback-continue = Pokračovat
signin-passkey-fallback-forgot-password-link = Zapomněli jste heslo?
signin-passkey-fallback-no-prf-heading = Na tomto zařízení je vyžadováno heslo
signin-passkey-fallback-no-prf-description = Tento prohlížeč nebo zařízení nedokáže k přihlášení k synchronizaci použít samotný přístupový klíč.
signin-passkey-fallback-unwrap-failed-heading = Váš přístupový kód nemohl odemknout synchronizaci
signin-passkey-fallback-unwrap-failed-description = Něco se nezdařilo, takže tentokrát budete muset zadat heslo.
signin-passkey-fallback-wrap-unusable-link = Zjistit více
signin-passkey-fallback-page-title = Pro synchronizaci zadejte své heslo


signin-passwordless-code-heading = Zadejte potvrzovací kód
signin-passwordless-code-subheading = Při použití tohoto kódu stačí k registraci jediný krok.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Vložte kód, který vám byl během { $expirationMinutes } minuty zaslán na adresu <email>{ $email }</email>.
        [few] Vložte kód, který vám byl během { $expirationMinutes } minut zaslán na adresu <email>{ $email }</email>.
       *[other] Vložte kód, který vám byl během { $expirationMinutes } minut zaslán na adresu <email>{ $email }</email>.
    }
signin-passwordless-code-input-label-v2 = Zadejte šestimístný kód
signin-passwordless-code-confirm-button = Potvrdit
signin-passwordless-code-required-error = Je vyžadován potvrzovací kód
signin-passwordless-code-expired = Platnost kódu vypršela?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekundu
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
signin-passwordless-code-resend-link = Zaslat e-mailem nový kód.
signin-passwordless-code-resend-error = Něco se pokazilo. Nový kód se nepodařilo odeslat.
signin-passwordless-code-other-account-link = Použít jiný účet


signup-passwordless-code-subheading = Při použití tohoto kódu stačí k registraci jediný krok.


signin-passwordless-totp-required = U vašeho účtu je zapnuto dvoufázové ověřování. Přihlaste se, prosím, pomocí svého hesla.
signin-passwordless-code-page-title = Přihlášení e-mailovým kódem
signup-passwordless-code-page-title = Registrace e-mailovým kódem


signin-recovery-method-header = Přihlásit se
signin-recovery-method-subheader = Vyberte způsob obnovení
signin-recovery-method-details = Ujistěte se, že jste to vy, kdo používá vaše metody obnovy.
signin-recovery-method-phone = Telefon pro obnovení
signin-recovery-method-code-v2 = Záložní ověřovací kódy
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] Zbývá { $numBackupCodes } kód
        [few] Zbývá { $numBackupCodes } kódy
       *[other] Zbývá { $numBackupCodes } kódů
    }
signin-recovery-method-send-code-error-heading = Nepodařilo se odeslat kód na vaše telefonní číslo
signin-recovery-method-send-code-error-description = Zkuste to prosím později nebo použijte záložní ověřovací kódy.
signin-recovery-method-page-title = Přihlášení pomocí obnovení přístupu


signin-recovery-code-heading = Přihlásit se
signin-recovery-code-sub-heading = Zadejte záložní ověřovací kód
signin-recovery-code-instruction-v3 = Zadejte jeden z jednorázových kódů, které jste uložili při nastavení dvoufázového ověřování.
signin-recovery-code-input-label-v2 = Zadejte 10místný kód
signin-recovery-code-confirm-button = Potvrdit
signin-recovery-code-phone-link = Použít telefon pro obnovení
signin-recovery-code-support-link = Ztratili jste přístup?
signin-recovery-code-required-error = Je vyžadován záložní ověřovací kód
signin-recovery-code-use-phone-failure = Došlo k problému s odesláním kódu do telefonu pro obnovení
signin-recovery-code-use-phone-failure-description = Zkuste to prosím později.
signin-recovery-code-page-title = Přihlášení záložním kódem


signin-recovery-phone-flow-heading = Přihlásit se
signin-recovery-phone-heading = Zadejte obnovovací kód
signin-recovery-phone-instruction-v3 = Na telefonní číslo končící číslicemi <span>{ $lastFourPhoneDigits }</span> byl odeslán šestimístný kód formou textové zprávy. Tento kód vyprší po 5 minutách. Tento kód s nikým nesdílejte.
signin-recovery-phone-input-label = Zadejte šestimístný kód
signin-recovery-phone-code-submit-button = Potvrdit
signin-recovery-phone-resend-code-button = Znovu odeslat kód
signin-recovery-phone-resend-success = Kód byl odeslán
signin-recovery-phone-locked-out-link = Ztratili jste přístup?
signin-recovery-phone-send-code-error-heading = Při odesílání kódu se vyskytl problém
signin-recovery-phone-code-verification-error-heading = Váš kód se nepodařilo ověřit
signin-recovery-phone-general-error-description = Prosím zopakujte pokus později
signin-recovery-phone-invalid-code-error-description = Kód je neplatný nebo jeho platnost vypršela.
signin-recovery-phone-invalid-code-error-link = Chcete místo toho použít záložní ověřovací kódy?
signin-recovery-phone-success-message = Přihlášení bylo úspěšné. Při opětovném použití svého telefonu pro obnovení mohou platit omezení.
signin-recovery-phone-page-title = Přihlášení přes telefon pro obnovení


signin-reported-header = Děkujeme za vaši ostražitost
signin-reported-message = Náš tým byl upozorněn. Zprávy jako tato nám pomáhají odrážet útočníky.
signin-reported-page-title = Nahlášené přihlášení


signin-token-code-heading-2 = Zadejte potvrzovací kód<span> pro váš { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
signin-token-code-instruction-v2 = Vložte během 5 minut kód, který vám byl zaslán na <email>{ $email }</email>.
signin-token-code-input-label-v2 = Zadejte šestimístný kód
signin-token-code-confirm-button = Potvrdit
signin-token-code-code-expired = Platnost kódu vypršela?
signin-token-code-resend-code-link = Zaslat e-mailem nový kód.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekundu
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
        [many] Odeslat nový kód e-mailem za { $seconds } sekund
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
signin-token-code-required-error = Je vyžadován potvrzovací kód
signin-token-code-resend-error = Něco se pokazilo. Nový kód se nepodařilo odeslat.
signin-token-code-instruction-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
signin-token-code-page-title = Potvrzení přihlášení kódem z e-mailu


signin-totp-code-header = Přihlásit se
signin-totp-code-subheader-v2 = Zadejte kód pro dvoufázové ověření
signin-totp-code-instruction-v4 = Podívejte se do své <strong>ověřovací aplikace</strong> a potvrďte přihlášení.
signin-totp-code-input-label-v4 = Zadejte šestimístný kód
signin-totp-code-aal-banner-header = Proč jste požádáni o ověření?
signin-totp-code-aal-banner-content = Pro váš účet jste nastavili dvoufázové ověřování, ale zatím jste se na tomto zařízení nepřihlásili pomocí kódu.
signin-totp-code-aal-sign-out = Odhlásit se na tomto zařízení
signin-totp-code-aal-sign-out-error = Omlouváme se, došlo k problému s odhlášením.
signin-totp-code-confirm-button = Potvrdit
signin-totp-code-other-account-link = Použít jiný účet
signin-totp-code-recovery-code-link = Problém se zadáváním kódu?
signin-totp-code-required-error = Je vyžadován ověřovací kód
signin-totp-code-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
signin-totp-code-page-title = Přihlášení s dvoufázovým ověřováním


signin-unblock-header = Autorizovat toto přihlášení
signin-unblock-body = Zkontrolujte autorizační kód, který jsme poslali na adresu { $email }.
signin-unblock-code-input = Zadejte autorizační kód
signin-unblock-submit-button = Pokračovat
signin-unblock-code-required-error = Je vyžadován autorizační kód
signin-unblock-code-incorrect-length = Autorizační kód musí obsahovat 8 znaků
signin-unblock-code-incorrect-format-2 = Autorizační kód může obsahovat pouze písmena a/nebo čísla
signin-unblock-resend-code-button = Žádný email jste neobdrželi? Znovu odeslat
signin-unblock-support-link = Proč se to stalo?
signin-unblock-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.
signin-unblock-page-title = Schválit přihlášení


confirm-signup-code-page-title-2 = Potvrzení e-mailové adresy
confirm-signup-code-heading-2 = Zadejte potvrzovací kód<span>pro svůj { -product-mozilla-account(capitalization: "lower", case: "acc") }</span>
confirm-signup-code-instruction-v2 = Vložte během 5 minut kód, který vám byl zaslán na <email>{ $email }</email>.
confirm-signup-code-input-label = Zadejte šestimístný kód
confirm-signup-code-confirm-button = Potvrdit
confirm-signup-code-sync-button = Spusťte synchronizaci
confirm-signup-code-code-expired = Platnost kódu vypršela?
confirm-signup-code-resend-code-link = Zaslat e-mailem nový kód.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Odeslat nový kód e-mailem za { $seconds } sekund
        [few] Odeslat nový kód e-mailem za { $seconds } sekundy
        [many] Odeslat nový kód e-mailem za { $seconds } sekund
       *[other] Odeslat nový kód e-mailem za { $seconds } sekund
    }
confirm-signup-code-success-alert = Účet byl úspěšně potvrzen
confirm-signup-code-is-required-error = Je vyžadován potvrzovací kód
confirm-signup-code-desktop-relay = { -brand-firefox } se vás pokusí po přihlášení přesměrovat na e-mailovou masku.


signup-heading-v2 = Vytvoření hesla
signup-relay-info = Heslo je potřeba pro bezpečnou správu e-mailových masek a pro přístup k bezpečnostním nástrojům { -brand-mozilla(case: "gen") }.
signup-sync-info = Synchronizujte svá hesla, záložky a další data všude, kde používáte { -brand-firefox }.
signup-sync-info-with-payment = Synchronizujte svá hesla, platební metody, záložky a další svá data všude, kde používáte { -brand-firefox }.
signup-change-email-link = Změna e-mailu
signup-page-title = Vytvoření účtu


signup-confirmed-sync-header = Synchronizace je zapnuta
signup-confirmed-sync-success-banner = { -product-mozilla-account } potvrzen
signup-confirmed-sync-button = Začít prohlížet
signup-confirmed-sync-description-with-payment-v2 = Vaše hesla, platební metody, adresy, záložky, historie a další data se mohou synchronizovat všude, kde používáte { -brand-firefox }.
signup-confirmed-sync-description-v2 = Vaše hesla, adresy, záložky, historie a další data se mohou synchronizovat všude, kde používáte { -brand-firefox }.
signup-confirmed-sync-add-device-link = Přidat další zařízení
signup-confirmed-sync-manage-sync-button = Správa synchronizace
signup-confirmed-sync-set-password-success-banner = Heslo pro synchronizaci vytvořeno
signup-confirmed-sync-page-title = Synchronizace zapnuta


update-firefox-heading = Je potřeba aktualizovat { -brand-firefox(case: "acc") }
update-firefox-description = Váš { -product-mozilla-account(capitalization: "lower") } využívá funkce, které vaše verze prohlížeče { -brand-firefox } nepodporuje. Chcete-li pokračovat, stáhněte si a nainstalujte nejnovější verzi prohlížeče { -brand-firefox }.
update-firefox-download-button = Stáhnout nejnovější verzi
update-firefox-page-title = Je potřeba aktualizovat { -brand-firefox(case: "acc") }
