



-brand-mozilla = Mozilla
-brand-firefox = Firefox
-product-firefox-accounts = Firefox-kontoar
-product-mozilla-account = Mozilla-konto
-product-mozilla-accounts =
    { $capitalization ->
        [uppercase] Mozilla-kontoar
       *[lowercase] Mozilla-kontoar
    }
-product-firefox-account = Firefox-konto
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
-app-store = App Store
-google-play = Google Play

app-something-went-wrong-heading = Noko gjekk gale
app-something-went-wrong-message = Vi har blitt varsla om problemet. Oppdater sida for å prøve på nytt.
app-error-id = Feil-ID: { $errorId }
app-error-details-summary = Feildetaljar
app-query-parameter-err-heading = Dårleg førespurnad: Ugyldige søkjeparametrar


app-footer-mozilla-logo-label = { -brand-mozilla }-logo
app-footer-privacy-notice = Personvernfråsegn for nettstaden
app-footer-terms-of-service = Tenestevilkår


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = Opnar i nytt vindauge


app-loading-spinner-aria-label-loading = Lastar…


app-logo-alt-3 =
    .alt = { -brand-mozilla } m-logo



badge-beta = Beta
badge-new = Ny


resend-code-success-banner-heading = Ein ny kode er sendt til e-posten din.
resend-link-success-banner-heading = Ei ny lenke er sendt til e-posten din.
resend-success-banner-description = Legg til { $accountsEmail } i kontaktane dine for å sikre problemfri levering.


button-back-aria-label = Tilbake
button-back-title = Tilbake


recovery-key-download-button-v4 = Last ned og hald fram
recovery-key-pdf-download-error = Klarte ikkje å laste ned kontogjenopprettingsnøkkelen din.


button-passkey-signin = Logg inn med passnøkkel
button-passkey-signin-loading = Loggar trygt inn…


dark-mode-toggle-light = Lyst
dark-mode-toggle-dark = Mørkt
dark-mode-toggle-system = System
dark-mode-toggle-label = Veksle tema


datablock-download =
    .message = Nedlasta
datablock-copy =
    .message = Kopiert
datablock-print =
    .message = Skrive ut


datablock-copy-success =
    { $count ->
        [one] Kode kopiert
       *[other] Kodar kopierte
    }
datablock-download-success =
    { $count ->
        [one] Kode lasta ned
       *[other] Kodar lasta ned
    }
datablock-print-success =
    { $count ->
        [one] Koden skriven ut
       *[other] Kodane skrivne ut
    }


datablock-inline-copy =
    .message = Kopiert


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (estimert)
device-info-block-location-region-country = { $region }, { $country } (estimert)
device-info-block-location-city-country = { $city }, { $country } (estimert)
device-info-block-location-country = { $country } (estimert)
device-info-block-location-unknown = Ukjend plassering
device-info-browser-os = { $browserName } på { $genericOSName }
device-info-browser-device = { $browserName } på { $deviceName }
device-info-ip-address = IP-adresse: { $ipAddress }


firefox-promo-banner-mobile-heading = Få { -brand-firefox } same kvar du er
firefox-promo-banner-mobile-description = Synkroniser fanene, bokmerka og passorda dine på tvers av einingane dine. I tillegg held alt fram med å vere trygt kryptert.
firefox-promo-banner-mobile-cta = Kople til ei eining
firefox-promo-banner-switch-heading = Rask å byte til. Lett å bruke.
firefox-promo-banner-switch-description = Når du byter til { -brand-firefox }, kan du ta med deg bokmerka, passorda, historikken, og meir, slik at du kan surfe utan å gå glipp av noko.
firefox-promo-banner-switch-cta = Byt til { -brand-firefox }


footer-nav-label = Botntekst
footer-nav-label-auth = Hjelp og tilbakemelding
footer-mozilla-link = { -brand-mozilla }
footer-help-link = Hjelp
footer-feedback-link = Tilbakemelding
footer-privacy-notice = Personvernfråsegn
footer-preferences-button-theme = Tema
footer-theme-system-default =
    { $currentTheme ->
        [dark] Systemstandard (mørkt)
       *[light] Systemstandard (lyst)
    }


form-password-with-inline-criteria-signup-new-password-label =
    .label = Passord
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-signup-submit-button = Lag konto
form-password-with-inline-criteria-reset-new-password =
    .label = Nytt passord
form-password-with-inline-criteria-confirm-password =
    .label = Stadfest passord
form-password-with-inline-criteria-reset-submit-button = Lag nytt passord
form-password-with-inline-criteria-old-password-label =
    .label = Gammalt passord
form-password-with-inline-criteria-change-password-submit-button = Endre passord
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Passord
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-set-password-submit-button = Start synkronisering
form-password-with-inline-criteria-match-error = Passorda samsvarar ikkje
form-password-with-inline-criteria-sr-too-short-message = Passord må innehalde minst 8 teikn.
form-password-with-inline-criteria-sr-not-email-message = Passord kan ikkje innehalde e-postadressa di.
form-password-with-inline-criteria-sr-not-common-message = Passord må ikkje vere eit vanleg brukt passord.
form-password-with-inline-criteria-sr-requirements-met = Innskrive passord respekterer alle passordkrav.
form-password-with-inline-criteria-sr-passwords-match = Innskrive passord samsvarar.


form-verify-code-default-error = Dette feltet er påkravd


form-verify-totp-disabled-button-title-numeric = Skriv inn { $codeLength }-sifra kode for å halde fram
form-verify-totp-disabled-button-title-alphanumeric = Skriv inn koden på { $codeLength } teikn for å halde fram
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Kontogjenopprettingsnøkkel for { -brand-firefox }
get-data-trio-title-backup-verification-codes = Reserve-autentiseringskodar
get-data-trio-download-2 =
    .aria-label = Last ned
    .title = Last ned
get-data-trio-copy-2 =
    .aria-label = Kopier
    .title = Kopier
get-data-trio-print-2 =
    .aria-label = Skriv ut
    .title = Skriv ut


alert-icon-aria-label =
    .aria-label = Varsel
icon-attention-aria-label =
    .aria-label = Merk
icon-warning-aria-label =
    .aria-label = Åtvaring
authenticator-app-aria-label =
    .aria-label = Autentiserings-app
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskodar aktiverte
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskodar slått av
backup-recovery-sms-icon-aria-label =
    .aria-label = Gjennopprettings-SMS aktivert
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Gjennopprettings-SMS slått av
canadian-flag-icon-aria-label =
    .aria-label = Canadisk flagg
checkmark-icon-aria-label =
    .aria-label = Valt
checkmark-success-icon-aria-label =
    .aria-label = Vellykka
checkmark-enabled-icon-aria-label =
    .aria-label = Aktivert
chevron-right-icon-aria-label =
    .aria-label = Pil mot høgre
close-icon-aria-label =
    .aria-label = Lat att melding
code-icon-aria-label =
    .aria-label = Kode
edit-icon-aria-label =
    .aria-label = Rediger
error-icon-aria-label =
    .aria-label = Feil
info-icon-aria-label =
    .aria-label = Informasjon
usa-flag-icon-aria-label =
    .aria-label = Det USA-amerikanske flagget
icon-loading-arrow-aria-label =
    .aria-label = Lastar
icon-passkey-aria-label =
    .aria-label = Passnøkkel
hearts-broken-image-aria-label =
    .aria-label = Ei datamaskin og ein mobiltelefon og eit bilde av eit knust hjarte på kvar
hearts-verified-image-aria-label =
    .aria-label = Ei datamaskin og ein mobiltelefon og eit nettbrett med eit pulserande hjarte på kvar
signin-recovery-code-image-description =
    .aria-label = Dokument som inneheld skjult tekst.
signin-totp-code-image-label =
    .aria-label = Ei eining med ein skjult 6-sifra kode.
recovery-key-image-aria-label =
    .aria-label = Illustrasjon som representerer ein kontogjenopprettingsnøkkel.
password-image-aria-label =
    .aria-label = Ein illustrasjon av ei inntasting av eit passord
lightbulb-aria-label =
    .aria-label = Illustrasjon som viser oppretting av eit lagringshint.
email-code-image-aria-label =
    .aria-label = Illustrasjon av ein e-post som inneheld ein kode.
recovery-phone-image-description =
    .aria-label = Mobileining som får ein tekstmeldingskode
recovery-phone-code-image-description =
    .aria-label = Kode motteken på ei mobil eining.
sync-clouds-image-aria-label-v2 =
    .aria-label = Synkroniseringsikon
add-devices-platforms-image-aria-label =
    .aria-label = Einingar kopla til på tvers av plattformer
confetti-falling-image-aria-label =
    .aria-label = Animert fallande konfetti
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-vindauge med eit rundt merke som viser eit grønt hakemerke og «VPN», som viser at VPN-et er aktivt.
sync-devices-image-aria-label =
    .aria-label = Eit nettlesarvindauge på ei datamaskin og ein mobiltelefon, begge blir synkroniserte, med { -brand-firefox }-maskoten ved sida av.
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
password-success-image-aria-label =
    .aria-label = Illustrasjon som representerer ei vellykka passordendring.


inline-recovery-key-setup-signed-in-firefox-2 = Du er logga inn på { -brand-firefox }.
inline-recovery-key-setup-create-header = Sikre kontoen din
inline-recovery-key-setup-create-subheader = Har du eit minutt til å verne dataa dine?
inline-recovery-key-setup-info = Opprett ein kontogjenopprettingsnøkkel slik at du kan rette opp igjen synkroniserte nettlesardata viss du gløymer passordet ditt.
inline-recovery-key-setup-start-button = Opprett kontogjenopprettingsnøkkel
inline-recovery-key-setup-later-button = Gjer det seinare


input-password-hide = Gøym passord
input-password-show = Vis passord
input-password-hide-aria-2 = Passordet ditt er akkurat no synleg på skjermen.
input-password-show-aria-2 = Passordet ditt er skjult akkurat no.
input-password-sr-only-now-visible = Passordet ditt er no synleg på skjermen.
input-password-sr-only-now-hidden = Passordet ditt er no skjult.


input-phone-number-country-list-aria-label = Vel land
input-phone-number-enter-number = Skriv inn telefonnummer
input-phone-number-country-united-states = USA
input-phone-number-country-canada = Canada


reset-pwd-link-damaged-header = Passordlenke for tilbakestilling er skada
signin-link-damaged-header = Stadfestingslenka er skada
report-signin-link-damaged-header = Øydelagd lenke
report-signin-link-damaged-page-title = Rapporter øydelagd lenke
reset-pwd-link-damaged-message = Lenka du trykte på manglar nokre teikn, og kan ha blitt skada av e-postklienten. Kopier adressa nøye, og prøv på nytt.


link-expired-new-link-button = Få ei ny lenke


remember-password-text = Hugse passordet ditt?
remember-password-passkey-text = Har du ein passnøkkel, eller hugsar du passordet ditt?
remember-password-signin-link = Logg inn


locale-toggle-select-label = Vel språk
locale-toggle-browser-default = Nettlesar-standard
error-bad-request = Ugyldig førespurnad
error-bad-request-page-title = Ugyldig førespurnad


pair-unsupported-hint-heading = Fullfør samankoplinga i appen
pair-unsupported-hint-step-close-page = Lat att denne sida
pair-unsupported-hint-step-app-menu = Trykk på <b>appmenyen</b>
pair-unsupported-hint-step-sign-in = <b>Logg inn</b>, og skann deretter koden
pair-unsupported-hint-learn-more-link = Les meir


password-strength-balloon-heading = Passordkrav
password-strength-long-instruction = Vel eit sterkt passord du ikkje har brukt på andre nettstadar. Sørg for at det oppfyller tryggingskrava:
password-strength-short-instruction = Vel eit sterkt passord:
password-strength-inline-min-length = Minst 8 teikn
password-strength-inline-not-email = Ikkje di e-postadresse
password-strength-inline-not-common = Ikkje eit vanleg brukt passord
password-strength-inline-confirmed-must-match = Stadfesting samsvarar med det nye passordet
password-strength-inline-passwords-match = Passorda samsvarar
password-requirement-met = { $requirement }, oppfylt
password-requirement-not-met = { $requirement }, ikkje oppfylt


promo-qr-mobile-heading = Din telefon. Dine reglar.
promo-qr-mobile-heading-treatment-a = Hald fram der du sleppte, same kvar du er
promo-qr-mobile-heading-treatment-b = Fanene dine og meir, klare på telefonen
promo-qr-mobile-heading-treatment-c = Nettlesaren du stolar på, på telefonen din
promo-qr-mobile-heading-treatment-d = Same { -brand-firefox }. Ulik skjerm.
promo-qr-mobile-heading-treatment-e = Personvernet ditt bør ikkje stoppe her
promo-qr-mobile-heading-treatment-f = Surf meir privat
promo-qr-mobile-heading-treatment-g = Telefonen din kunne ha trunge litt mindre støy
promo-qr-mobile-heading-treatment-h = Surf på ein rolegare måte
promo-qr-mobile-description-v2 = Skann for å laste ned mobilappen
promo-qr-mobile-qr-alt =
    .alt = QR-kode for å laste ned { -brand-firefox }-mobilappen. Hald kameraet på telefonen over nedre høgre hjørne av skjermen for å skanne han.


account-recovery-notification-cta = Opprett
account-recovery-notification-header-value = Ikkje mist dataa dine om du gløymer passordet ditt
account-recovery-notification-header-description = Opprett ein kontogjenopprettingsnøkkel for å gjenopprette synkroniserte nettlesardata viss du nokon gong gløymer passordet ditt.
recovery-phone-promo-cta = Legg til gjenopprettingstelefon
recovery-phone-promo-heading = Legg til ekstra vern for kontoen din med ein gjenopprettingstelefon
recovery-phone-promo-description = No kan du logge på med eit eingongspassord via SMS viss du ikkje kan bruke tostegs-autentiseringsappen din.
recovery-phone-promo-info-link = Les meir om gjenoppretting og SIM-swapping-risiko
promo-banner-dismiss-button =
    .aria-label = Avvis banner


ready-complete-set-up-instruction = Fullfør oppsettet ved å skrive inn det nye passordet på dei andre { -brand-firefox }-einingane dine.
manage-your-account-button = Handsam kontoen din
ready-use-service = Du er no klar til å bruke { $serviceName }
ready-use-service-default = Du er no klar til å bruke kontoinnstillingane
ready-account-ready = Kontoen din er klar!
ready-continue = Hald fram
sign-in-complete-header = Innlogging stadfesta
sign-up-complete-header = Konto stadfesta
primary-email-verified-header = Primær e-postadresse stadfesta
sign-in-complete-page-title = Innlogging stadfesta
sign-up-complete-page-title = Konto stadfesta
primary-email-verified-page-title = Primær e-postadresse stadfesta


flow-recovery-key-download-storage-ideas-heading-v2 = Plassar å lagre nøkkelen din:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappe på sikker eining
flow-recovery-key-download-storage-ideas-cloud = Påliteleg skylagring
flow-recovery-key-download-storage-ideas-print-v2 = Utskriven fysisk kopi
flow-recovery-key-download-storage-ideas-pwd-manager = Passordhandsamar


flow-recovery-key-hint-header-v2 = Legg til eit hint for å finne nøkkelen din
flow-recovery-key-hint-message-v3 = Dette tipset skal hjelpe deg å hugse kvar du lagra nøkkelen for kontogjenoppretting. Vi kan vise det til deg under tilbakestillinga av passordet for å gjenopprette dataa dine.
flow-recovery-key-hint-input-v2 =
    .label = Legg til eit hint (valfritt)
flow-recovery-key-hint-cta-text = Fullfør
flow-recovery-key-hint-char-limit-error = Hintet må innehalde færre enn 255 teikn.
flow-recovery-key-hint-unsafe-char-error = Hintet kan ikkje innehalde usikre unicode-teikn. Berre bokstavar, tal, skiljeteikn og symbol er tillatne.


password-reset-warning-icon = Åtvaring
password-reset-chevron-expanded = Skjul åtvaring
password-reset-chevron-collapsed = Vis åtvaring
password-reset-warning-review-sign-in-options = Sjå gjennom påloggingsalternativ for å behalde nettlesardata
password-reset-warning-have-key = Har du ein kontogjenopprettingsnøkkel?
password-reset-warning-use-key-link-v2 = Bruk det for å tilbakestille passordet ditt og behalde nettlesardataa dine
password-reset-warning-signed-in-device = Framleis logga inn på ei anna eining?
password-reset-warning-signed-in-device-description = Nettlesardataa dine kan vere tilgjengelege. Tilbakestill passordet ditt, og logg deretter på den eininga for å gjenopprette og synkronisere dataa dine.
password-reset-warning-restore-data-link = Les om korleis du gjenopprettar nettlesardata frå ei pålogga eining
password-reset-warning-new-device = Brukar du ei ny eining, men får ikkje tilgang til dei gamle?
password-reset-warning-new-device-description = Etter at du har tilbakestilt passordet ditt, vil ikkje krypterte nettlesardata på { -brand-firefox }-serverar vere tilgjengelege på denne eininga.


alert-bar-close-message = Lat att melding


avatar-your-avatar =
    .alt = Avataren din
avatar-default-avatar =
    .alt = Standardavatar


bento-menu-title-3 = { -brand-mozilla }-produkt
bento-menu-tagline = Fleire produkt frå { -brand-mozilla } som tek vare på personvernet ditt
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox }-nettlesaren for datamaskiner
bento-menu-firefox-mobile = { -brand-firefox }-nettlesaren for mobil
bento-menu-made-by-mozilla = Laga av { -brand-mozilla }


connect-another-fx-mobile = Få { -brand-firefox } på mobil eller nettbrett
connect-another-find-fx-mobile-2 = Finn { -brand-firefox } på { -google-play } og { -app-store }.
connect-another-play-store-image-2 =
    .alt = Last ned { -brand-firefox } på { -google-play }
connect-another-app-store-image-3 =
    .alt = Last ned { -brand-firefox } på { -app-store }


cs-heading = Tilkopla tenester
cs-description = Alt du brukar og er innlogga på.
cs-cannot-refresh =
    Beklagar, det oppstod eit problem med å oppdatere lista over tilkopla
    tenester.
cs-cannot-disconnect = Fann ikkje klienten, klarte ikkje å kople frå
cs-logged-out-2 = Logga ut frå { $service }
cs-refresh-button =
    .title = Oppdater tilkopla tenester
cs-connect-device-button = Kople til ei eining
cs-missing-device-help = Manglande- eller duplikatelement?
cs-disconnect-sync-heading = Kople frå Sync


cs-disconnect-sync-content-3 =
    Nettlesardataa dine blir verande på <span>{ $device }</span>,
    men det vil ikkje lenger synkroniserast med kontoen din.
cs-disconnect-sync-reason-3 = Kva er hovudgrunnen for å kople frå <span>{ $device }</span>?


cs-disconnect-sync-opt-prefix = Eininga er:
cs-disconnect-sync-opt-suspicious = Mistenkjeleg
cs-disconnect-sync-opt-lost = Mista eller stolen
cs-disconnect-sync-opt-old = Gammal eller skifta ut
cs-disconnect-sync-opt-duplicate = Duplikat
cs-disconnect-sync-opt-not-say = Vil helst ikkje fortelje det


cs-disconnect-advice-confirm = Ok, eg forstår
cs-disconnect-lost-advice-heading = Mista eller stolen eining fråkopla
cs-disconnect-lost-advice-content-3 = Sidan eininga di vart mista eller stolen, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingane dine for å halde informasjonen din trygg. Du bør også sjå etter informasjon frå einingsprodusenten om fjernsletting av dataa dine.
cs-disconnect-suspicious-advice-heading = Mistenkjeleg eining fråkopla
cs-disconnect-suspicious-advice-content-2 = Om den fråkopla eininga verkelig er mistenkjeleg, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingane dine for å halde informasjonen din trygg. Du bør også endre eventuelle andre passord du har lagra i { -brand-firefox } ved å skrive about:logins i adresselinja.
cs-sign-out-button = Logg ut


cs-scope-firefox-vpn = Innebygd VPN frå { -brand-firefox }


dark-mode-notice-description = Sidene for { -product-mozilla-account } følgjer no temainnstillinga på eininga di. Du kan endre temaet nedst på sida.


dc-heading = Datainnsamling og bruk
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-nettlesar
dc-subheader-content-2 = Tillat { -product-mozilla-accounts } å sende tekniske data og interaksjonsdata til { -brand-mozilla }?
dc-subheader-ff-content = For å sjå gjennom eller oppdatere tekniske data og interaksjonsdata-innstillingar i { -brand-firefox }-nettlesaren, opne { -brand-firefox }-innstillingane og naviger til Personvern og sikkerheit.
dc-opt-out-success-2 = Vellykka utmelding. { -product-mozilla-accounts } sender ikkje tekniske data eller interaksjonsdata til { -brand-mozilla }.
dc-opt-in-success-2 = Takk! Deling av desse dataa hjelper oss med å forbetre { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Dessverre oppstod det eit problem med å endre innstillinga for datainnsamling
dc-learn-more = Les meir


dc-subheader-synced-data = Synkroniserte data
dc-synced-data-content = Slett synkroniserte data som er lagra på { -brand-mozilla } serverane sine. Dette vil ikkje automatisk slette data på einingane dine eller slå av synkronisering. For å behandle kva som blir synkronisert på denne eininga, <accountSettingsLink>gå til «Konto og synkroniser»</accountSettingsLink> i { -brand-firefox } Innstillingar.
dc-synced-data-delete-button = Slett synkroniserte data
drop-down-menu-title-2 = { -product-mozilla-account }-meny
drop-down-menu-account-title = Konto
drop-down-menu-signed-in-as-v2 = Innlogga som
drop-down-menu-sign-out = Logg ut
drop-down-menu-sign-out-error-2 = Beklagar, det oppstod eit problem med å logge deg ut


flow-container-back = Tilbake


delete-sync-data-step-1 = Steg 1 av 2
delete-sync-data-confirm-pwd-heading = Skriv inn passordet ditt på nytt for å vere på den sikre sida
delete-sync-data-confirm-pwd-input-label = Skriv inn passordet ditt
delete-sync-data-confirm-pwd-submit-button = Hald fram


delete-sync-data-step-2 = Steg 2 av 2
delete-sync-data-heading = Slette synkroniserte data?
delete-sync-data-content = Dette slettar dei synkroniserte dataa dine frå serverane til { -brand-mozilla }, ikkje frå einingane dine. Viss synkronisering er aktivert, blir dataa dine synkroniserte tilbake til serverane til { -brand-mozilla }. Synkronisering held fram same kvar du er logga på.
delete-sync-data-this-device = { $deviceName } (denne eininga)
delete-sync-data-unknown-device = Ukjend eining
delete-sync-data-sign-out-heading = Logg ut for å stoppe synkronisering av data
delete-sync-data-sign-out-badge = Logg ut
delete-sync-data-cancel = Avbryt
delete-sync-data-delete = Slett
delete-sync-data-delete-and-sign-out = Slett og logg ut


flow-recovery-key-confirm-pwd-heading-v2 = Skriv inn passordet ditt på nytt for å vere på den sikre sida
flow-recovery-key-confirm-pwd-input-label = Skriv inn passordet ditt
flow-recovery-key-confirm-pwd-submit-button = Opprett kontogjenopprettingsnøkkel
flow-recovery-key-confirm-pwd-submit-button-change-key = Opprett ny kontogjenopprettingsnøkkel


flow-recovery-key-download-heading-v2 = Kontogjenopprettingsnøkkel oppretta — Last ned og lagre han no
flow-recovery-key-download-info-v2 = Denne nøkkelen lèt deg tilbakestille dataa dine om du gløymer passordet ditt. Last ned og lagre han på ein trygg plass — du vil ikkje kunne gå tilbake til denne sida seinare.
flow-recovery-key-download-next-link-v2 = Hald fram utan å laste ned


flow-recovery-key-success-alert = Kontogjenopprettingsnøkkel oppretta


flow-recovery-key-info-header = Opprett ein kontogjenopprettingsnøkkel i tilfelle du gløymer passordet ditt
flow-recovery-key-info-header-change-key = Endre kontogjenopprettingsnøkkelen din
flow-recovery-key-info-shield-bullet-point-v2 = Vi krypterer nettlesingsdata – passord, bokmerke og meir. Det er flott for personvernet, men du kan miste dataa dine viss du gløymer passordet ditt.
flow-recovery-key-info-key-bullet-point-v2 = Det er derfor det er så viktig å opprette ein kontogjenopprettingsnøkkel – du kan bruke han til å gjenopprette dataa dine.
flow-recovery-key-info-cta-text-v3 = Kom i gang
flow-recovery-key-info-cancel-link = Avbryt


flow-setup-2fa-qr-heading = Kople til autentiseringsappen din
flow-setup-2a-qr-instruction = <strong>Steg 1:</strong> Skann denne QR-koden med ein autentiseringsapp som Duo eller Google Authenticator.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kode for å setje opp tostegs-autentisering. Skann han, eller vel «Får du ikkje skanna QR-koden?» for å få ein hemmeleg nøkkel for oppsett i staden.
flow-setup-2fa-cant-scan-qr-button = Får du ikkje skanna QR-koden?
flow-setup-2fa-manual-key-heading = Skriv inn kode manuelt
flow-setup-2fa-manual-key-instruction = <strong>Steg 1:</strong> Skriv inn denne koden i autentiseringsappen du føretrekkjer.
flow-setup-2fa-scan-qr-instead-button = Skanne QR-kode i staden?
flow-setup-2fa-more-info-link = Les meir om autentiseringsappar
flow-setup-2fa-button = Hald fram
flow-setup-2fa-step-2-instruction = <strong>Steg 2:</strong> Skriv inn koden frå autentiseringsappen din.
flow-setup-2fa-input-label = Skriv inn 6-sifra kode
flow-setup-2fa-code-error = Ugyldig eller utgått kode. Sjekk autentiseringsappen din og prøv på nytt.


flow-setup-2fa-backup-choice-heading = Vel ein gjenopprettingsmetode
flow-setup-2fa-backup-choice-description = Dette gjer at du kan logge inn dersom du ikkje får tilgang til mobilen eller autentiseringsappen din.
flow-setup-2fa-backup-choice-phone-title = Gjenopprettingstelefon
flow-setup-2fa-backup-choice-phone-badge = Enklast
flow-setup-2fa-backup-choice-phone-info = Få ein gjenopprettingskode via tekstmelding. For tida tilgjengeleg i USA og Canada.
flow-setup-2fa-backup-choice-code-title = Reserve-autentiseringskodar
flow-setup-2fa-backup-choice-code-badge = Tryggast
flow-setup-2fa-backup-choice-code-info = Opprett og lagre eingongs-autentiseringskodar.
flow-setup-2fa-backup-choice-learn-more-link = Les meir om gjenoppretting og SIM-swapping-risiko


flow-setup-2fa-backup-code-confirm-heading = Skriv inn reserve-autentiseringskode
flow-setup-2fa-backup-code-confirm-confirm-saved = Stadfest at du har lagra kodane dine ved å skrive inn ein av dei. Utan desse kodane kan det hende du ikkje kan logge på viss du ikkje har autentiseringsappen din.
flow-setup-2fa-backup-code-confirm-code-input = Skriv inn kode på 10 teikn
flow-setup-2fa-backup-code-confirm-button-finish = Fullfør


flow-setup-2fa-backup-code-dl-heading = Lagre reserve-autentiseringskodar
flow-setup-2fa-backup-code-dl-save-these-codes = Oppbevar desse på ein stad du hugsar. Om du ikkje har tilgang til autentiseringsappen din, må du oppgi ein for å logge på.
flow-setup-2fa-backup-code-dl-button-continue = Hald fram


flow-setup-2fa-inline-complete-success-banner = Tostegs-autentisering aktivert
flow-setup-2fa-inline-complete-success-banner-description = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med den nye tostegs-utentiseringa di.
flow-setup-2fa-inline-complete-backup-code = Reserve-autentiseringskodar
flow-setup-2fa-inline-complete-backup-phone = Gjenopprettingstelefon
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kode står att
       *[other] { $count } kodar står att
    }
flow-setup-2fa-inline-complete-backup-code-description = Dette er den sikraste gjenopprettingsmetoden om du ikkje kan logge på med mobileininga eller autentiseringsappen din.
flow-setup-2fa-inline-complete-backup-phone-description = Dette er den enklaste gjenopprettingsmetoden om du ikkje kan logge på med autentiseringsappen din.
flow-setup-2fa-inline-complete-learn-more-link = Korleis dette vernar kontoen din
flow-setup-2fa-inline-complete-continue-button = Hald fram til { $serviceName }
flow-setup-2fa-prompt-heading = Set opp tostegs-autentisering
flow-setup-2fa-prompt-description = { $serviceName } krev at du konfigurerer tostegs-autentisering for å halde kontoen din trygg.
flow-setup-2fa-prompt-passkey-success-banner = Vellykka pålogging med passnøkkel
flow-setup-2fa-prompt-passkey-description = { $serviceName } krev også tostegs-autentisering for { -product-mozilla-account }. Etter oppsettet treng du ikkje lenger den når du loggar på med ein passnøkkel.
flow-setup-2fa-prompt-use-authenticator-apps = Du kan bruke kven som helst av <authenticationAppsLink>desse autentiseringsappane</authenticationAppsLink> for å halde fram.
flow-setup-2fa-prompt-continue-button = Hald fram


flow-setup-phone-confirm-code-heading = Skriv inn stadfestingskode
flow-setup-phone-confirm-code-instruction = Ein 6-sifra kode vart send til <span>{ $phoneNumber }</span> via tekstmelding. Denne koden går ut om 5 minutt.
flow-setup-phone-confirm-code-input-label = Skriv inn 6-sifra kode
flow-setup-phone-confirm-code-button = Stadfest
flow-setup-phone-confirm-code-expired = Har koden gått ut?
flow-setup-phone-confirm-code-resend-code-button = Send koden på nytt
flow-setup-phone-confirm-code-resend-code-success = Kode sendt
flow-setup-phone-confirm-code-success-message-v2 = Gjenopprettingstelefon lagt til
flow-change-phone-confirm-code-success-message = Gjenopprettingstelefon endra
flow-setup-phone-submit-number-heading = Stadfest telefonnummeret ditt
flow-setup-phone-verify-number-instruction = Du får ei tekstmelding frå { -brand-mozilla } med ein kode for å stadfeste nummeret ditt. Ikkje del denne koden med nokon.
flow-setup-phone-submit-number-info-message-v2 = Gjenopprettingstelefon er berre tilgjengeleg i USA og Canada. VoIP-nummer og telefonalias er ikkje tilrådd.
flow-setup-phone-submit-number-legal = Ved å oppgi nummeret ditt godtek du at vi lagrar det slik at vi berre kan sende deg ei tekstmelding for kontostadfesting. Meldings- og datatakstar kan gjelde.
flow-setup-phone-submit-number-button = Send kode


header-menu-open = Lat att meny
header-menu-closed = Meny for nettstadnavigering
header-back-to-top-link =
    .title = Tilbake til toppen
header-back-to-settings-link =
    .title = Tilbake til { -product-mozilla-account }-innstillingar
header-title-2 = { -product-mozilla-account }
header-help = Hjelp


la-heading = Kopla kontoar
la-description = Du har autorisert tilgang til følgjande kontoar.
la-unlink-button = Fjern tilknyting
la-unlink-account-button = Fjern tilknyting
la-set-password-button = Vel passord
la-unlink-heading = Fjern tilknyting til tredjepartskonto
la-unlink-content-3 = Er du sikker på, at du vil fjerne tilknytinga til kontoen din? Viss du fjernar tilknytinga til kontoen din, blir du ikkje automatisk logga ut av dei tilknytte tenestene dine. For å gjere det, må du logge ut manuelt i seksjonen Tilkopla tenester.
la-unlink-content-4 = Før du fjernar tilknytinga til kontoen din, må du velje eit passord. Utan passord finst det ingen måte å logge inn på, etter at du har fjerna tilknytinga til kontoen din.
nav-linked-accounts = { la-heading }


modal-close-title = Lat att
modal-cancel-button = Avbryt
modal-default-confirm-button = Stadfest


modal-mfa-protected-title = Skriv inn stadfestingskode
modal-mfa-protected-subtitle = Hjelp oss å forsikre oss om at det er du som endrar kontoinformasjonen din
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationTime } minutt.
       *[other] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationTime } minutt.
    }
modal-mfa-protected-input-label = Skriv inn 6-sifra kode
modal-mfa-protected-cancel-button = Avbryt
modal-mfa-protected-confirm-button = Stadfest
modal-mfa-protected-code-expired = Har koden gått ut?
modal-mfa-protected-resend-code-link = Send ny kode på e-post.
modal-mfa-protected-clock-skew-error = Klokka på eininga di er feil. Korriger dato og klokkeslett på eininga, og prøv deretter på nytt.


mvs-verify-your-email-2 = Stadfest e-postadressa di
mvs-enter-verification-code-2 = Skriv inn stadfestingskoden din
mvs-enter-verification-code-desc-2 = Skriv inn stadfestingskoden som vart send til <email>{ $email }</email> innan 5 minutt.
msv-cancel-button = Avbryt
msv-submit-button-2 = Stadfest


nav-settings = Innstillingar
nav-profile = Profil
nav-security = Sikkerheit
nav-connected-services = Tilkopla tenester
nav-data-collection = Datainnsamling og bruk
nav-paid-subs = Betalte abonnement
nav-email-prefs = E-postinnstillingar


page-2fa-change-title = Endre tostegs-autentisering
page-2fa-change-success = Tostegs-autentisering er oppdatert
page-2fa-change-success-additional-message = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med den nye tostegs-utentiseringa di.
page-2fa-change-totpinfo-error = Det oppstod ein feil ved byte av tostegs-autentiseringsappen. Prøv igjen seinare.
page-2fa-change-qr-instruction = <strong>Steg 1:</strong> Skann denne QR-koden med ein autentiseringsapp, til dømes Duo eller Google Authenticator. Dette opprettar ei ny tilkopling, og eventuelle gamle tilkoplingar vil ikkje lenger fungere.


tfa-backup-codes-page-title = Reserve-autentiseringskodar
tfa-replace-code-error-3 = Det oppstod eit problem med å erstatte reserve-autentiseringskodane dine
tfa-create-code-error = Det oppstod eit problem med å opprette reserve-autentiseringskodane dine
tfa-replace-code-success-alert-4 = Reserve-autentiseringskodar oppdaterte
tfa-create-code-success-alert = Reserve-autentiseringskodar oppretta
tfa-replace-code-download-description = Oppbevar desse på ein stad du hugsar. Dei gamle kodane dine vil bli erstatta etter at du har fullført neste steg.
tfa-replace-code-confirm-description = Stadfest at du har lagra kodane dine ved å skrive inn ein. Dei gamle reserve-autentiseringskodane dine vil bli deaktiverte når dette steget er fullført.
tfa-incorrect-recovery-code-1 = Feil reserve-autentiseringskode


page-2fa-setup-title = Tostegs-autentisering
page-2fa-setup-totpinfo-error = Det oppstod ein feil under oppsett av tostegs-autentisering. Prøv på nytt seinare.
page-2fa-setup-incorrect-backup-code-error = Den koden er ikkje rett. Prøv på nytt.
page-2fa-setup-success = Tostegs-autentisering er aktivert
page-2fa-setup-success-additional-message = For å verne alle tilkopla einingar bør du logge ut overalt der du brukar denne kontoen, og deretter logge inn igjen med tostegs-autentisering.


avatar-page-title =
    .title = Profilbilde
avatar-page-add-photo = Legg til eit foto
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Ta bilde
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Fjern bilde
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Ta bildet på nytt
avatar-page-cancel-button = Avbryt
avatar-page-save-button = Lagre
avatar-page-saving-button = Lagrar…
avatar-page-zoom-out-button =
    .title = Zoom ut
avatar-page-zoom-in-button =
    .title = Zoom inn
avatar-page-rotate-button =
    .title = Roter
avatar-page-camera-error = Klarte ikkje å starte kameraet
avatar-page-new-avatar =
    .alt = nytt profilbilde
avatar-page-file-upload-error-3 = Det oppstod eit problem med å laste opp profilbiletet ditt
avatar-page-delete-error-3 = Det oppstod eit problem med å slette profilbildet ditt
avatar-page-image-too-large-error-2 = Bildefila er for stor, og kan ikkje lastast opp


pw-change-header =
    .title = Endra passord
pw-8-chars = Minst 8 teikn
pw-not-email = Ikkje di e-postadresse
pw-change-must-match = Nytt passord samsvarar med stadfestinga
pw-commonly-used = Ikkje eit vanleg brukt passord
pw-tips = Hald deg trygg — ikkje bruk same passord fleire gongar. Sjå fleire tips for å <linkExternal>lage sterke passord</linkExternal>.
pw-change-cancel-button = Avbryt
pw-change-save-button = Lagre
pw-change-forgot-password-link = Gløymt passordet?
pw-change-current-password =
    .label = Skriv inn gjeldande passord
pw-change-new-password =
    .label = Skriv inn nytt passord
pw-change-confirm-password =
    .label = Stadfest nytt passord
pw-change-success-alert-2 = Passord oppdatert


pw-create-header =
    .title = Lag passord
pw-create-success-alert-2 = Passord innstilt
pw-create-error-2 = Det oppstod ein feil under innstilling av passordet ditt.


delete-account-header =
    .title = Slett kontoen
delete-account-step-1-2 = Steg 1 av 2
delete-account-step-2-2 = Steg 2 av 2
delete-account-confirm-title-4 = Du kan ha kopla { -product-mozilla-account } til eitt eller fleire av følgjande { -brand-mozilla }-produkt eller -tenester som held deg sikker og produktiv på nettet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synkroniserer { -brand-firefox }-data
delete-account-product-firefox-addons = { -brand-firefox }-tillegg
delete-account-acknowledge = Stadfest at når du slettar kontoen din:
delete-account-chk-box-1-v4 =
    .label = Alle betalte abonnement du har vil bli sagt opp
delete-account-chk-box-2 =
    .label = Du kan miste lagra informasjon og funksjonar i { -brand-mozilla }-produkt
delete-account-chk-box-3 =
    .label = Aktivering på nytt med denne e-postadressa vil kanskje ikkje gjenopprette den lagra informasjonen
delete-account-chk-box-4 =
    .label = Eventuelle utvidingar og tema som du har publisert på addons.mozilla.org vert sletta
delete-account-continue-button = Hald fram
delete-account-delete-button-passwordless = Slett kontoen
delete-account-password-input =
    .label = Skriv inn passord
delete-account-cancel-button = Avbryt
delete-account-delete-button-2 = Slett


delete-sync-data-page-title = Slett synkroniserte data
delete-sync-data-back-button-title = Tilbake til innstillingar
delete-sync-data-success = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }.
delete-sync-data-success-still-signed-in = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Dataa vil bli synkroniserte tilbake der du framleis er logga på.
delete-sync-data-error = Vi klarte ikkje å slette dei synkroniserte dataa dine frå serverane til { -brand-mozilla }. Prøv på nytt seinare.
delete-sync-data-sign-out-error = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Vi klarte ikkje å logge av enkelte einingar. Prøv på nytt seinare.


display-name-page-title =
    .title = Visingsnamn
display-name-input =
    .label = Skriv inn visingsnamn
submit-display-name = Lagre
cancel-display-name = Avbryt
display-name-update-error-2 = Det oppstod eit problem med å oppdatere visingsnamnet ditt
display-name-success-alert-2 = Visingsnamn oppdatert


page-passkey-add-creating-heading = Opprettar passnøkkel…
page-passkey-add-follow-prompts = Følg instruksjonane på eininga di.
page-passkey-add-cancel = Avbryt


page-passkey-add-success = Passnøkkel oppretta
page-passkey-add-error-system-v3 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt seinare.


recent-activity-title = Nyleg kontoaktivitet
recent-activity-show-more-button = Vis meir
recent-activity-account-create-v2 = Konto opretta
recent-activity-account-disable-v2 = Konto deaktivert
recent-activity-account-enable-v2 = Konto aktivert
recent-activity-account-login-v2 = Kontoinnlogging starta
recent-activity-account-reset-v2 = Tilbakestilling av passord starta
recent-activity-emails-clearBounces-v2 = E-postavvisingar fjerna
recent-activity-account-login-failure = Forsøk på kontopålogging mislykkast
recent-activity-account-two-factor-added = Tostegs-autentisering aktivert
recent-activity-account-two-factor-requested = Tostegs-autentisering påkravd
recent-activity-account-two-factor-failure = Tostegs-autentisering, mislykka
recent-activity-account-two-factor-success = Tostegs-autentisering, vellykka
recent-activity-account-two-factor-removed = Tostegs-autentisering fjerna
recent-activity-account-password-reset-requested = Kontoen ba om tilbakestilling av passord
recent-activity-account-password-reset-success = Kontopassordet er tilbakestilt
recent-activity-account-recovery-key-added = Kontogjenopprettingsnøkkel aktivert
recent-activity-account-recovery-key-verification-failure = Mislykka stadfesting av kontogjenopprettingsnøkkelen
recent-activity-account-recovery-key-verification-success = Kontogjenopprettingsnøkkelen er stadfesta
recent-activity-account-recovery-key-removed = Gjenopprettingsnøkkel for konto fjerna
recent-activity-account-password-added = Nytt passord lagt til
recent-activity-account-password-changed = Passordet er endra
recent-activity-account-secondary-email-added = Sekundær e-postadesse lagt til
recent-activity-account-secondary-email-removed = Sekundær e-postadesse fjerna
recent-activity-account-emails-swapped = Primær og sekundær e-post er bytt om
recent-activity-session-destroy = Logga ut av økta
recent-activity-account-recovery-phone-send-code = Telefonkode for gjenoppretting sendt
recent-activity-account-recovery-phone-setup-complete = Konfigurasjon av gjenopprettingstelefon er fullført
recent-activity-account-recovery-phone-signin-complete = Innlogging med gjennopprettingstelefonen fullført
recent-activity-account-recovery-phone-signin-failed = Mislykka innlogging med gjennopprettingstelefonen
recent-activity-account-recovery-phone-removed = Gjenopprettingstelefon fjerna
recent-activity-account-recovery-codes-replaced = Gjenopprettingskodar erstatta
recent-activity-account-recovery-codes-created = Gjenopprettingskodar oppretta
recent-activity-account-recovery-codes-signin-complete = Innlogging med gjennopprettingskodar er fullført
recent-activity-password-reset-otp-sent = Stadfestingskode for tilbakestilling av passord sendt
recent-activity-password-reset-otp-verified = Stadfestingskode for tilbakestilling av passord  stadfesta
recent-activity-must-reset-password = Tilbakestilling av passord påkravd
recent-activity-account-recovery-phone-replace-complete = Gjenopprettingstelefonen er erstatta
recent-activity-account-recovery-phone-replace-failure = Erstatning av gjenopprettingstelefon mislykkast
recent-activity-account-two-factor-replace-success = Tostegs-autentisering erstatta
recent-activity-account-two-factor-replace-failure = Erstatning av tostegs-autentisering mislykkast
recent-activity-account-recovery-phone-setup-failed = MIslykka oppsett av gjenopprettingstelefon
recent-activity-account-recovery-phone-reset-password-complete = Tilbakestilling av passord med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-reset-password-failed = Mislykka tilbakestilling av passord med gjenopprettingstelefon
recent-activity-account-mfa-otp-sent = Det er bedt om godkjenning for kontoendring
recent-activity-account-mfa-otp-verified = Kontoendring autorisert
recent-activity-account-mfa-otp-failed = Godkjenning av kontoendring mislykkast
recent-activity-account-passkey-registration-success = Passnøkkel lagt til
recent-activity-account-passkey-registration-failure = Mislykka registrering av passnøkkel
recent-activity-account-passkey-removed = Passnøkkel fjerna
recent-activity-account-passkey-authentication-success = Innlogging med passnøkkel fullført
recent-activity-account-passkey-authentication-failure = Mislykka innlogging med passnøkkel
recent-activity-account-passwordless-login-otp-sent = Kode for passordlaus innlogging send
recent-activity-account-passwordless-login-otp-failed = Kode for passordlaus innlogging mislykkast
recent-activity-account-passwordless-login-otp-verified = Kode for passordlaus innlogging stadfesta
recent-activity-account-passwordless-registration-complete = Registrering av passordlaus konto fullført
recent-activity-account-recovery-codes-set = Gjenopprettingskodar innstilte
recent-activity-account-passkey-wrap-created = Passnøkkel aktivert for synkronisering
recent-activity-account-passkey-wrap-creation-failure = Synkroniseringsoppsett med passnøkkel mislykkast
recent-activity-account-passkey-wrap-deleted = Tilgang til synkronisering av passnøklar er fjerna
recent-activity-account-passkey-wrap-deletion-failure = Fjerning av tilgang til synkronisering av passnøklar mislykkast
recent-activity-account-passkey-wrap-invalidated = Tilgang til synkronisering av passnøklar er fjerna etter tilbakestilling av passord
recent-activity-unknown = Annan kontoaktivitet


recovery-key-create-page-title = Kontogjenopprettingsnøkkel
recovery-key-create-back-button-title = Tilbake til innstillingar


recovery-phone-remove-header = Fjern telefonnummeret for gjenoppretting
settings-recovery-phone-remove-info = Dette vil fjerne <strong>{ $formattedFullPhoneNumber }</strong> som din gjenopprettingstelefon.
settings-recovery-phone-remove-recommend = Vi tilrår at du beheld denne metoden fordi det er enklare enn å lagre reserve-autentiseringskodar.
settings-recovery-phone-remove-recovery-methods = Viss du slettar han, sørg for at du framleis har dei lagra reserve-autentiseringskodane. <linkExternal>Samanlikn gjenopprettingsmetodar</linkExternal>
settings-recovery-phone-remove-button = Fjern telefonnummeret
settings-recovery-phone-remove-cancel = Avbryt
settings-recovery-phone-remove-success = Gjenopprettingstelefon fjerna


page-setup-recovery-phone-heading = Legg til gjenopprettingstelefon
page-change-recovery-phone = Endre gjenopprettingstelefon
page-setup-recovery-phone-back-button-title = Tilbake til innstillingar
page-setup-recovery-phone-step2-back-button-title = Endre telefonnummer


add-secondary-email-step-1 = Steg 1 av 2
add-secondary-email-error-2 = Det oppstod eit problem med å opprette denne e-posten
add-secondary-email-page-title =
    .title = Sekundær e-postadresse
add-secondary-email-enter-address =
    .label = Skriv inn e-postadresse
add-secondary-email-cancel-button = Avbryt
add-secondary-email-save-button = Lagre
add-secondary-email-mask = E-postalias kan ikkje brukast som sekundær e-postadresse


add-secondary-email-step-2 = Steg 2 av 2
verify-secondary-email-page-title =
    .title = Sekundær e-postadresse
verify-secondary-email-verification-code-2 =
    .label = Skriv inn stadfestingskoden din
verify-secondary-email-cancel-button = Avbryt
verify-secondary-email-verify-button-2 = Stadfest
verify-secondary-email-please-enter-code-2 = Skriv inn stadfestingskoden som vart sendt til <strong>{ $email }</strong> innan 5 minutt.
verify-secondary-email-success-alert-2 = { $email } lagt til
verify-secondary-email-resend-code-button = Send stadfestingskode på nytt.


delete-account-link = Slett kontoen
inactive-update-status-success-alert = Innlogga. { -product-mozilla-account }-en din og data held fram med å vere aktive.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Finn ut kvar den private informasjonen din er eksponert og ta kontroll
product-promo-monitor-cta = Få ei gratis skanning
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Oppdag eit nytt lag med anonym surfing og vern.
product-promo-vpn-cta = Få { -product-mozilla-vpn-short }


profile-heading = Profil
profile-picture =
    .header = Bilde
profile-display-name =
    .header = Visingsnamn
profile-primary-email =
    .header = Primær e-postadresse


progress-bar-aria-label-v2 = Steg { $currentStep } av { $numberOfSteps }.


security-heading = Sikkerheit
security-password =
    .header = Passord
security-password-created-date = Oppretta: { $date }
security-not-set = Ikkje innstilt
security-action-create = Opprett
security-set-password = Vel eit passord for å synkronisere og bruke visse kontotryggingsfunksjonar.
security-recent-activity-link = Vis nyleg kontoaktivitet
signout-sync-header = Økta har gått ut
signout-sync-session-expired = Noko gjekk diverre gale. Logg ut frå nettlesaren og prøv på nytt.
signout-sync-page-title = Økta har gått ut


tfa-row-backup-codes-title = Reserve-autentiseringskodar
tfa-row-backup-codes-not-available = Ingen kodar tilgjengeleg
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } attståande kode
       *[other] { $numCodesAvailable } attståande kodar
    }
tfa-row-backup-codes-get-new-cta-v2 = Lag nye kodar
tfa-row-backup-codes-add-cta = Legg til
tfa-row-backup-codes-description-2 = Dette er den tryggaste gjenopprettingsmetoden dersom du ikkje kan bruke mobiltelefonen din eller autentiseringsapp.
tfa-row-backup-phone-title-v2 = Gjenopprettingstelefon
tfa-row-backup-phone-not-available-v2 = Ingen telefonnummer lagt til
tfa-row-backup-phone-change-cta = Endre
tfa-row-backup-phone-add-cta = Legg til
tfa-row-backup-phone-delete-button = Fjern
tfa-row-backup-phone-delete-title-v2 = Fjern gjenopprettingstelefon
tfa-row-backup-phone-delete-restriction-v2 = Dersom du vil fjerne gjenopprettingstelefonen, legg til reserve-autentiseringskodar eller deaktivere tostegs-autentisering først for å unngå å bli utestengd frå kontoen din.
tfa-row-backup-phone-description-v2 = Dette er den enklaste gjenopprettingsmetoden dersom du ikkje kan bruke autentiseringsappen din.
tfa-row-backup-phone-sim-swap-risk-link = Finn ut meir om SIM-byterisiko
passkey-sub-row-created-date = Oppretta: { $createdDate }
passkey-sub-row-last-used-date = Sist brukt: { $lastUsedDate }
passkey-sub-row-delete-title = Slett passnøkkel
passkey-sub-row-delete-label = Slett { $nickname }
passkey-sub-row-remove-button = Fjern
passkey-delete-modal-heading = Slette passnøkkelen?
passkey-delete-modal-content-v3 = Denne passnøkkelen vil bli fjerna frå kontoen din. Du må logge på med eit passord, ein annan passnøkkel eller ein tilknytt konto.
passkey-delete-modal-cancel-button = Avbryt
passkey-delete-modal-confirm-button = Slett passnøkkel
passkey-delete-success = Passnøkkel sletta
passkey-delete-error = Det oppstod eit problem med å slette passnøkkelen din. Prøv igjen om nokre minutt.
passkey-sub-row-rename-title = Byt namn på passnøkkel
passkey-sub-row-rename-label = Gje nytt namn til { $nickname }
passkey-rename-modal-heading = Byt namn på passnøkkel
passkey-rename-modal-description = Skriv inn eit nytt namn for denne passnøkkelen
passkey-rename-input-label = Passnøkkelnamn
passkey-rename-save-button = Lagre
passkey-rename-cancel-button = Avbryt
passkey-rename-error-empty = Skriv inn eit namn for denne passnøkkelen
passkey-rename-error-too-long = Namnet må innehalde færre enn 256 teikn.
passkey-rename-error-invalid = Berre bokstavar, tal, teiknsetting og symbol er lov.
passkey-rename-error-duplicate = Ein passnøkkel med dette namnet finst allereie
passkey-rename-success = Passnøkkel har fått nytt namn
passkey-rename-error = Det oppstod eit problem med å endre namn på passnøkkelen din. Prøv igjen om nokre minutt.


switch-turn-off = Slå av
switch-turn-on = Slå på
switch-submitting = Sender inn…
switch-is-on = på
switch-is-off = av


row-defaults-action-add = Legg til
row-defaults-action-change = Endre
row-defaults-action-disable = Slå av
row-defaults-status = Ingen


passkey-row-header = Passnøklar
passkey-row-enabled = Aktivert
passkey-row-not-set = Ikkje innstilt
passkey-row-action-create = Opprett
passkey-row-action-create-label = Opprett passnøkkel
passkey-row-description = Gjer innlogging enklare og sikrare ved å bruke telefonen din eller ei anna støtta eining for å få tilgang til kontoen din.
passkey-row-info-link-2 = Les meir
passkey-row-max-limit-banner =
    { $count ->
       *[other] Du har brukt alle dei { $count } passnøklane. Slett ein passnøkkel for å opprette ein ny.
    }
passkey-row-max-limit-disabled-reason = Du har nådd det maksimale talet på passnøklar.


rk-header-1 = Kontogjenopprettingsnøkkel
rk-enabled = Aktivert
rk-not-set = Ikkje innstilt
rk-action-create = Opprett
rk-action-change-button = Endre
rk-action-remove = Fjern
rk-key-removed-2 = Gjenopprettingsnøkkel for konto fjerna
rk-cannot-remove-key = Klarte ikkje å fjerne kontogjenopprettingsnøkkelen din.
rk-refresh-key-1 = Oppdater kontogjenopprettingsnøkkel
rk-content-explain = Gjenopprett informasjonen din når du gløymer passordet ditt.
rk-cannot-verify-session-4 = Beklagar, det oppstod eit problem med å stadfeste økta
rk-remove-modal-heading-1 = Fjerne kontogjenopprettingsnøkkel?
rk-remove-modal-content-1 =
    Dersom du tilbakestiller passordet ditt, vil du ikkje kunne bruke
    kontogjenopprettingsnøkkelen for kontoen, for å få tilgang til dataa dine. Du kan ikkje angre denne handlinga.
rk-remove-error-2 = Klarte ikkje å fjerne kontogjenopprettingsnøkkelen din
unit-row-recovery-key-delete-icon-button-title = Slett kontogjenopprettingsnøkkel


se-heading = Sekundær e-postadresse
    .header = Sekundær e-postadresse
se-cannot-refresh-email = Beklagar, det oppstod eit problem med oppdatering av denne e-posten.
se-cannot-resend-code-3 = Beklagar, det oppstod eit problem med å sende stadfestingskoden på nytt
se-set-primary-successful-2 = { $email } er no den primære e-postadressa di
se-set-primary-error-2 = Beklagar, det oppstod eit problem med å endre den primære e-postadressa di
se-delete-email-successful-2 = { $email } er sletta
se-delete-email-error-2 = Beklagar, det oppstod eit problem med å slette denne e-posten
se-verify-session-3 = Du må stadfeste den geldande økta for å utføre denne handlinga
se-verify-session-error-3 = Beklagar, det oppstod eit problem med å stadfeste økta
se-remove-email =
    .title = Fjern e-postadresse
se-refresh-email =
    .title = Oppdater e-postadresse
se-unverified-2 = ikkje stadfesta
se-unverified-3 = Ikkje stadfesta
se-resend-code-2 =
    Stadfesting nødvendig. <button>Send stadfestingskoden på nytt</button>
    viss han ikkje er i innboksen eller søppelpostmappa.
se-make-primary = Bruk som primær e-postadresse
se-default-content = Få tilgang til kontoen din viss du ikkje kan logge inn med den primære e-postadressa di.
se-content-note-1 =
    Merk: ei sekundær e-postadresse vil ikkje rette opp igjen informasjonen din – du treng 
    ein <a>kontogjenopprettingsnøkkel</a> for det.
se-secondary-email-none = Ingen


tfa-row-header = Tostegs-autentisering
tfa-row-enabled = Aktivert
tfa-row-disabled-status = Avslått
tfa-row-action-add = Legg til
tfa-row-action-disable = Slå av
tfa-row-action-change = Endre
tfa-row-button-refresh =
    .title = Oppdater tostegs-autentisering
tfa-row-cannot-refresh =
    Diverre oppstod det eit problem med å oppdatere
    tostegs-autentisering.
tfa-row-enabled-description = Kontoen din er beskytta av tostegs-autentisering. Du må skrive inn eit eingongspassord frå autentiseringsappen når du loggar inn på { -product-mozilla-account }en din.
tfa-row-enabled-info-link = Korleis dette vernar kontoen din
tfa-row-disabled-description-v2 = Sikre kontoen din ved å bruke ein tredjeparts autentiseringsapp som eit andre steg for å logge på.
tfa-row-cannot-verify-session-4 = Beklagar, det oppstod eit problem med å stadfeste økta
tfa-row-disable-modal-heading = Deaktivere tostegs-autentisering?
tfa-row-disable-modal-confirm = Slå av
tfa-row-disable-modal-explain-1 =
    Du kan ikkje angre denne handlinga. Du har også
    høve til å <linkExternal>erstatte reserve-autentiseringskodane dine</linkExternal>.
tfa-row-disabled-2 = Tostegs-autentisering deaktivert
tfa-row-cannot-disable-2 = Klarte ikkje å deaktivere tostegs-autentisering
tfa-row-verify-session-info = Du må stadfeste den noverande økta di for å konfigurere tostegs-verifisering


terms-privacy-agreement-intro-3 = Ved å halde fram godtek du følgjande:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Bruksvilkår</termsLink> og <privacyLink>personvernfråsegn</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") } <mozillaAccountsTos>tenestevilkår</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernfråsegn</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = Ved å halde fram, godtek du <mozillaAccountsTos>tenestevilkåra</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernfråsegna</mozillaAccountsPrivacy>.


third-party-auth-options-or = Eller
continue-with-google-button = Hald fram med { -brand-google }
continue-with-apple-button = Hald fram med { -brand-apple }


auth-error-102 = Ukjend konto
auth-error-103 = Feil passord
auth-error-105-2 = Ugyldig stadfestingskode
auth-error-110 = Ugyldig token
auth-error-114-generic = Du har prøvd for mange gongar. Prøv igjen seinare.
auth-error-114 = Du har prøvd for mange gongar. Prøv igjen { $retryAfter }.
auth-error-125 = Førespurnaden vart blokkert pga. tryggingsårsaker
auth-error-129-2 = Du skreiv inn eit ugyldig telefonnummer. Kontroller det, og prøv på nytt.
auth-error-138-2 = Ikkje stadfesta økt
auth-error-139 = Sekundær e-postadresse må vere ulik e-postadressa til kontoen din
auth-error-144 = Denne e-postadressa er reservert av ein annan konto. Prøv igjen seinare, eller bruk ei annen e-postadresse.
auth-error-155 = TOTP-token ikkje funne
auth-error-156 = Fann ikkje reserve-autentiseringskoden
auth-error-159 = Ugyldig kontogjenopprettingsnøkkel
auth-error-183-2 = Ugyldig eller utgått stadfestingskode
auth-error-202 = Funksjonen er ikkje aktivert
auth-error-203 = Systemet utilgjengeleg, prøv igjen seinare
auth-error-206 = Kan ikkje lage passord, passordet er allereie angitt
auth-error-214 = Gjenopprettings-telefonnummeret finst allereie
auth-error-215 = Gjenopprettings-telefonnummeret finst ikkje
auth-error-216 = Grensa for tekstmeldingar er nådd
auth-error-218 = Klarte ikkje å fjerne gjenopprettingstelefonen, manglar reserve-autentiseringskodar.
auth-error-219 = Dette telefonnummeret er registrert med for mange kontoar. Prøv eit anna nummer.
auth-error-224 = Fann ikkje passnøkkel
auth-error-225 = Passnøkkelen er allereie registrert
auth-error-226-2 = Grensa for antal passnøklar er nådd. Slett ein for å opprette ein ny.
auth-error-227 = Mislykka passnøkkelautentisering
auth-error-228 = Mislykka registrering av passnøkkel
auth-error-233 = For å opprette ein passnøkkel må du konfigurere skjermlås, PIN-kode, fingeravtrykk eller ansiktsgjenkjenning på eininga eller sikkerheitsnøkkelen. Prøv deretter på nytt.
auth-error-238 = Mislykka passnøkkelutfordring
auth-error-239 = Beklagar, vi kunne ikkje slette kontoen din. Prøv på nytt, eller kontakt brukarstøtte viss problemet held fram.
auth-error-240 = Denne kontoen er deaktivert
auth-error-999 = Uventa feil
auth-error-1001 = Innloggingsforsøket avbrote
auth-error-1002 = Økta er slutt. Logg inn for å halde fram.
auth-error-1003 = Lokal lagring eller infokapslar er framleis slått av
auth-error-1008 = Det må vere eit nytt passord
auth-error-1010 = Gyldig passord påkravd
auth-error-1011 = Gyldig e-postadresse påkravd
auth-error-1018 = Stadfestings e-posten din kom i retur. Feil i e-postadressa?
auth-error-1020 = Feil e-postadresse? firefox.com er ikkje ei gyldig e-postteneste
auth-error-1031 = Du må skrive inn alder for å registrere deg
auth-error-1032 = Du må skrive inn ein gyldig alder for å registrere deg
auth-error-1054 = Feil tostegs-autentiseringskode
auth-error-1056 = Ugyldig reserve-autentiseringskode
auth-error-1062 = Ugyldig omdirigering
auth-error-1064 = Feil e-postadresse? { $domain } er ikkje ei gyldig e-postteneste
auth-error-1066 = E-postmasker kan ikkje brukast til å opprette ein konto.
auth-error-1067 = Feilksriven e-postadresse?
recovery-phone-number-ending-digits = Nummer som sluttar på { $lastFourPhoneNumber }
oauth-error-1000 = Noko gjekk gale. Lat att fana og prøv på nytt.


passkey-registration-canceled-v3 = Oppsettet av passnøkkel vart avbrote. Prøv på nytt.
passkey-registration-error-try-again = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt.
passkey-registration-error-not-allowed-existing-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Denne passnøkkelen er kanskje allereie registrert.
passkey-registration-error-timeout-v2 = Det oppstod et tidsavbrudd under oppsettet av passnøkkelen. Prøv på nytt.
passkey-registration-error-not-supported-v3 = Nettlesaren eller eininga di støttar kanskje ikkje passnøklar.
passkey-registration-error-not-supported-link = Les meir
passkey-registration-error-could-not-complete-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen.
passkey-registration-error-could-not-complete-link = Les meir
passkey-registration-error-invalid-state-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Denne passnøkkelen er allereie registrert.
passkey-registration-error-constraint-v2 = Klarte ikkje å fullføre oppsettet av passnøkkelen. Prøv på nytt med ei anna autentiseringsløysing.
passkey-authentication-trouble-heading = Klarte ikkje å logge inn med ein passnøkkel
passkey-authentication-trouble-description = Prøv på nytt eller bruk ein annan påloggingsmetode.
passkey-authentication-trouble-link = Slik brukar du passnøklar
passkey-authentication-error-timeout-v2 = Tidsavbrot ved pålogging med passnøkkel. Prøv på nytt.
passkey-authentication-error-not-supported-v3 = Nettlesaren eller eininga di støttar kanskje ikkje passnøklar.
passkey-authentication-error-not-found-v2 = Passnøkkelen vart ikkje gjenkjend. Prøv å logge inn med ein annan metode.


connect-another-device-signed-in-header = Du er logga inn på { -brand-firefox }
connect-another-device-email-confirmed-banner = E-postadresse stadfesta
connect-another-device-signin-confirmed-banner = Innlogging stadfesta
connect-another-device-signin-to-complete-message = Logg inn på denne { -brand-firefox } for å gjere ferdig konfigurasjonen
connect-another-device-signin-link = Logg inn
connect-another-device-still-adding-devices-message = Legg du framleis til einingar? Logg inn på { -brand-firefox } på ei anna eining for å fullføre oppsettet
connect-another-device-signin-another-device-to-complete-message = Logg inn på { -brand-firefox } på ei anna eining for å fullføre oppsettet
connect-another-device-get-data-on-another-device-message = Vil du ha fanene, bokmerka og passorda dine på ei anna eining?
connect-another-device-cad-link = Kople til ei anna eining
connect-another-device-not-now-link = Ikkje no
connect-another-device-android-complete-setup-message = Logg inn på { -brand-firefox } for Android for å fullføre konfigurasjonen
connect-another-device-ios-complete-setup-message = Logg inn på { -brand-firefox } for iOS for å fullføre konfigurasjonen
connect-another-device-page-title = Kople til ei anna eining


cookies-disabled-header = Lokal lagring og infokapslar er påkravd
cookies-disabled-enable-prompt-2 = Slå på infokapslar og lokal lagring i nettlesaren din for å få tilgang til { -product-mozilla-account }en din. Dette vil aktivere funksjonalitet som for til dømes å hugse deg mellom økter.
cookies-disabled-button-try-again = Prøv igjen
cookies-disabled-learn-more = Les meir
cookies-disabled-page-title = Infokapslar og lokal lagring er påkravd


index-page-title = Logg inn eller opprett ein konto
index-header = Skriv inn e-postadressa di
index-sync-header = Hald fram til { -product-mozilla-account }en din
index-sync-subheader = Synkroniser passorda, fanene og bokmerka dine overalt der du brukar { -brand-firefox }.
index-relay-header = Lag eit e-postalias
index-relay-subheader = Skriv inn e-postadressa dit du vill vidaresende e-postmeldingar frå den maskerte e-postadressa di.
index-subheader-with-servicename = Hald fram til { $serviceName }
index-subheader-default = Hald fram til kontoinnstillingar
index-cta = Registrer deg eller logg inn
index-account-info = Ein { -product-mozilla-account } låser også opp tilgang til meir personvern-beskyttande produkt frå { -brand-mozilla }.
index-email-input =
    .label = Skriv inn e-postadressa di
index-account-delete-success = Kontoen er no sletta
index-delete-sync-data-success = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }.
index-delete-sync-data-success-still-signed-in = Dei synkroniserte dataa dine er sletta frå serverane til { -brand-mozilla }. Dataa vil bli synkroniserte tilbake der du framleis er logga på.
index-email-bounced = Stadfestings e-posten din kom i retur. Feil i e-postadressa?


inline-passwordless-sync-setup-page-title = Hoppe over passordet neste gong?
inline-passwordless-sync-setup-success-banner-v2 = Du er innlogga, og synkronisering er på
inline-passwordless-sync-setup-heading = Hoppe over passordet neste gong?
inline-passwordless-sync-setup-description = Bruk denne passnøkkelen for å logge på raskare.
inline-passwordless-sync-setup-enable-button = Slå på passnøkkel
inline-passwordless-sync-setup-enabling = Slår på…
inline-passwordless-sync-setup-not-now-button = Ikkje no
inline-passwordless-sync-setup-success-alert-v2 = Denne passnøkkelen er aktivert for pålogging og synkronisering.
inline-passwordless-sync-setup-error-cancelled = Stadfestinga med passnøkkelen vart ikkje fullført
inline-passwordless-sync-setup-error-cancelled-description = Stadfest med passnøkkelen din for å sleppe å skrive inn passordet neste gong.
inline-passwordless-sync-setup-error-generic-v2 = Vi klarte ikkje å aktivere denne passnøkkelen for pålogging og synkronisering. Du må bruke passordet ditt neste gong.


inline-recovery-key-setup-create-error = Ops! Vi klarte ikkje å opprette kontogjenopprettingsnøkkelen din. Prøv igjen seinare.
inline-recovery-key-setup-recovery-created = Kontogjenopprettingsnøkkel oppretta
inline-recovery-key-setup-download-header = Sikre kontoen din
inline-recovery-key-setup-download-subheader = Last ned og lagre han no
inline-recovery-key-setup-download-info = Oppbevar denne nøkkelen ein stad du vil hugse - du vil ikkje kunne kome tilbake til denne sida seinare.
inline-recovery-key-setup-hint-header = Tryggingstilråding
inline-recovery-key-setup-create-page-title = Opprett ein kontogjenopprettingsnøkkel
inline-recovery-key-setup-download-page-title = Last ned kontogjenopprettingsnøkkelen
inline-recovery-key-setup-hint-page-title = Legg til eit hint for gjenopprettingsnøkkelen
inline-recovery-setup-choice-page-title = Vel ein gjenopprettingsmetode
inline-recovery-setup-download-codes-page-title = Lagre reservekodane dine
inline-recovery-setup-confirm-code-page-title = Stadfest ein reservekode
inline-recovery-setup-phone-number-page-title = Legg til ein gjenopprettingstelefon
inline-recovery-setup-phone-code-page-title = Stadfest gjenopprettingstelefonen din
inline-recovery-setup-complete-page-title = Tostegs-autentisering på


inline-totp-setup-cancel-setup-button = Avbryt konfigurasjon
inline-totp-setup-continue-button = Hald fram
inline-totp-setup-add-security-link = Legg til eit lag med sikkerheit til kontoen din ved å krevje autentiseringskodar frå ein av <authenticationAppsLink>desse autentiseringsappane</authenticationAppsLink>.
inline-totp-setup-enable-two-step-authentication-default-header-2 = Aktiver tostegs-autentisering <span>for å halde fram til kontoinnstillingane</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Aktiver tostegs-autentisering <span>for å halde fram til { $serviceName }</span>
inline-totp-setup-ready-button = Klar
inline-totp-setup-show-qr-custom-service-header-2 = Skann gautentiseringskoden <span>for å halde fram til { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = Skriv inn koden manuelt <span>for å halde fram til { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = Skann autentiseringskoden <span>for å halde fram til innstillingar</span>
inline-totp-setup-no-qr-default-service-header-2 = Skriv inn koden manuelt <span>for å halde fram til kontoinnstillingar</span>
inline-totp-setup-enter-key-or-use-qr-instructions = Skriv inn den hemmelege nøkkelen i autentiseringsappen din. <toggleToQRButton>Skanne QR-kode i staden?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = Skann QR-koden i autentiseringsappen din, og skriv deretter inn autentiseringskoden han gir. <toggleToManualModeButton>Kan du ikkje skanne koden?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = Ved fullføring, byrjar han å generere autentiseringskodar som du kan skrive inn.
inline-totp-setup-security-code-placeholder = Autentiseringskode
inline-totp-setup-code-required-error = Autentiseringskode påkravd
tfa-qr-code-alt = Bruk koden { $code } or å stille inn tostegs-autentisering i støtta appar.
inline-totp-setup-page-title = Tostegs-autentisering
inline-totp-setup-intro-page-title = Set opp tostegs-autentisering
inline-totp-setup-enrol-page-title = Kople til autentiseringsappen din


page-not-found-heading = Fann ikkje sida
page-not-found-description = Fann ikkje sida du ba om. Vi er varsla, og vil fikse lenkene som ikkje fungerer.
page-not-found-home-button = Heim
page-not-found-page-title = Fann ikkje sida


pair-auth-allow-heading-text = Logga du nettopp på { -brand-firefox }?
pair-auth-allow-confirm-button = Ja, godkjenn eininga
pair-auth-allow-refuse-device-link = Viss dette ikkje var deg, <a>endre passordet ditt</a>
pair-auth-allow-page-title = Godkjenn { -brand-firefox }-innlogging


pair-auth-complete-heading = Eining tilkopla
pair-auth-complete-now-syncing-device-text = Du synkroniserer no med: { $deviceFamily } på { $deviceOS }
pair-auth-complete-sync-benefits-text = No får du tilgang til opne faner, passord og bokmerke på alle einingane dine.
pair-auth-complete-see-tabs-button = Vis faner frå andre einingar
pair-auth-complete-manage-devices-link = Handsam einingar


pair-auth-complete-send-tab-heading = Du er klar for å sende nokre faner
pair-auth-complete-send-tab-device-connected = { $deviceFamily } for { $deviceOS } er tilkopla.
pair-auth-complete-send-tab-benefits = Du kan straks sende opne faner, passord og bokmerke mellom einingar.
pair-auth-complete-page-title = Eining tilkopla
pair-auth-complete-send-tab-page-title = Klar for å sende faner


auth-totp-heading-w-default-service = Skriv inn autentiseringskoden <span>for å halde fram til kontoinnstillingar</span>
auth-totp-heading-w-custom-service = Skriv inn autentiseringskode <span>for å halde fram til { $serviceName }</span>
auth-totp-instruction = Opne autentiseringsappen din og skriv inn autentiseringskoden du får opp.
auth-totp-input-label = Skriv inn 6-sifra kode
auth-totp-confirm-button = Stadfest
auth-totp-code-required-error = Autentiseringskode påkravd
auth-totp-page-title = Kople til med tostegs-autentisering


pair-wait-for-supp-heading-text = Godkjenning er no påkravd <span>frå den andre eininga di</span>
pair-wait-for-supp-page-title = Godkjenn på den andre eininga di


pair-failure-header-v2 = Mislykka einingssamankopling
pair-failure-message-v2 = Konfigurasjonen kunne ikkje fullførast. Logg på med e-posten din.
pair-failure-try-again-link = Prøv igjen
pair-failure-page-title = Mislykka einingssamankopling


pair-sync-header = Synkroniser { -brand-firefox } på telefonen eller nettbrettet ditt
pair-cad-header-v2 = Kople til ei anna eining
pair-already-have-firefox-paragraph = Har du allereie { -brand-firefox } på ein telefon eller eit nettbrett?
pair-sync-your-device-button = Synkroniser eininga di
pair-or-download-subheader = Eller last ned
pair-scan-to-download-message = Skann for å laste ned { -brand-firefox } for mobil, eller send deg sjølv ei <linkExternal>nedlastingslenke</linkExternal>.
pair-not-now-button = Ikkje no
pair-take-your-data-message = Ta med fanene, bokmerka og passorda dine overalt der du brukar { -brand-firefox }.
pair-get-started-button = Kom i gang
pair-qr-code-aria-label = QR-kode


pair-choice-subheader = Synkroniser { -brand-firefox } eopplevinga di
pair-choice-description = Sjå lagra passord, faner, nettlesarlogg og meir – på alle einingane dine.
pair-choice-header-send-tab = Last ned eller opne { -brand-firefox } på eininga du vil sende faner til
pair-choice-legend = Vel eit alternativ for å halde fram:
pair-choice-has-mobile-title = Eg har allereie { -brand-firefox } for mobil
pair-choice-has-mobile-description = Start synkroniseringa di no om du allereie har { -brand-firefox } på mobileininga di.
pair-choice-needs-mobile-title = Eg har ikkje { -brand-firefox } for mobil
pair-choice-needs-mobile-description = Last ned { -brand-firefox } på mobileininga di, og start deretter synkroniseringa.
pair-choice-continue-button = Hald fram
pair-signed-in-successfully = Innlogga!
pair-account-created-now-syncing = Konto opretta. Du synkroniserer no.
pair-password-created-now-syncing = Passord laga. Du synkroniserer no.


pair-download-subheader = Last ned { -brand-firefox } for mobil
pair-download-description = For å synkronisere { -brand-firefox } på telefonen eller nettbrettet ditt, må du først laste ned { -brand-firefox } for mobil. Slik gjer du det:
pair-download-step-scan-qr = <b>Steg { $stepNumber }</b>: Last ned { -brand-firefox } ved å skanne denne QR-koden med kameraet på mobileininga di:
pair-download-step-continue-sync = <b>Steg { $stepNumber }</b>: Vel «Hald fram til synkroniseringe» for å synkronisere { -brand-firefox }-opplevinga på mobileininga di.
pair-continue-to-sync-button = Hald fram til synkronisering
pair-choice-page-title = Kople til ei anna eining
pair-choice-send-tab-page-title = Send faner til ei anna eining
pair-download-page-title = Last ned { -brand-firefox } for mobil


pair-success-header-2 = Eining tilkopla
pair-success-message-2 = Paring vellykka.
pair-success-tab-close-message = Denne fana vil bli attlaten automatisk av { -brand-firefox }.
pair-success-page-title = Eining tilkopla


pair-supp-allow-heading-text = Stadfest paring <span>for { $email }</span>
pair-supp-allow-confirm-button = Stadfest paring
pair-supp-allow-cancel-link = Avbryt
pair-supp-allow-page-title = Stadfest paring


pair-wait-for-auth-heading-text = Godkjenning er no påkravd <span>frå den andre eininga di</span>
pair-wait-for-auth-page-title = Godkjenn på den andre eininga di


pair-unsupported-header = Paring via ein app
pair-unsupported-message = Brukte du systemkameraet? Du må pare med ein { -brand-firefox }-app.
pair-unsupported-oops-header = Ops! Det ser ut som om du ikkje brukar { -brand-firefox }.
pair-unsupported-switch-to-firefox = Byt til { -brand-firefox } og opne denne sida for å kople til ei anna eining.
pair-unsupported-oops-mobile = Ops! Det ser ut som om du ikkje brukar { -brand-firefox }.
pair-unsupported-connecting-mobile-header-v2 = Kople mobileininga di til { -product-mozilla-account }en din
pair-unsupported-connecting-mobile-instructions-v2 = Opne { -brand-firefox } på datamaskina di, gå til <b>firefox.com/pair</b>, og følg instruksjonane på skjermen for å kople til mobileininga di.
pair-unsupported-learn-more-link-v2 = Les meir
pair-unsupported-desktop-firefox-fallback-header-v2 = Ops! Noko gjekk gale.
pair-unsupported-desktop-firefox-fallback-message-v2 = Lat att denne fana og prøv på nytt.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } påkravd
pair-unsupported-system-camera-page-title = Paring via ein app
pair-unsupported-mobile-page-title = Kople til mobileininga di
pair-unsupported-desktop-firefox-fallback-page-title = Noko gjekk gale


pair2-authority-approve-sign-in-heading = Godkjenne innlogging?
pair2-authority-approve-sign-in-confirm-button = Ja, godkjenn innlogging
pair2-authority-approve-sign-in-change-password = Ikkje deg? <changePassword>Endre passordet ditt</changePassword>
pair2-authority-approve-sign-in-page-title = Godkjenn innlogging


pair2-authority-continue-on-mobile-heading = Hald fram på mobileininga di
pair2-authority-continue-on-mobile-description = Følg stega på telefonen eller nettbrettet ditt.
pair2-authority-continue-on-mobile-cancel-button = Avbryt
pair2-authority-continue-on-mobile-page-title = Hald fram på mobileininga di


pair2-authority-download-firefox-heading = Opne { -brand-firefox } for å synkronisere
pair2-authority-download-firefox-instruction-v2 = For å konfigurere synkronisering på tvers av einingar, opne { -brand-firefox } på denne eininga og gå til <b>firefox.com/pair</b>.
pair2-authority-download-firefox-cta = Last ned { -brand-firefox }
pair2-authority-download-firefox-page-title = Opne { -brand-firefox } for å synkronisere


pair2-authority-scan-qr-heading = Skann for å kople til mobileininga di
pair2-authority-scan-qr-instruction = Skann QR-koden med telefonen eller nettbrettet for å synkronisere bokmerka, fanene og meir i { -brand-firefox }.
pair2-authority-scan-qr-code-aria-label = QR-kode for å kople til mobileininga di
pair2-authority-scan-qr-other-ways-link = Andre måtar å logge inn på
pair2-authority-scan-qr-skip-button = Hopp over no
pair2-authority-scan-qr-page-title = Skann for å kople til mobileininga di


pair2-authority-sync-success-heading-v2 = Eininga di er tilkopla
pair2-authority-sync-success-description-v2 = Synkronisering er i gang. Det kan ta litt tid før dei synkroniserte dataa dine visest. Du kan gjerne halde fram med å surfe.
pair2-authority-sync-success-sync-settings-button-v2 = Handsam synkroniseringsinnstillingar
pair2-authority-sync-success-page-title = Eining tilkopla


pair2-authority-timeout-and-cancel-timeout-heading = Vil du framleis kople til ei eining?
pair2-authority-timeout-and-cancel-timeout-description = Det ser ut til at det oppstod eit tidsavbrot. Prøv på nytt om du framleis vil kople til mobileininga di og synkronisere { -brand-firefox }-dataa dine.
pair2-authority-timeout-and-cancel-cancelled-heading = Annulert
pair2-authority-timeout-and-cancel-canceled-description = Viss du ombestemmer deg eller vil kople til ei anna eining, kan du prøve på nytt.
pair2-authority-timeout-and-cancel-try-again-button = Prøv igjen
pair2-authority-timeout-and-cancel-sync-settings-button = Synkroniseringsinnstillingar
pair2-authority-timeout-and-cancel-timeout-page-title = Tilkoplinga fekk tidsavbrot
pair2-authority-timeout-and-cancel-cancelled-page-title = Paring avbroten


pair2-supplicant-approve-sign-in-heading = Eit siste steg for å synkronisere
pair2-supplicant-approve-sign-in-instruction = Godkjenn innlogginga på datamaskina di.
pair2-supplicant-approve-sign-in-cancel-button = Avbryt
pair2-supplicant-approve-sign-in-page-title = Eit siste steg for å synkronisere


pair2-supplicant-connect-this-device-heading = Kople denne eininga til kontoen din?
pair2-supplicant-connect-this-device-connect-button = Kople til
pair2-supplicant-connect-this-device-cancel-button = Avbryt
pair2-supplicant-connect-this-device-page-title = Kople til denne eininga


pair2-supplicant-download-firefox-heading-v2 = Opne { -brand-firefox } på denne eininga
pair2-supplicant-download-firefox-description-v2 = Last ned { -brand-firefox } for å synkronisere bokmerke, historikk og meir på tvers av einingar.
pair2-supplicant-download-firefox-continue-button = Hald fram i { -brand-firefox }
pair2-supplicant-download-firefox-opening-button = Opnar { -brand-firefox }…
pair2-supplicant-download-firefox-download-button = Last ned { -brand-firefox }
pair2-supplicant-download-firefox-have-firefox-button = Eg har allereie { -brand-firefox }
pair2-supplicant-download-firefox-learn-more-link = Les meir
pair2-supplicant-download-firefox-page-title = Opne { -brand-firefox } på denne eininga


pair2-supplicant-connect-hint-page-title = Fullfør samankoplinga i appen


pair2-supplicant-ready-to-scan-heading = For å kople til ei eining
pair2-supplicant-ready-to-scan-instruction = Opne { -brand-firefox } på datamaskina, gå til <b>firefox.com/pair</b> og følg instruksjonane på skjermen for å kople til denne mobileininga.
pair2-supplicant-ready-to-scan-learn-more-link = Les meir
pair2-supplicant-ready-to-scan-page-title = Klar for å skanne


pair2-supplicant-sync-success-heading = Eininga di er tilkopla
pair2-supplicant-sync-success-description-v2 = Synkronisering er i gang. Det kan ta litt tid før dei synkroniserte dataa dine visest. Du kan gjerne halde fram med å surfe.
pair2-supplicant-sync-success-page-title = Eining tilkopla


pair2-supplicant-timeout-and-cancel-timeout-heading = Det ser ut til at det oppstod eit tidsavbrot
pair2-supplicant-timeout-and-cancel-timeout-description = For å kople til mobileininga di og synkronisere { -brand-firefox }-dataa dine, gå til <b>firefox.com/pair</b> på datamaskina di.
pair2-supplicant-timeout-and-cancel-cancelled-heading = Annulert
pair2-supplicant-timeout-and-cancel-canceled-description = For å kople til ei eining når som helst, gå til <b>firefox.com/pair</b> på datamaskina di.
pair2-supplicant-timeout-and-cancel-signed-in-heading = Denne eininga er allereie logga inn
pair2-supplicant-timeout-and-cancel-signed-in-description = For å kople til kontoen din på datamaskina må du logge ut av { -brand-firefox } på denne eininga og deretter gå til <b>firefox.com/pair</b> på datamaskina for å fullføre innlogginga.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Tilkoplinga fekk tidsavbrot
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Paring avbroten
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Eininga er allereie innlogga


permissions-heading = { $serviceName } ønskjer tilgang til:
permissions-label-email = E-postadresse
permissions-label-display-name = Visingsnamn
permissions-label-avatar = Kontobilde
permissions-continue-button = Hald fram
permissions-cancel-button = Avbryt
permissions-page-title = Gå gjennom løyve


force-password-change-heading = Endre passordet ditt
force-password-change-info = Vi oppdaga mistenkjeleg åtferd på { -product-mozilla-account } din. Lag eit nytt passord for å verne kontoen din. Du brukar dette passordet for å logge deg på alle { -product-mozilla-account }tenestene dine.
force-password-change-data-info = Synkronisert historikk, bokmerke, innloggingar og andre personlege data vil ikkje gå tapt.
force-password-change-page-title = Endre passordet ditt


service-welcome-signup-success-banner = { -product-mozilla-account } stadfesta
service-welcome-signin-success-banner = Innlogga!
service-welcome-vpn-heading = Neste: Slå på VPN
service-welcome-vpn-description = Eitt steg til for å forbetre personvernet til nettlesaren. Gå til det opne panelet og slå det på.
service-welcome-vpn-page-title = Slå på VPN


set-password-heading-v2 = Lag passord for å synkronisere
set-password-info-v2 = Dette krypterer dataa dine. Det kan ikkje vere det same som passordet på { -brand-google }- eller { -brand-apple }-kontoen din.


set-password-passwordless-info = Dette passordet krypterer dei synkroniserte dataa dine og held dei sikre.
set-password-page-title = Lag eit passord for å synkronisere


third-party-auth-callback-message = Vent litt, du vert omdirigert til den autoriserte applikasjonen.


account-recovery-confirm-key-heading = Skriv inn kontogjenopprettingsnøkkelen din
account-recovery-confirm-key-instruction = Denne nøkkelen gjenopprettar dei krypterte nettlesardataa dine, til dømes passord og bokmerke, frå { -brand-firefox }-serverar.
account-recovery-confirm-key-input-label =
    .label = Skriv inn den 32-sifra kontogjenopprettingsnøkkelen din
account-recovery-confirm-key-hint = Lagringstipset ditt er:
account-recovery-confirm-key-button-2 = Hald fram
account-recovery-lost-recovery-key-link-2 = Finn du ikkje kontogjenopprettingsnøkkelen din?
account-recovery-confirm-key-page-title = Nullstill passord med gjenopprettingsnøkkel


complete-reset-pw-header-v2 = Lag eit nytt passord
complete-reset-password-success-alert = Passord innstilt
complete-reset-password-error-alert = Det oppstod ein feil under innstilling av passordet ditt.
complete-reset-pw-recovery-key-link = Bruk kontogjenopprettingsnøkkelen
reset-password-complete-banner-heading = Passordet er tilbakestilt.
reset-password-complete-banner-message = Ikkje gløym å generere ein ny kontogjenopprettingsnøkkel frå { -product-mozilla-account }-innstillingane for å hindre framtidige påloggingsproblem.
complete-reset-password-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
complete-reset-password-page-title = Lag eit nytt passord
confirm-backup-code-reset-password-input-label = Skriv inn 10-sifra kode
confirm-backup-code-reset-password-confirm-button = Stadfest
confirm-backup-code-reset-password-subheader = Skriv inn reserve-autentiseringskode
confirm-backup-code-reset-password-instruction = Skriv inn ein av eingongskodane du lagra då du konfigurerte tostegs-autentisering
confirm-backup-code-reset-password-locked-out-link = Er du sperra ute?
confirm-backup-code-reset-password-page-title = Nullstill passordet med ein reservekode


confirm-reset-password-with-code-heading = Sjekk e-posten din
confirm-reset-password-with-code-instruction = Vi har sendt ein stadfestingskode til <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = Skriv inn 8-sifra kode innan 10 minutt
confirm-reset-password-otp-submit-button = Hald fram
confirm-reset-password-otp-resend-code-button = Send koden på nytt
confirm-reset-password-otp-different-account-link = Bruk ein annan konto
confirm-reset-password-with-code-page-title = Sjekk e-posten din for å tilbakestille passordet ditt


confirm-totp-reset-password-header = Tilbakestill passord
confirm-totp-reset-password-subheader-v2 = Skriv inn tostegs-autentiseringskode
confirm-totp-reset-password-instruction-v2 = Sjekk <strong>autentiseringsappen</strong> for å tilbakestille passordet ditt.
confirm-totp-reset-password-trouble-code = Har du poblem med å taste inn koden?
confirm-totp-reset-password-confirm-button = Stadfest
confirm-totp-reset-password-input-label-v2 = Skriv inn 6-sifra kode
confirm-totp-reset-password-use-different-account = Bruk ein annan konto
confirm-totp-reset-password-page-title = Tilbakestill passord med tostegs-autentisering


password-reset-flow-heading = Tilbakestill passordet ditt
password-reset-forgot-heading = Gløymt passordet ditt?
password-reset-alternatives-body = <signInLink>Prøv å logge inn med { -brand-google }, { -brand-apple } eller ein passnøkkel i staden.</signInLink> Eller skriv inn e-postadressa di, så sender vi deg ein kode for å tilbakestille passordet.
password-reset-email-input =
    .label = Skriv inn e-postadressa di
password-reset-submit-button-2 = Hald fram
password-reset-data-recovery-warning = Tilbakestilling av passordet ditt kan påverke om du kan gjenopprette synkroniserte nettlesardata. <learnMoreLink>Les meir</learnMoreLink>
password-reset-flow-page-title = Tilbakestill passord


reset-password-complete-header = Passordet ditt er tilbakestilt
reset-password-confirmed-cta = Hald fram til { $serviceName }
reset-password-confirmed-page-title = Tilbakestilling av passord fullført


password-reset-recovery-method-header = Tilbakestill passord
password-reset-recovery-method-subheader = Vel ein gjenopprettingsmetode
password-reset-recovery-method-details = La oss forsikre oss om at det er du som brukar gjenopprettingsmetodane dine.
password-reset-recovery-method-phone = Gjenopprettingstelefon
password-reset-recovery-method-code = Reserve-autentiseringskodar
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode er att
       *[other] { $numBackupCodes } kodar er att
    }
password-reset-recovery-method-send-code-error-heading = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
password-reset-recovery-method-send-code-error-description = Prøv igjen seinare eller bruk reserve-autentiseringskodane dine.
password-reset-recovery-method-page-title = Tilbakestill passord med ein gjenopprettingsmetode


reset-password-recovery-phone-flow-heading = Tilbakestill passord
reset-password-recovery-phone-heading = Skriv inn gjenopprettingskode
reset-password-recovery-phone-instruction-v3 = Ein 6-sifra kode vart send til telefonnummeret som sluttar på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden går ut etter 5 minutt. Ikkje del denne koden med nokon.
reset-password-recovery-phone-input-label = Skriv inn 6-sifra kode
reset-password-recovery-phone-code-submit-button = Stadfest
reset-password-recovery-phone-resend-code-button = Send koden på nytt
reset-password-recovery-phone-resend-success = Kode sendt
reset-password-recovery-phone-locked-out-link = Er du sperra ute?
reset-password-recovery-phone-send-code-error-heading = Det oppstod eit problem med å sende ein kode
reset-password-recovery-phone-code-verification-error-heading = Det oppstod eit problem med å stadfeste koden din
reset-password-recovery-phone-general-error-description = Prøv igjen seinare.
reset-password-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utgått.
reset-password-recovery-phone-invalid-code-error-link = Vil du bruke reserve-autentiseringskodar i staden?
reset-password-recovery-phone-page-title = Tilbakestill passord med gjenopprettingstelefon
reset-password-with-recovery-key-verified-page-title = Passordet er tilbakestilt
reset-password-complete-new-password-saved = Nytt passord lagra!
reset-password-complete-recovery-key-created = Ny kontogjenopprettingsnøkkel oppretta. Last ned og lagre han no.
reset-password-complete-recovery-key-download-info =
    Denne nøkkelen er viktig for
    datagjenoppretting viss du gløymer passordet ditt. <b>Last ned og lagre han sikkert
    no, sidan du ikkje vil få tilgang til denne sida igjen seinare.</b>
reset-password-with-recovery-key-verified-hint-page-title = Legg til eit hint for gjenopprettingsnøkkelen


server-error-heading = Feil 500
server-error-description = Oi då, noko gjekk gale. Vi har fått beskjed om problemet og skal jobbe med å løyse det.
server-error-home-button = Heim
server-error-page-title = Serverfeil


error-label = Feil:
validating-signin = Validerer innlogging…
complete-signin-error-header = Stadfestingsfeil
signin-link-expired-header = Stadfestingslenka har gått ut
signin-link-expired-message-2 = Lenka du klikka på har gått ut, eller er allereie brukt.
complete-signin-error-page-title = Feil ved stadfesting av innlogging
complete-signin-validating-page-title = Stadfestar innlogging


signin-password-page-title = Skriv inn passordet ditt
signin-cached-page-title = Logg inn
signin-alternative-auth-page-title = Vel ein innloggingsmetode
signin-password-needed-header-2 = Skriv inn passordet ditt <span>for { -product-mozilla-account }en din</span>
signin-button-start-syncing = Start synkronisering
signin-subheader-without-logo-with-servicename = Hald fram til { $serviceName }
signin-subheader-without-logo-default = Hald fram til kontoinnstillingar
signin-button = Logg inn
signin-header = Logg inn
signin-use-a-different-account-link = Bruk ein annan konto
signin-forgot-password-link = Gløymt passordet?
signin-password-button-label = Passord
signin-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
signin-code-expired-error = Koden har gått ut. Logg inn på nytt.
signin-recovery-error = Noko gjekk gale. Logg inn på nytt.
signin-account-locked-banner-heading = Tilbakestill passord
signin-account-locked-banner-description = Vi låste kontoen din for å verne han mot mistenkjeleg aktivitet.
signin-account-locked-banner-link = Tilbakestill passord for å logge inn


report-signin-link-damaged-body = Lenka du trykte på manglar nokre teikn, og kan ha blitt skada av e-postklienten. Kopier adressa nøye, og prøv på nytt.
report-signin-header = Rapportere uautorisert inloggning?
report-signin-body = Du har fått e-post om forsøk på å få tillgang til kontoen din. Vil du rapportere denne aktiviteten som mistenkjeleg?
report-signin-submit-button = Rapporter aktivitet
report-signin-support-link = Kvifor skjer dette?
report-signin-error = Beklagar, det oppstod eit problem med å sende inn rapporten.
report-signin-page-title = Rapporter uautorisert innlogging
signin-bounced-header = Beklagar. Vi har låst kontoen din.
signin-bounced-message = E-poststadfestinga vi sende til { $email } kom i retur, og vi låste kontoen din for å verne { -brand-firefox }-dataa dine.
signin-bounced-help = Dersom dette er en gyldig e-postadresse, <linkExternal>gi oss beskjed</linkExternal>, så kan vi hjelpe deg med å låse opp kontoen din.
signin-bounced-create-new-account = Har du ikkje lenger denne e-postadressa? Lag ein ny konto
back = Tilbake
signin-bounced-page-title = Konto låst


signin-passkey-fallback-header = Fullfør innlogginga
signin-passkey-fallback-heading = Skriv inn passordet ditt for å synkronisere
signin-passkey-fallback-body = For å halde dataa dine trygge, må du oppgi passordet ditt når du brukar denne passnøkkelen.
signin-passkey-fallback-password-label = Passord
signin-passkey-fallback-continue = Hald fram
signin-passkey-fallback-forgot-password-link = Gløymt passordet?
signin-passkey-fallback-no-prf-heading = Passord trengst på denne eininga
signin-passkey-fallback-no-prf-description = Denne nettlesaren eller eininga kan ikkje bruke passnøkkelen din til å logge på for å synkronisere på eiga hand.
signin-passkey-fallback-unwrap-failed-heading = Passnøkkelen din kunne ikkje låse opp synkroniseringa
signin-passkey-fallback-unwrap-failed-description = Noko gjekk gale, så du treng passordet ditt denne gongen.
signin-passkey-fallback-wrap-unusable-link = Les meir
signin-passkey-fallback-page-title = Skriv inn passordet ditt for å synkronisere


signin-passwordless-code-heading = Skriv inn stadfestingskode
signin-passwordless-code-subheading = Innlogginga går raskt om du brukar denne koden.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationMinutes } minutt.
       *[other] Skriv inn koden som vart sendt til <email>{ $email }</email> innan { $expirationMinutes } minutt.
    }
signin-passwordless-code-input-label-v2 = Skriv inn 6-sifra kode
signin-passwordless-code-confirm-button = Stadfest
signin-passwordless-code-required-error = Stadfestingskode påkravd
signin-passwordless-code-expired = Har koden gått ut?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
signin-passwordless-code-resend-link = Send ny kode på e-post.
signin-passwordless-code-resend-error = Noko gjekk gale. Klarte ikkje å sende ein ny kode.
signin-passwordless-code-other-account-link = Bruk ein annan konto


signup-passwordless-code-subheading = Registreringa går raskt om du brukar denne koden.


signin-passwordless-totp-required = Tostegs-autentisering er aktivert på kontoen din. Logg inn med passordet ditt.
signin-passwordless-code-page-title = Logg inn med e-postkode
signup-passwordless-code-page-title = Registrer deg med e-postkode


signin-recovery-method-header = Logg inn
signin-recovery-method-subheader = Vel ein gjenopprettingsmetode
signin-recovery-method-details = La oss forsikre oss om at det er du som brukar gjenopprettingsmetodane dine.
signin-recovery-method-phone = Gjenopprettingstelefon
signin-recovery-method-code-v2 = Reserve-autentiseringskodar
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes }-kode er att
       *[other] { $numBackupCodes }-kodar er att
    }
signin-recovery-method-send-code-error-heading = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
signin-recovery-method-send-code-error-description = Prøv igjen seinare eller bruk reserve-autentiseringskodane dine.
signin-recovery-method-page-title = Logg på med ein gjenopprettingsmetode


signin-recovery-code-heading = Logg inn
signin-recovery-code-sub-heading = Skriv inn reserve-autentiseringskode
signin-recovery-code-instruction-v3 = Skriv inn ein av eingongskodane du lagra då du sette opp tostegs-autentisering.
signin-recovery-code-input-label-v2 = Skriv inn 10-sifra kode
signin-recovery-code-confirm-button = Stadfest
signin-recovery-code-phone-link = Bruk gjenopprettingstelefon
signin-recovery-code-support-link = Er du sperra ute?
signin-recovery-code-required-error = Reserve-autentiseringskode påkravd
signin-recovery-code-use-phone-failure = Det oppstod eit problem med å sende ein kode til gjenopprettingstelefonen din
signin-recovery-code-use-phone-failure-description = Prøv igjen seinare.
signin-recovery-code-page-title = Logg inn med ein reservekode


signin-recovery-phone-flow-heading = Logg inn
signin-recovery-phone-heading = Skriv inn gjenopprettingskode
signin-recovery-phone-instruction-v3 = Ein 6-sifra kode vart send til telefonnummeret som sluttar på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden går ut etter 5 minutt. Ikkje del denne koden med nokon.
signin-recovery-phone-input-label = Skriv inn 6-sifra kode
signin-recovery-phone-code-submit-button = Stadfest
signin-recovery-phone-resend-code-button = Send koden på nytt
signin-recovery-phone-resend-success = Kode sendt
signin-recovery-phone-locked-out-link = Er du sperra ute?
signin-recovery-phone-send-code-error-heading = Det oppstod eit problem med å sende ein kode
signin-recovery-phone-code-verification-error-heading = Det oppstod eit problem med å stadfeste koden din
signin-recovery-phone-general-error-description = Prøv igjen seinare.
signin-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utgått.
signin-recovery-phone-invalid-code-error-link = Vil du bruke reserve-godkjenningskodar i staden?
signin-recovery-phone-success-message = Inlogga. Avgrensingar kan gjelde om du brukar gjenopprettingstelefonen din igjen.
signin-recovery-phone-page-title = Logg på med gjenopprettingstelefon


signin-reported-header = Takk før vaktsemda di
signin-reported-message = Teamet vårt er varsla. Rapportar som denne hjelper oss med å avverja inntrengarar.
signin-reported-page-title = Innlogging rapportert


signin-token-code-heading-2 = Skriv inn stadfestingskode<span> for { -product-mozilla-account }en din</span>
signin-token-code-instruction-v2 = Skriv inn koden som vart sendt til <email>{ $email }</email>, innan 5 minutt.
signin-token-code-input-label-v2 = Skriv inn 6-sifra kode
signin-token-code-confirm-button = Stadfest
signin-token-code-code-expired = Har koden gått ut?
signin-token-code-resend-code-link = Send ny kode på e-post.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
signin-token-code-required-error = Stadfestingskode påkravd
signin-token-code-resend-error = Noko gjekk gale. Klarte ikkje å sende ein ny kode.
signin-token-code-instruction-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
signin-token-code-page-title = Stadfest innlogging med e-postkode


signin-totp-code-header = Logg inn
signin-totp-code-subheader-v2 = Skriv inn tostegs-autentiseringskode
signin-totp-code-instruction-v4 = Sjekk <strong>autentiseringsappen</strong> for å stadfeste innlogginga.
signin-totp-code-input-label-v4 = Skriv inn 6-sifra kode
signin-totp-code-aal-banner-header = Kvifor vert du beden om å autentisere deg?
signin-totp-code-aal-banner-content = Du har konfigurert tostegs-autentisering på kontoen din, men har ikkje logga på med ein kode på denne eininga enno.
signin-totp-code-aal-sign-out = Logg ut på denne eininga
signin-totp-code-aal-sign-out-error = Beklagar, det oppstod eit problem med å logge deg ut
signin-totp-code-confirm-button = Stadfest
signin-totp-code-other-account-link = Bruk ein annan konto
signin-totp-code-recovery-code-link = Har du poblem med å taste inn koden?
signin-totp-code-required-error = Autentiseringskode påkravd
signin-totp-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
signin-totp-code-page-title = Logg inn med tostegs-autentisering


signin-unblock-header = Godkjenn denne innlogginga
signin-unblock-body = Sjekk e-posten din for godkjenningskoden sendt til { $email }.
signin-unblock-code-input = Skriv inn godkjenningskode
signin-unblock-submit-button = Hald fram
signin-unblock-code-required-error = Godkjenningskode påkravd
signin-unblock-code-incorrect-length = Godkjenningskoden må innehalde 8 teikn
signin-unblock-code-incorrect-format-2 = Godkjenningskoden kan berre innehalde bokstavar og/eller tal
signin-unblock-resend-code-button = Ikkje i innboksen eller søppelpost-mappa? Send på nytt
signin-unblock-support-link = Kvifor skjer dette?
signin-unblock-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.
signin-unblock-page-title = Godkjenn denne innlogginga


confirm-signup-code-page-title-2 = Stadfest e-postadressa di
confirm-signup-code-heading-2 = Skriv inn stadfestingskode <span>for { -product-mozilla-account }-en din</span>
confirm-signup-code-instruction-v2 = Skriv inn koden som vart sendt til <email>{ $email }</email>, innan 5 minutt.
confirm-signup-code-input-label = Skriv inn 6-sifra kode
confirm-signup-code-confirm-button = Stadfest
confirm-signup-code-sync-button = Start synkronisering
confirm-signup-code-code-expired = Har koden gått ut?
confirm-signup-code-resend-code-link = Send ny kode på e-post.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekund
    }
confirm-signup-code-success-alert = Kontoen er stadfesta
confirm-signup-code-is-required-error = Stadfestingskode er påkravd
confirm-signup-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake for å bruke eit e-postalias etter at du har logga på.


signup-heading-v2 = Lag passord
signup-relay-info = Eit passord er nødvendig for å sikkert administrere dei maskerte e-postane dine og få tilgang til tryggingsverktøya til { -brand-mozilla }.
signup-sync-info = Synkroniser passorda, bokmerka, og meir, overalt der du brukar { -brand-firefox }.
signup-sync-info-with-payment = Synkroniser passorda, betalingsmetodar, bokmerka, og meir, overalt der du brukar { -brand-firefox }.
signup-change-email-link = Endre e-post
signup-page-title = Opprett kontoen din


signup-confirmed-sync-header = Synkronisering er slått på
signup-confirmed-sync-success-banner = { -product-mozilla-account } stadfesta
signup-confirmed-sync-button = Start nettlesinga
signup-confirmed-sync-description-with-payment-v2 = Passorda dine, betalingsmetodane, adressene, bokmerka, historikken din, og meir, kan synkroniserast overalt der du brukar { -brand-firefox }.
signup-confirmed-sync-description-v2 = Passorda, adressene, bokmerka, historikken, og meir, kan synkroniserast overalt der du brukar { -brand-firefox }.
signup-confirmed-sync-add-device-link = Legg til ei anna eining
signup-confirmed-sync-manage-sync-button = Handsam synkronisering
signup-confirmed-sync-set-password-success-banner = Synkroniseringspassord laga
signup-confirmed-sync-page-title = Synkronisering er slått på


update-firefox-heading = { -brand-firefox }-oppdatering påkravd
update-firefox-description = { -product-mozilla-account }en din brukar funksjonar som ikkje blir støtta versjonen din av { -brand-firefox }. Last ned og installer den nyaste versjonen av { -brand-firefox } for å halde fram.
update-firefox-download-button = Last ned den nyaste versjonen
update-firefox-page-title = { -brand-firefox }-oppdatering påkravd
