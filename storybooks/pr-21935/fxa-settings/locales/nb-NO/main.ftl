



-brand-mozilla = Mozilla
-brand-firefox = Firefox
-product-firefox-accounts = Firefox-kontoer
-product-mozilla-account = Mozilla-konto
-product-mozilla-accounts =
    { $capitalization ->
        [uppercase] Mozilla-kontoer
       *[lowercase] Mozilla-kontoer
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

app-something-went-wrong-heading = Noe gikk galt
app-something-went-wrong-message = Vi har blitt varslet om problemet. Oppdater siden for å prøve på nytt.
app-error-id = Feil-ID: { $errorId }
app-error-details-summary = Feildetaljer
app-query-parameter-err-heading = Ugyldig forespørsel: Ugyldige søkeparametere


app-footer-mozilla-logo-label = { -brand-mozilla }-logo
app-footer-privacy-notice = Nettstedets personvernerklæring
app-footer-terms-of-service = Bruksvilkår


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = Blir åpnet i et nytt vindu


app-loading-spinner-aria-label-loading = Laster …


app-logo-alt-3 =
    .alt = { -brand-mozilla } m-logo



badge-beta = Beta
badge-new = Ny


resend-code-success-banner-heading = En ny kode ble sendt til e-posten din.
resend-link-success-banner-heading = En ny lenke ble sendt til e-posten din.
resend-success-banner-description = Legg til { $accountsEmail } i kontaktene dine for å sikre en problemfri levering.


button-back-aria-label = Tilbake
button-back-title = Tilbake


recovery-key-download-button-v4 = Last ned og fortsett
recovery-key-pdf-download-error = Beklager, det oppstod et problem da kontogjenopprettingsnøkkelen skulle lastes ned.


button-passkey-signin = Logg inn med passnøkkel
button-passkey-signin-loading = Logger inn sikkert …


dark-mode-toggle-light = Lyst
dark-mode-toggle-dark = Mørkt
dark-mode-toggle-system = System
dark-mode-toggle-label = Veksle tema


datablock-download =
    .message = Lastet ned
datablock-copy =
    .message = Kopiert
datablock-print =
    .message = Skrevet ut


datablock-copy-success =
    { $count ->
        [one] Kode kopiert
       *[other] Koder kopiert
    }
datablock-download-success =
    { $count ->
        [one] Kode lastet ned
       *[other] Koder lastet ned
    }
datablock-print-success =
    { $count ->
        [one] Kode skrevet ut
       *[other] Koder skrevet ut
    }


datablock-inline-copy =
    .message = Kopiert


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (anslått)
device-info-block-location-region-country = { $region }, { $country } (anslått)
device-info-block-location-city-country = { $city }, { $country } (anslått)
device-info-block-location-country = { $country } (anslått)
device-info-block-location-unknown = Ukjent plassering
device-info-browser-os = { $browserName } på { $genericOSName }
device-info-browser-device = { $browserName } på { $deviceName }
device-info-ip-address = IP-adresse: { $ipAddress }


firefox-promo-banner-mobile-heading = Når du bytter til { -brand-firefox }, kan du ta med bokmerker, passord, historikk og mer, slik at du kan fortsette å surfe uten avbrudd.
firefox-promo-banner-mobile-description = Synkroniser faner, bokmerker og passord mellom enhetene dine. I tillegg forblir alt trygt kryptert.
firefox-promo-banner-mobile-cta = Koble til en enhet
firefox-promo-banner-switch-heading = Rask å bytte til. Enkel å ta i bruk.
firefox-promo-banner-switch-description = Når du bytter til { -brand-firefox }, kan du ta med bokmerker, passord, historikk og mer, slik at du kan fortsette å surfe uten avbrudd.
firefox-promo-banner-switch-cta = Bytt til { -brand-firefox }


footer-nav-label = Bunntekst
footer-nav-label-auth = Hjelp og tilbakemelding
footer-mozilla-link = { -brand-mozilla }
footer-help-link = Hjelp
footer-feedback-link = Tilbakemelding
footer-privacy-notice = Personvernerklæring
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
form-password-with-inline-criteria-signup-submit-button = Opprett konto
form-password-with-inline-criteria-reset-new-password =
    .label = Nytt passord
form-password-with-inline-criteria-confirm-password =
    .label = Bekreft passord
form-password-with-inline-criteria-reset-submit-button = Lag nytt passord
form-password-with-inline-criteria-old-password-label =
    .label = Gammelt passord
form-password-with-inline-criteria-change-password-submit-button = Endre passord
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Passord
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Gjenta passord
form-password-with-inline-criteria-set-password-submit-button = Start synkronisering
form-password-with-inline-criteria-match-error = Passordene er ikke like
form-password-with-inline-criteria-sr-too-short-message = Passordet må inneholde minst 8 tegn.
form-password-with-inline-criteria-sr-not-email-message = Passordet kan ikke inneholde e-postadressen din.
form-password-with-inline-criteria-sr-not-common-message = Passordet kan ikke være et typisk brukt passord.
form-password-with-inline-criteria-sr-requirements-met = Det angitte passordet følger alle passordkrav.
form-password-with-inline-criteria-sr-passwords-match = De angitte passordene samsvarer.


form-verify-code-default-error = Dette feltet er obligatorisk


form-verify-totp-disabled-button-title-numeric = Skriv inn { $codeLength }-sifret kode for å fortsette
form-verify-totp-disabled-button-title-alphanumeric = Skriv inn koden på { $codeLength } tegn for å fortsette
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-kontogjenopprettingsnøkkel
get-data-trio-title-backup-verification-codes = Reserve-autentiseringskoder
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
    .aria-label = Advarsel
authenticator-app-aria-label =
    .aria-label = Autentiseringsapplikasjon
backup-codes-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskoder aktivert
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Reserve-autentiseringskoder deaktivert
backup-recovery-sms-icon-aria-label =
    .aria-label = Gjenopprettings-SMS slått på
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = Gjenopprettings-SMS slått av
canadian-flag-icon-aria-label =
    .aria-label = Canadisk flagg
checkmark-icon-aria-label =
    .aria-label = Valgt
checkmark-success-icon-aria-label =
    .aria-label = Suksess
checkmark-enabled-icon-aria-label =
    .aria-label = Slått på
chevron-right-icon-aria-label =
    .aria-label = Pil mot høyre
close-icon-aria-label =
    .aria-label = Lukk melding
code-icon-aria-label =
    .aria-label = Kode
edit-icon-aria-label =
    .aria-label = Rediger
error-icon-aria-label =
    .aria-label = Feil
info-icon-aria-label =
    .aria-label = Informasjon
usa-flag-icon-aria-label =
    .aria-label = Amerikansk flagg
icon-loading-arrow-aria-label =
    .aria-label = Laster
icon-passkey-aria-label =
    .aria-label = Passnøkkel
hearts-broken-image-aria-label =
    .aria-label = En datamaskin og en mobiltelefon og et bilde av et knust hjerte på hver av dem
hearts-verified-image-aria-label =
    .aria-label = En datamaskin, en mobiltelefon og et nettbrett med et pulserende hjerte på hver av dem.
signin-recovery-code-image-description =
    .aria-label = Dokument som inneholder skjult tekst.
signin-totp-code-image-label =
    .aria-label = En enhet med en skjult 6-sifret kode.
recovery-key-image-aria-label =
    .aria-label = Illustrasjon som representerer en kontogjenopprettingsnøkkel.
password-image-aria-label =
    .aria-label = En illustrasjon av en inntasting av et passord.
lightbulb-aria-label =
    .aria-label = Illustrasjon av hvordan du lager et oppbevaringshint.
email-code-image-aria-label =
    .aria-label = Illustrasjon av en e-post som inneholder en kode.
recovery-phone-image-description =
    .aria-label = Mobilenhet som mottar en kode via tekstmelding.
recovery-phone-code-image-description =
    .aria-label = Kode mottatt på en mobilenhet.
sync-clouds-image-aria-label-v2 =
    .aria-label = Synkroniseringsikon
add-devices-platforms-image-aria-label =
    .aria-label = Enheter koblet til på tvers av plattformer
confetti-falling-image-aria-label =
    .aria-label = Animert fallende konfetti
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox }-vindu med et rundt merke som viser et grønt hakemerke og «VPN», som viser at VPN-et er aktivt.
sync-devices-image-aria-label =
    .aria-label = Et nettleservindu på en datamaskin og en mobiltelefon, begge synkroniseres, med { -brand-firefox }-maskoten ved siden av.
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-logo
password-success-image-aria-label =
    .aria-label = Illustrasjon som representerer en vellykket passordendring.


inline-recovery-key-setup-signed-in-firefox-2 = Du er logget inn på { -brand-firefox }.
inline-recovery-key-setup-create-header = Sikre kontoen din
inline-recovery-key-setup-create-subheader = Har du et minutt til å beskytte dataene dine?
inline-recovery-key-setup-info = Opprett en kontogjenopprettingsnøkkel slik at du kan gjenopprette synkroniserte nettleserdata hvis du glemmer passordet ditt.
inline-recovery-key-setup-start-button = Opprett kontogjenopprettingsnøkkel
inline-recovery-key-setup-later-button = Gjør det senere


input-password-hide = Skjul passord
input-password-show = Vis passord
input-password-hide-aria-2 = Passordet ditt er for øyeblikket synlig på skjermen.
input-password-show-aria-2 = Passordet ditt er for øyeblikket skjult.
input-password-sr-only-now-visible = Passordet ditt er nå synlig på skjermen.
input-password-sr-only-now-hidden = Passordet ditt er nå skjult.


input-phone-number-country-list-aria-label = Velg land
input-phone-number-enter-number = Skriv inn telefonnummer
input-phone-number-country-united-states = USA
input-phone-number-country-canada = Canada


reset-pwd-link-damaged-header = Lenke for tilbakestilling av passordet er skadet
signin-link-damaged-header = Bekreftelseslenken er skadet
report-signin-link-damaged-header = Ødelagt lenke
report-signin-link-damaged-page-title = Rapporter ødelagt lenke
reset-pwd-link-damaged-message = Lenken du klikket på mangler noen tegn, og kan ha blitt forandret av e-postklienten. Sjekk at du kopierte riktig, og prøv igjen.


link-expired-new-link-button = Motta en ny lenke


remember-password-text = Husker du passordet ditt?
remember-password-passkey-text = Har du en passnøkkel, eller husker du passordet ditt?
remember-password-signin-link = Logg inn


locale-toggle-select-label = Velg språk
locale-toggle-browser-default = Nettleser-standard
error-bad-request = Ugyldig forespørsel
error-bad-request-page-title = Ugyldig forespørsel


pair-unsupported-hint-heading = Fullfør sammenkoblingen i appen
pair-unsupported-hint-step-close-page = Lukk denne siden
pair-unsupported-hint-step-app-menu = Trykk på <b>appmenyen</b>
pair-unsupported-hint-step-sign-in = <b>Logg inn</b>, og skann deretter koden
pair-unsupported-hint-learn-more-link = Les mer


password-strength-balloon-heading = Passordkrav
password-strength-long-instruction = Velg et sterkt passord du ikke har brukt på andre nettsteder. Sørg for at det oppfyller sikkerhetskravene:
password-strength-short-instruction = Velg et sterkt passord:
password-strength-inline-min-length = Minst 8 tegn
password-strength-inline-not-email = Ikke e-postadressen din
password-strength-inline-not-common = Ikke et typisk brukt passord
password-strength-inline-confirmed-must-match = Bekreftelsen samsvarer med det nye passordet
password-strength-inline-passwords-match = Passordene samsvarer
password-requirement-met = { $requirement }, oppfylt
password-requirement-not-met = { $requirement }, ikke oppfylt


promo-qr-mobile-heading = Din telefon. Dine regler.
promo-qr-mobile-heading-treatment-a = Fortsett der du slapp, uansett hvor du er
promo-qr-mobile-heading-treatment-b = Fanene dine og mer, klart på telefonen
promo-qr-mobile-heading-treatment-c = Nettleseren du stoler på, på telefonen din
promo-qr-mobile-heading-treatment-d = Samme { -brand-firefox }. Ulik skjerm.
promo-qr-mobile-heading-treatment-e = Ditt personvern bør ikke stoppe her
promo-qr-mobile-heading-treatment-f = Hold mer av surfingen din for deg selv
promo-qr-mobile-heading-treatment-g = Telefonen din kunne trengt litt mindre støy
promo-qr-mobile-heading-treatment-h = Ta en roligere måte å surfe på med deg
promo-qr-mobile-description-v2 = Skann for å laste ned mobilappen
promo-qr-mobile-qr-alt =
    .alt = QR-kode for å laste ned { -brand-firefox }-mobilappen. Hold kameraet på telefonen over nedre høyre hjørne av skjermen for å skanne den.


account-recovery-notification-cta = Opprett
account-recovery-notification-header-value = Ikke mist dataene dine hvis du glemmer passordet ditt
account-recovery-notification-header-description = Opprett en kontogjenopprettingsnøkkel for å gjenopprette synkroniserte nettleserdata hvis du glemmer passordet ditt.
recovery-phone-promo-cta = Legg til gjenopprettingstelefon
recovery-phone-promo-heading = Legg til ekstra beskyttelse for kontoen din med en gjenopprettingstelefon
recovery-phone-promo-description = Nå kan du logge på med et engangspassord via SMS hvis du ikke kan bruke totrinnsautentiseringsappen din.
recovery-phone-promo-info-link = Les mer om gjenoppretting og SIM-swapping-risiko
promo-banner-dismiss-button =
    .aria-label = Avvis banner


ready-complete-set-up-instruction = Fullfør oppsettet ved å skrive inn det nye passordet ditt på de andre { -brand-firefox }-enhetene dine.
manage-your-account-button = Behandle kontoen din
ready-use-service = Du er nå klar til å bruke { $serviceName }
ready-use-service-default = Du er nå klar til å bruke kontoinnstillingene
ready-account-ready = Kontoen din er klar!
ready-continue = Fortsett
sign-in-complete-header = Innlogging bekreftet
sign-up-complete-header = Konto bekreftet
primary-email-verified-header = Primær e-postadresse bekreftet
sign-in-complete-page-title = Innlogging bekreftet
sign-up-complete-page-title = Konto bekreftet
primary-email-verified-page-title = Primær e-postadresse bekreftet


flow-recovery-key-download-storage-ideas-heading-v2 = Steder å oppbevare nøkkelen din:
flow-recovery-key-download-storage-ideas-folder-v2 = Mappe på sikker enhet
flow-recovery-key-download-storage-ideas-cloud = Pålitelig skylagring
flow-recovery-key-download-storage-ideas-print-v2 = Utskreven fysisk kopi
flow-recovery-key-download-storage-ideas-pwd-manager = Passordbehandler


flow-recovery-key-hint-header-v2 = Legg til et hint for å finne nøkkelen din
flow-recovery-key-hint-message-v3 = Dette hintet skal hjelpe deg med å huske hvor du lagret kontogjenopprettingsnøkkelen din. Vi kan vise den til deg under tilbakestillingen av passordet for å gjenopprette dataene dine.
flow-recovery-key-hint-input-v2 =
    .label = Skriv inn et hint (valgfritt)
flow-recovery-key-hint-cta-text = Fullfør
flow-recovery-key-hint-char-limit-error = Hintet må inneholde færre enn 255 tegn.
flow-recovery-key-hint-unsafe-char-error = Hintet kan ikke inneholde usikre unicode-tegn. Bare bokstaver, tall, tegnsettingstegn og symboler er tillatt.


password-reset-warning-icon = Advarsel
password-reset-chevron-expanded = Skjul advarsel
password-reset-chevron-collapsed = Vis advarsel
password-reset-warning-review-sign-in-options = Se gjennom påloggingsalternativer for å beholde nettleserdata
password-reset-warning-have-key = Har du en kontogjenopprettingsnøkkel?
password-reset-warning-use-key-link-v2 = Bruk den for å tilbakestille passordet ditt og beholde dine nettleserdata
password-reset-warning-signed-in-device = Fortsatt logget inn på en annen enhet?
password-reset-warning-signed-in-device-description = Nettleserdataene dine kan være tilgjengelige. Tilbakestill passordet ditt, og logg deretter på den enheten for å gjenopprette og synkronisere dataene dine.
password-reset-warning-restore-data-link = Les om hvordan du gjenoppretter nettleserdata fra en pålogget enhet
password-reset-warning-new-device = Bruker du en ny enhet, men får ikke tilgang til de gamle?
password-reset-warning-new-device-description = Etter at du har tilbakestilt passordet ditt, vil ikke krypterte nettleserdata på { -brand-firefox }-servere være tilgjengelige på denne enheten.


alert-bar-close-message = Lukk melding


avatar-your-avatar =
    .alt = Avataren din
avatar-default-avatar =
    .alt = Standardavatar


bento-menu-title-3 = { -brand-mozilla }-produkter
bento-menu-tagline = Flere produkter fra { -brand-mozilla } som beskytter personvernet ditt
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox }-nettleser for datamaskiner
bento-menu-firefox-mobile = { -brand-firefox }-nettleser for mobil
bento-menu-made-by-mozilla = Utviklet av { -brand-mozilla }


connect-another-fx-mobile = Få { -brand-firefox } på mobil eller nettbrett
connect-another-find-fx-mobile-2 = Finn { -brand-firefox } i { -google-play } og { -app-store }.
connect-another-play-store-image-2 =
    .alt = Last ned { -brand-firefox } på { -google-play }
connect-another-app-store-image-3 =
    .alt = Last ned { -brand-firefox } på { -app-store }


cs-heading = Tilknyttede tjenester
cs-description = Alt du bruker og er innlogget på.
cs-cannot-refresh = Beklager, det oppstod ett problem under oppdatering av listen over tilkoblede tjenester.
cs-cannot-disconnect = Klienten ble ikke funnet, kan ikke koble fra
cs-logged-out-2 = Logget ut av { $service }
cs-refresh-button =
    .title = Oppdater tilkoblede tjenester
cs-connect-device-button = Koble til en enhet
cs-missing-device-help = Manglende eller duplikatelement?
cs-disconnect-sync-heading = Koble fra Sync


cs-disconnect-sync-content-3 =
    Nettleserdataene dine vil forbli på <span>{ $device }</span>,
    men de vil ikke lenger synkroniseres med kontoen din.
cs-disconnect-sync-reason-3 = Hva er hovedårsaken for å koble fra <span>{ $device }</span>?


cs-disconnect-sync-opt-prefix = Enheten er:
cs-disconnect-sync-opt-suspicious = Mistenkelig
cs-disconnect-sync-opt-lost = Mistet eller stjålet
cs-disconnect-sync-opt-old = Gammel eller erstattet
cs-disconnect-sync-opt-duplicate = Duplikat
cs-disconnect-sync-opt-not-say = Vil helst ikke fortelle


cs-disconnect-advice-confirm = Ok, jeg forstår
cs-disconnect-lost-advice-heading = Tapt eller stjålet enhet frakoblet
cs-disconnect-lost-advice-content-3 = Siden enheten din ble tapt eller stjålet, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingene dine for å holde informasjonen din trygg. Du bør også se etter informasjon fra enhetsprodusenten om fjernsletting av dine data.
cs-disconnect-suspicious-advice-heading = Mistenkelig enhet frakoblet
cs-disconnect-suspicious-advice-content-2 = Hvis den frakoblede enheten virkelig er mistenkelig, bør du endre passordet for { -product-mozilla-account } i kontoinnstillingene dine for å holde informasjonen din trygg. Du bør også endre eventuelle andre passord du har lagret i { -brand-firefox } ved å skrive about:logins i adresselinjen.
cs-sign-out-button = Logg ut


cs-scope-firefox-vpn = { -brand-firefox } sin innebygde VPN


dark-mode-notice-description = Sidene for { -product-mozilla-account } følger nå temainnstillingen på enheten din. Du kan endre temaet nederst på siden.


dc-heading = Datainnsamling og -bruk
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-nettleser
dc-subheader-content-2 = Tillate { -product-mozilla-accounts } å sende tekniske- og interaksjonsdata til { -brand-mozilla }?
dc-subheader-ff-content = For å se gjennom eller oppdatere tekniske data og interaksjonsdata-innstillinger i { -brand-firefox }-nettleseren, åpne innstillingene for { -brand-firefox } og naviger til Personvern og sikkerhet.
dc-opt-out-success-2 = Fravalget vellykket. { -product-mozilla-accounts } sender ikke tekniske data eller interaksjonsdata til { -brand-mozilla }.
dc-opt-in-success-2 = Takk! Deling av disse data hjelper oss med å forbedre { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Dessverre oppstod det et problem under endring av innstillingene for datainnsamling
dc-learn-more = Les mer


dc-subheader-synced-data = Synkroniserte data
dc-synced-data-content = Slett synkroniserte data som er lagret på { -brand-mozilla } sine servere. Dette vil ikke automatisk slette data på enhetene dine eller slå av synkronisering. For å behandle hva som synkroniseres på denne enheten, <accountSettingsLink>gå til «Konto og synkroniser»</accountSettingsLink> i { -brand-firefox } Innstillinger.
dc-synced-data-delete-button = Slett synkroniserte data
drop-down-menu-title-2 = { -product-mozilla-account }-meny
drop-down-menu-account-title = Konto
drop-down-menu-signed-in-as-v2 = Logget inn som
drop-down-menu-sign-out = Logg ut
drop-down-menu-sign-out-error-2 = Beklager, det oppstod et problem med å logge deg av


flow-container-back = Tilbake


delete-sync-data-step-1 = Trinn 1 av 2
delete-sync-data-confirm-pwd-heading = Skriv inn passordet ditt på nytt av sikkerhetshensyn
delete-sync-data-confirm-pwd-input-label = Skriv inn passordet
delete-sync-data-confirm-pwd-submit-button = Fortsett


delete-sync-data-step-2 = Trinn 2 av 2
delete-sync-data-heading = Slette synkroniserte data?
delete-sync-data-content = Dette sletter de synkroniserte dataene dine fra serverne til { -brand-mozilla }, ikke fra enhetene dine. Hvis synkronisering er aktivert, synkroniseres dataene dine tilbake til serverne til { -brand-mozilla }. Synkronisering fortsetter uansett hvor du er logget på.
delete-sync-data-this-device = { $deviceName } (denne enheten)
delete-sync-data-unknown-device = Ukjent enhet
delete-sync-data-sign-out-heading = Logg ut for å stoppe synkronisering av data
delete-sync-data-sign-out-badge = Logg ut
delete-sync-data-cancel = Avbryt
delete-sync-data-delete = Slett
delete-sync-data-delete-and-sign-out = Slett og logg ut


flow-recovery-key-confirm-pwd-heading-v2 = Skriv inn passordet ditt på nytt for å øke sikkerheten
flow-recovery-key-confirm-pwd-input-label = Skriv inn passordet ditt
flow-recovery-key-confirm-pwd-submit-button = Opprett kontogjenopprettingsnøkkel
flow-recovery-key-confirm-pwd-submit-button-change-key = Opprett en ny kontogjenopprettingsnøkkel


flow-recovery-key-download-heading-v2 = Kontogjenopprettingsnøkkelen ble opprettet — Last ned og lagre den nå
flow-recovery-key-download-info-v2 = Denne nøkkelen lar deg gjenopprette dataene dine hvis du glemmer passordet ditt. Last den ned nå og oppbevar den et sted du husker — du vil ikke kunne gå tilbake til denne siden senere.
flow-recovery-key-download-next-link-v2 = Fortsett uten å laste ned


flow-recovery-key-success-alert = Kontogjenopprettingsnøkkel opprettet


flow-recovery-key-info-header = Opprett en kontogjenopprettingsnøkkel i tilfelle du glemmer passordet ditt
flow-recovery-key-info-header-change-key = Endre din kontogjenopprettingsnøkkel
flow-recovery-key-info-shield-bullet-point-v2 = Vi krypterer nettleserdata –– passord, bokmerker og mer. Det er flott for personvernet, men du kan miste dataene dine hvis du glemmer passordet ditt.
flow-recovery-key-info-key-bullet-point-v2 = Derfor er det så viktig å opprette en kontogjenopprettingsnøkkel –– du kan bruke den til å gjenopprette dataene dine.
flow-recovery-key-info-cta-text-v3 = Kom i gang
flow-recovery-key-info-cancel-link = Avbryt


flow-setup-2fa-qr-heading = Koble til autentiseringsappen din
flow-setup-2a-qr-instruction = <strong>Trinn 1:</strong> Skann denne QR-koden med en hvilken som helst autentiseringsapp, som Duo eller Google Authenticator.
flow-setup-2fa-qr-alt-text =
    .alt = QR-kode for å sette opp totrinns-autentisering. Skann den, eller velg «Kan ikke skanne QR-koden?» for å få en hemmelig nøkkel for oppsett i stedet.
flow-setup-2fa-cant-scan-qr-button = Kan du ikke skanne QR-koden?
flow-setup-2fa-manual-key-heading = Skriv inn kode manuelt
flow-setup-2fa-manual-key-instruction = <strong>Trinn 1:</strong> Skriv inn denne koden i din foretrukne autentiseringsapp.
flow-setup-2fa-scan-qr-instead-button = Skanne QR-kode i stedet?
flow-setup-2fa-more-info-link = Les mer om autentiseringsapper
flow-setup-2fa-button = Fortsett
flow-setup-2fa-step-2-instruction = <strong>Trinn 2:</strong> Skriv inn koden fra autentiseringsappen din.
flow-setup-2fa-input-label = Skriv inn 6-sifret kode
flow-setup-2fa-code-error = Ugyldig eller utløpt kode. Sjekk autentiseringsappen din og prøv på nytt.


flow-setup-2fa-backup-choice-heading = Velg en gjenopprettingsmetode
flow-setup-2fa-backup-choice-description = Dette lar deg logge inn hvis du ikke har tilgang til mobilenheten eller autentiseringsappen din.
flow-setup-2fa-backup-choice-phone-title = Gjenopprettingstelefon
flow-setup-2fa-backup-choice-phone-badge = Enklest
flow-setup-2fa-backup-choice-phone-info = Få en gjenopprettingskode via tekstmelding. For øyeblikket tilgjengelig i USA og Canada.
flow-setup-2fa-backup-choice-code-title = Reserve-autentiseringskoder
flow-setup-2fa-backup-choice-code-badge = Tryggest
flow-setup-2fa-backup-choice-code-info = Opprett og lagre engangsautentiseringskoder.
flow-setup-2fa-backup-choice-learn-more-link = Les mer om gjenoppretting og SIM-swapping-risiko


flow-setup-2fa-backup-code-confirm-heading = Skriv inn reserve-autentiseringskode
flow-setup-2fa-backup-code-confirm-confirm-saved = Bekreft at du har lagret kodene dine ved å skrive inn en. Uten disse kodene kan du kanskje ikke logge på hvis du ikke har autentiseringsappen din.
flow-setup-2fa-backup-code-confirm-code-input = Skriv inn kode på 10 tegn
flow-setup-2fa-backup-code-confirm-button-finish = Fullfør


flow-setup-2fa-backup-code-dl-heading = Lagre reserve-autentiseringskoder
flow-setup-2fa-backup-code-dl-save-these-codes = Oppbevar disse på et sted du husker. Hvis du ikke har tilgang til autentiseringsappen din, må du oppgi en for å logge på.
flow-setup-2fa-backup-code-dl-button-continue = Fortsett


flow-setup-2fa-inline-complete-success-banner = Totrinns-autentisering aktivert
flow-setup-2fa-inline-complete-success-banner-description = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med den nye totrinnsautentiseringen din.
flow-setup-2fa-inline-complete-backup-code = Reserve-autentiseringskoder
flow-setup-2fa-inline-complete-backup-phone = Gjenopprettingstelefon
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } kode igjen
       *[other] { $count } koder igjen
    }
flow-setup-2fa-inline-complete-backup-code-description = Dette er den sikreste gjenopprettingsmetoden hvis du ikke kan logge på med mobilenheten eller autentiseringsappen din.
flow-setup-2fa-inline-complete-backup-phone-description = Dette er den enkleste gjenopprettingsmetoden hvis du ikke kan logge på med autentiseringsappen din.
flow-setup-2fa-inline-complete-learn-more-link = Slik beskytter dette kontoen din
flow-setup-2fa-inline-complete-continue-button = Fortsett til { $serviceName }
flow-setup-2fa-prompt-heading = Konfigurer totrinns-autentisering
flow-setup-2fa-prompt-description = { $serviceName } krever at du konfigurerer totrinns-autentisering for å holde kontoen din trygg.
flow-setup-2fa-prompt-passkey-success-banner = Vellykket pålogging med passnøkkel
flow-setup-2fa-prompt-passkey-description = { $serviceName } krever også totrinnsautentisering for { -product-mozilla-account }. Etter oppsettet trenger du ikke lenger den når du logger på med en passnøkkel.
flow-setup-2fa-prompt-use-authenticator-apps = Du kan bruke hvilken som helst av <authenticationAppsLink>disse autentiseringsappene</authenticationAppsLink> for å fortsette.
flow-setup-2fa-prompt-continue-button = Fortsett


flow-setup-phone-confirm-code-heading = Skriv inn bekreftelseskode
flow-setup-phone-confirm-code-instruction = En 6-sifret kode ble sendt til <span>{ $phoneNumber }</span> via tekstmelding. Denne koden utløper etter 5 minutter.
flow-setup-phone-confirm-code-input-label = Skriv inn 6-sifret kode
flow-setup-phone-confirm-code-button = Bekreft
flow-setup-phone-confirm-code-expired = Har koden utløpt?
flow-setup-phone-confirm-code-resend-code-button = Send koden på nytt
flow-setup-phone-confirm-code-resend-code-success = Kode sendt
flow-setup-phone-confirm-code-success-message-v2 = Gjenopprettingstelefon lagt til
flow-change-phone-confirm-code-success-message = Gjenopprettingstelefon endret
flow-setup-phone-submit-number-heading = Bekreft telefonnummeret ditt
flow-setup-phone-verify-number-instruction = Du vil motta en tekstmelding fra { -brand-mozilla } med en kode for å bekrefte nummeret ditt. Ikke del denne koden med noen.
flow-setup-phone-submit-number-info-message-v2 = Gjenopprettingstelefon er bare tilgjengelig i USA og Canada. VoIP-numre og telefonalias anbefales ikke.
flow-setup-phone-submit-number-legal = Ved å oppgi nummeret ditt, samtykker du i at vi lagrer det slik at vi kun kan sende deg tekstmeldinger for kontoverifisering. Meldings- og datatakster kan gjelde.
flow-setup-phone-submit-number-button = Send kode


header-menu-open = Lukk meny
header-menu-closed = Meny for nettstednavigering
header-back-to-top-link =
    .title = Tilbake til toppen
header-back-to-settings-link =
    .title = Tilbake til { -product-mozilla-account }-innstillinger
header-title-2 = { -product-mozilla-account }
header-help = Hjelp


la-heading = Tilknyttede kontoer
la-description = Du har autorisert tilgang til følgende kontoer.
la-unlink-button = Fjern tilknytning
la-unlink-account-button = Fjern tilknytning
la-set-password-button = Velg passord
la-unlink-heading = Fjern tilknyting til tredjepartskonto
la-unlink-content-3 = Er du sikker på at du vil fjerne tilknytningen til kontoen din? Det at du fjerner tilknytningen til kontoen din, logger deg ikke automatisk ut av de tilkoblede tjenestene dine. For å gjøre det må du logge deg ut manuelt fra seksjonen Tilkoblede tjenester.
la-unlink-content-4 = Før du fjerner tilknytningen til kontoen din, må du angi et passord. Uten et passord kan du ikke logge inn etter at du har fjernet tilknytningen til kontoen.
nav-linked-accounts = { la-heading }


modal-close-title = Lukk
modal-cancel-button = Avbryt
modal-default-confirm-button = Bekreft


modal-mfa-protected-title = Skriv inn bekreftelseskode
modal-mfa-protected-subtitle = Hjelp oss å forsikre oss om at det er du som endrer kontoinformasjonen din
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationTime } minutt.
       *[other] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationTime } minutter.
    }
modal-mfa-protected-input-label = Skriv inn 6-sifret kode
modal-mfa-protected-cancel-button = Avbryt
modal-mfa-protected-confirm-button = Bekreft
modal-mfa-protected-code-expired = Har koden utløpt?
modal-mfa-protected-resend-code-link = Send ny kode på e-post.
modal-mfa-protected-clock-skew-error = Klokken på enheten din er feil. Korriger dato og klokkeslett på enheten, og prøv deretter på nytt.


mvs-verify-your-email-2 = Bekreft e-postadressen din
mvs-enter-verification-code-2 = Skriv inn bekreftelseskode
mvs-enter-verification-code-desc-2 = Skriv inn bekreftelseskoden som ble sendt til <email>{ $email }</email> innen 5 minutter.
msv-cancel-button = Avbryt
msv-submit-button-2 = Bekreft


nav-settings = Innstillinger
nav-profile = Profil
nav-security = Sikkerhet
nav-connected-services = Tilknyttede tjenester
nav-data-collection = Datainnsamling og -bruk
nav-paid-subs = Betalte abonnement
nav-email-prefs = E-postinnstillinger


page-2fa-change-title = Endre totrinns-autentisering
page-2fa-change-success = Totrinns-autentisering er oppdatert
page-2fa-change-success-additional-message = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med den nye totrinnsautentiseringen din.
page-2fa-change-totpinfo-error = Det oppstod en feil ved bytte av totrinns-autentiseringsappen. Prøv igjen senere.
page-2fa-change-qr-instruction = <strong>Trinn 1:</strong> Skann denne QR-koden med en autentiseringsapp, for eksempel Duo eller Google Authenticator. Dette oppretter en ny tilkobling, og eventuelle gamle tilkoblinger vil ikke lenger fungere.


tfa-backup-codes-page-title = Reserve-autentiseringskoder
tfa-replace-code-error-3 = Det oppstod et problem med å erstatte dine reserve-autentiseringskoder
tfa-create-code-error = Det oppstod et problem med å opprette dine reserve-autentiseringskoder
tfa-replace-code-success-alert-4 = Reserve-autentiseringskoder oppdatert
tfa-create-code-success-alert = Reserve-autentiseringskoder opprettet
tfa-replace-code-download-description = Oppbevar disse på et sted du husker. De gamle kodene dine vil bli erstattet etter at du har fullført neste trinn.
tfa-replace-code-confirm-description = Bekreft at du har lagret kodene dine ved å skrive inn en. De gamle reserve-autentiseringskodene dine vil bli deaktivert når dette trinnet er fullført.
tfa-incorrect-recovery-code-1 = Feil reserve-autentiseringskode


page-2fa-setup-title = Totrinns-autentisering
page-2fa-setup-totpinfo-error = Det oppstod en feil under oppsett av totrinns-autentisering. Prøv på nytt senere.
page-2fa-setup-incorrect-backup-code-error = Den koden er ikke riktig. Prøv på nytt.
page-2fa-setup-success = Totrinns-autentisering er aktivert
page-2fa-setup-success-additional-message = For å beskytte alle tilkoblede enheter bør du logge ut overalt hvor du bruker denne kontoen, og deretter logge på igjen med totrinnsautentisering.


avatar-page-title =
    .title = Profilbilde
avatar-page-add-photo = Legg til bilde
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
avatar-page-saving-button = Lagrer …
avatar-page-zoom-out-button =
    .title = Zoom ut
avatar-page-zoom-in-button =
    .title = Zoom inn
avatar-page-rotate-button =
    .title = Rotere
avatar-page-camera-error = Kunne ikke starte kameraet
avatar-page-new-avatar =
    .alt = nytt profilbilde
avatar-page-file-upload-error-3 = Det oppstod et problem med å laste opp profilbildet ditt.
avatar-page-delete-error-3 = Det oppstod et problem med å slette profilbildet ditt
avatar-page-image-too-large-error-2 = Bildefilen er for stor til å lastes opp


pw-change-header =
    .title = Endre passord
pw-8-chars = Minst 8 tegn
pw-not-email = Ikke e-postadressen din
pw-change-must-match = Nytt passord samsvarer med bekreftelsen
pw-commonly-used = Ikke et typisk brukt passord
pw-tips = Vær trygg — Ikke bruk passord på nytt. Se flere tips for å <linkExternal>lage sterke passord</linkExternal>.
pw-change-cancel-button = Avbryt
pw-change-save-button = Lagre
pw-change-forgot-password-link = Glemt passord?
pw-change-current-password =
    .label = Skriv inn nåværende passord
pw-change-new-password =
    .label = Skriv inn nytt passord
pw-change-confirm-password =
    .label = Bekreft nytt passord
pw-change-success-alert-2 = Passordet er oppdatert


pw-create-header =
    .title = Opprett passord
pw-create-success-alert-2 = Passord satt
pw-create-error-2 = Beklager, det oppstod et problem med å angi passordet ditt


delete-account-header =
    .title = Slett konto
delete-account-step-1-2 = Trinn 1 av 2
delete-account-step-2-2 = Trinn 2 av 2
delete-account-confirm-title-4 = Du kan ha koblet { -product-mozilla-account } til ett eller flere av følgende { -brand-mozilla }-produkter eller -tjenester som holder deg sikker og produktiv på nettet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = Synkroniserer { -brand-firefox }-data
delete-account-product-firefox-addons = { -brand-firefox }-tillegg
delete-account-acknowledge = Bekreft at når du sletter kontoen din:
delete-account-chk-box-1-v4 =
    .label = Alle betalte abonnement du har vil bli sagt opp
delete-account-chk-box-2 =
    .label = Du kan miste lagret informasjon og funksjoner i { -brand-mozilla }-produkter
delete-account-chk-box-3 =
    .label = Gjenaktivering med denne e-postadressen vil kanskje ikke gjenopprette den lagrede informasjonen
delete-account-chk-box-4 =
    .label = Eventuelle utvidelser og temaer som du har publisert til addons.mozilla.org blir slettet
delete-account-continue-button = Fortsett
delete-account-delete-button-passwordless = Slett konto
delete-account-password-input =
    .label = Skriv inn passord
delete-account-cancel-button = Avbryt
delete-account-delete-button-2 = Slett


delete-sync-data-page-title = Slett synkroniserte data
delete-sync-data-back-button-title = Tilbake til innstillinger
delete-sync-data-success = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }.
delete-sync-data-success-still-signed-in = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Dataene vil bli synkronisert tilbake der du fortsatt er logget på.
delete-sync-data-error = Vi kunne ikke slette de synkroniserte dataene dine fra serverne til { -brand-mozilla }. Prøv på nytt senere.
delete-sync-data-sign-out-error = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Vi kunne ikke logge av enkelte enheter. Prøv på nytt senere.


display-name-page-title =
    .title = Visningsnavn
display-name-input =
    .label = Skriv inn visningsnavn
submit-display-name = Lagre
cancel-display-name = Avbryt
display-name-update-error-2 = Det oppstod et problem med å oppdatere visningsnavnet ditt.
display-name-success-alert-2 = Visningsnavn oppdatert


page-passkey-add-creating-heading = Oppretter passnøkkel…
page-passkey-add-follow-prompts = Følg instruksjonene på enheten din.
page-passkey-add-cancel = Avbryt


page-passkey-add-success = Passnøkkel opprettet
page-passkey-add-error-system-v3 = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt senere.


recent-activity-title = Nylig kontoaktivitet
recent-activity-show-more-button = Vis mer
recent-activity-account-create-v2 = Konto opprettet
recent-activity-account-disable-v2 = Konto deaktivert
recent-activity-account-enable-v2 = Konto aktivert
recent-activity-account-login-v2 = Kontoinnlogging startet
recent-activity-account-reset-v2 = Tilbakestilling av passord startet
recent-activity-emails-clearBounces-v2 = E-postavvisinger fjernet
recent-activity-account-login-failure = Forsøk på kontoinnlogging mislyktes
recent-activity-account-two-factor-added = Totrinns-autentisering aktivert
recent-activity-account-two-factor-requested = Totrinns-autentisering forespurt
recent-activity-account-two-factor-failure = Totrinns-autentisering mislyktes
recent-activity-account-two-factor-success = Totrinns-autentisering vellykket
recent-activity-account-two-factor-removed = Totrinns-autentisering fjernet
recent-activity-account-password-reset-requested = Kontoen forespurte tilbakestilling av passord
recent-activity-account-password-reset-success = Tilbakestilling av kontopassordet var vellykket
recent-activity-account-recovery-key-added = Kontogjenopprettingsnøkkel aktivert
recent-activity-account-recovery-key-verification-failure = Bekreftelse av kontogjenopprettingsnøkkel mislyktes
recent-activity-account-recovery-key-verification-success = Bekreftelse av kontogjenopprettingsnøkkel var vellykket
recent-activity-account-recovery-key-removed = Gjenopprettingsnøkkel for konto fjernet
recent-activity-account-password-added = Nytt passord lagt til
recent-activity-account-password-changed = Passordet er endret
recent-activity-account-secondary-email-added = Sekundær e-postadresse lagt til
recent-activity-account-secondary-email-removed = Sekundær e-postadesse fjernet
recent-activity-account-emails-swapped = Primær og sekundær e-postadresse byttet om
recent-activity-session-destroy = Logget ut av økten
recent-activity-account-recovery-phone-send-code = Gjenopprettingstelefon-kode sendt
recent-activity-account-recovery-phone-setup-complete = Konfigurasjonen av gjenopprettingstelefon er fullført
recent-activity-account-recovery-phone-signin-complete = Innlogging med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-signin-failed = Innlogging med gjenopprettingstelefon mislyktes
recent-activity-account-recovery-phone-removed = Gjenopprettingstelefonen er fjernet
recent-activity-account-recovery-codes-replaced = Gjenopprettingskoder erstattet
recent-activity-account-recovery-codes-created = Gjenopprettingskoder opprettet
recent-activity-account-recovery-codes-signin-complete = Innlogging med gjenopprettingskoder fullført
recent-activity-password-reset-otp-sent = Bekreftelseskode for tilbakestilling av passord sendt
recent-activity-password-reset-otp-verified = Bekreftelseskode for tilbakestilling av passord bekreftet
recent-activity-must-reset-password = Tilbakestilling av passord kreves
recent-activity-account-recovery-phone-replace-complete = Gjenopprettingstelefon erstattet
recent-activity-account-recovery-phone-replace-failure = Erstatning av gjenopprettingstelefon mislyktes
recent-activity-account-two-factor-replace-success = Totrinns-autentisering erstattet
recent-activity-account-two-factor-replace-failure = Erstatning av totrinns-autentisering mislyktes
recent-activity-account-recovery-phone-setup-failed = Oppsett av gjenopprettingstelefon mislyktes
recent-activity-account-recovery-phone-reset-password-complete = Tilbakestilling av passord med gjenopprettingstelefon fullført
recent-activity-account-recovery-phone-reset-password-failed = Tilbakestilling av passord med gjenopprettingstelefon mislyktes
recent-activity-account-mfa-otp-sent = Godkjennelse for kontoendring er forespurt
recent-activity-account-mfa-otp-verified = Kontoendring godkjent
recent-activity-account-mfa-otp-failed = Godkjenning av kontoendring mislyktes
recent-activity-account-passkey-registration-success = Passnøkkel lagt til
recent-activity-account-passkey-registration-failure = Registrering av passnøkkel mislyktes
recent-activity-account-passkey-removed = Passnøkkel fjernet
recent-activity-account-passkey-authentication-success = Pålogging med passnøkkel fullført
recent-activity-account-passkey-authentication-failure = Pålogging med passnøkkel mislyktes
recent-activity-account-passwordless-login-otp-sent = Kode for passordløs innlogging sendt
recent-activity-account-passwordless-login-otp-failed = Sending av kode for passordløs innlogging mislyktes
recent-activity-account-passwordless-login-otp-verified = Kode for passordløs innlogging bekreftet
recent-activity-account-passwordless-registration-complete = Registrering av passordløs konto fullført
recent-activity-account-recovery-codes-set = Gjenopprettingskoder satt opp
recent-activity-account-passkey-wrap-created = Passnøkkel aktivert for synkronisering
recent-activity-account-passkey-wrap-creation-failure = Synkroniseringsoppsett med passnøkkel mislyktes
recent-activity-account-passkey-wrap-deleted = Tilgang til synkronisering av passnøkler er fjernet
recent-activity-account-passkey-wrap-deletion-failure = Kunne ikke fjerne tilgang til synkronisering av passnøkler
recent-activity-account-passkey-wrap-invalidated = Tilgang til synkronisering av passnøkler fjernet etter tilbakestilling av passord
recent-activity-unknown = Annen kontoaktivitet


recovery-key-create-page-title = Kontogjenopprettingsnøkkel
recovery-key-create-back-button-title = Tilbake til innstillingene


recovery-phone-remove-header = Fjern gjenopprettingstelefonnummeret
settings-recovery-phone-remove-info = Dette vil fjerne <strong>{ $formattedFullPhoneNumber }</strong> som gjenopprettingstelefonnummeret ditt.
settings-recovery-phone-remove-recommend = Vi anbefaler at du beholder denne metoden fordi den er enklere enn å lagre reserve-autentiseringskoder.
settings-recovery-phone-remove-recovery-methods = Hvis du sletter den, må du sørge for at du fortsatt har dine lagrede reserve-autentiseringskoder. <linkExternal>Sammenlign gjenopprettingsmetoder</linkExternal>
settings-recovery-phone-remove-button = Fjern telefonnummeret
settings-recovery-phone-remove-cancel = Avbryt
settings-recovery-phone-remove-success = Gjenopprettingstelefonen er fjernet


page-setup-recovery-phone-heading = Legg til gjenopprettingstelefon
page-change-recovery-phone = Endre gjenopprettingstelefon
page-setup-recovery-phone-back-button-title = Tilbake til innstillinger
page-setup-recovery-phone-step2-back-button-title = Endre telefonnummer


add-secondary-email-step-1 = Trinn 1 av 2
add-secondary-email-error-2 = Det oppstod et problem med å opprette denne e-posten.
add-secondary-email-page-title =
    .title = Sekundær e-postadresse
add-secondary-email-enter-address =
    .label = Skriv inn e-postadresse
add-secondary-email-cancel-button = Avbryt
add-secondary-email-save-button = Lagre
add-secondary-email-mask = E-postalias kan ikke brukes som en sekundær e-postadresse


add-secondary-email-step-2 = Trinn 2 av 2
verify-secondary-email-page-title =
    .title = Sekundær e-postadresse
verify-secondary-email-verification-code-2 =
    .label = Skriv inn bekreftelseskoden din
verify-secondary-email-cancel-button = Avbryt
verify-secondary-email-verify-button-2 = Bekreft
verify-secondary-email-please-enter-code-2 = Skriv inn bekreftelseskoden som ble sendt til <strong>{ $email }</strong> innen 5 minutter.
verify-secondary-email-success-alert-2 = { $email } lagt til
verify-secondary-email-resend-code-button = Send bekreftelseskoden på nytt


delete-account-link = Slett kontoen
inactive-update-status-success-alert = Innlogget. { -product-mozilla-account }-en og dataene dine vil forbli aktive.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Finn ut hvor din private informasjon er eksponert og ta kontroll
product-promo-monitor-cta = Få gratis skanning
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Oppdag et nytt lag med anonym surfing og beskyttelse.
product-promo-vpn-cta = Få { -product-mozilla-vpn-short }


profile-heading = Profil
profile-picture =
    .header = Bilde
profile-display-name =
    .header = Visningsnavn
profile-primary-email =
    .header = Primær e-post


progress-bar-aria-label-v2 = Trinn { $currentStep } av { $numberOfSteps }.


security-heading = Sikkerhet
security-password =
    .header = Passord
security-password-created-date = Opprettet den { $date }
security-not-set = Ikke angitt
security-action-create = Opprett
security-set-password = Angi et passord for å synkronisere og bruke visse sikkerhetsfunksjoner for kontoen.
security-recent-activity-link = Vis nylig kontoaktivitet
signout-sync-header = Økten har utløpt
signout-sync-session-expired = Beklager, noe gikk galt. Logg ut fra nettlesermenyen og prøv på nytt.
signout-sync-page-title = Økten har utløpt


tfa-row-backup-codes-title = Reserve-autentiseringskoder
tfa-row-backup-codes-not-available = Ingen koder er tilgjengelige
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } kode igjen
       *[other] { $numCodesAvailable } koder igjen
    }
tfa-row-backup-codes-get-new-cta-v2 = Opprett nye koder
tfa-row-backup-codes-add-cta = Legg til
tfa-row-backup-codes-description-2 = Dette er den sikreste gjenopprettingsmetoden hvis du ikke kan bruke mobilenheten eller autentiseringsappen din.
tfa-row-backup-phone-title-v2 = Gjenopprettingstelefon
tfa-row-backup-phone-not-available-v2 = Ingen telefonnummer lagt til
tfa-row-backup-phone-change-cta = Endre
tfa-row-backup-phone-add-cta = Legg til
tfa-row-backup-phone-delete-button = Fjern
tfa-row-backup-phone-delete-title-v2 = Fjern gjenopprettingstelefonnummeret
tfa-row-backup-phone-delete-restriction-v2 = Hvis du vil fjerne gjenopprettingstelefonen din, må du legge til reserve-autentiseringskoder eller deaktivere totrinns-autentisering først for å unngå å bli låst ute av kontoen din.
tfa-row-backup-phone-description-v2 = Dette er den enkleste gjenopprettingsmetoden hvis du ikke kan bruke autentiseringsappen din.
tfa-row-backup-phone-sim-swap-risk-link = Les mer om SIM-swapping-risiko
passkey-sub-row-created-date = Opprettet: { $createdDate }
passkey-sub-row-last-used-date = Sist brukt: { $lastUsedDate }
passkey-sub-row-delete-title = Slett passnøkkel
passkey-sub-row-delete-label = Fjern { $nickname }
passkey-sub-row-remove-button = Fjern
passkey-delete-modal-heading = Slette passnøkkelen din?
passkey-delete-modal-content-v3 = Denne passnøkkelen vil bli fjernet fra kontoen din. Du må logge på med et passord, en annen passnøkkel eller en tilknyttet konto.
passkey-delete-modal-cancel-button = Avbryt
passkey-delete-modal-confirm-button = Slett passnøkkel
passkey-delete-success = Passnøkkel slettet
passkey-delete-error = Det oppstod et problem med å slette passnøkkelen din. Prøv igjen om noen minutter.
passkey-sub-row-rename-title = Endre navn på passnøkkel
passkey-sub-row-rename-label = Gi nytt navn til { $nickname }
passkey-rename-modal-heading = Endre navn på passnøkkel
passkey-rename-modal-description = Skriv inn et nytt navn for denne passnøkkelen.
passkey-rename-input-label = Passnøkkelnavn
passkey-rename-save-button = Lagre
passkey-rename-cancel-button = Avbryt
passkey-rename-error-empty = Skriv inn et navn for denne passnøkkelen.
passkey-rename-error-too-long = Navnet må inneholde færre enn 256 tegn.
passkey-rename-error-invalid = Bare bokstaver, tall, tegnsetting og symboler er tillatt.
passkey-rename-error-duplicate = En passnøkkel med dette navnet finnes allerede
passkey-rename-success = Passnøkkel omdøpt
passkey-rename-error = Det oppstod et problem med å endre navn på passnøkkelen din. Prøv igjen om noen minutter.


switch-turn-off = Slå av
switch-turn-on = Slå på
switch-submitting = Sender inn…
switch-is-on = på
switch-is-off = av


row-defaults-action-add = Legg til
row-defaults-action-change = Endre
row-defaults-action-disable = Slå av
row-defaults-status = Ingen


passkey-row-header = Passnøkkler
passkey-row-enabled = Påslått
passkey-row-not-set = Ikke angitt
passkey-row-action-create = Opprett
passkey-row-action-create-label = Opprett passnøkkel
passkey-row-description = Gjør innlogging enklere og sikrere ved å bruke telefonen din eller en annen støttet enhet for å få tilgang til kontoen din.
passkey-row-info-link-2 = Les mer
passkey-row-max-limit-banner =
    { $count ->
       *[other] Du har brukt alle { $count } passnøkler. Slett en passnøkkel for å opprette en ny.
    }
passkey-row-max-limit-disabled-reason = Du har nådd det maksimale antallet passnøkler.


rk-header-1 = Kontogjenopprettingsnøkkel
rk-enabled = Slått på
rk-not-set = Ikke angitt
rk-action-create = Opprett
rk-action-change-button = Endre
rk-action-remove = Fjern
rk-key-removed-2 = Kontogjenopprettingsnøkkelen er fjernet
rk-cannot-remove-key = Kunne ikke fjerne kontogjenopprettingsnøkkelen.
rk-refresh-key-1 = Oppdater kontogjenopprettingsnøkkelen
rk-content-explain = Gjenopprett informasjonen din når du glemmer passordet ditt.
rk-cannot-verify-session-4 = Beklager, det oppstod et problem med å bekrefte økten din
rk-remove-modal-heading-1 = Fjerne kontogjenopprettingsnøkkel?
rk-remove-modal-content-1 = Hvis du tilbakestiller passordet ditt, vil du ikke kunne bruke kontogjenopprettingsnøkkelen din til å få tilgang til dataene dine. Du kan ikke angre denne handlingen.
rk-remove-error-2 = Kunne ikke fjerne kontogjenopprettingsnøkkelen
unit-row-recovery-key-delete-icon-button-title = Slett kontogjenopprettingsnøkkelen


se-heading = Sekundær e-postadresse
    .header = Sekundær e-postadresse
se-cannot-refresh-email = Dessverre oppstod det et problem med å oppdatere e-postadressen.
se-cannot-resend-code-3 = Beklager, det oppstod et problem med å sende bekreftelseskoden
se-set-primary-successful-2 = { $email } er nå din primære e-postadresse
se-set-primary-error-2 = Beklager, det oppstod et problem med å endre den primære e-postadressen din.
se-delete-email-successful-2 = { $email } er slettet
se-delete-email-error-2 = Beklager, det oppstod et problem med å slette denne e-postadressen.
se-verify-session-3 = Du må bekrefte din nåværende økt for å utføre denne handlingen.
se-verify-session-error-3 = Beklager, det oppstod et problem med å bekrefte økten din
se-remove-email =
    .title = Fjern e-postadresse
se-refresh-email =
    .title = Oppdater e-postadresse
se-unverified-2 = ubekreftet
se-unverified-3 = Ubekreftet
se-resend-code-2 = Bekreftelse kreves. <button>Send bekreftelseskoden på nytt</button> hvis den ikke er i innboksen eller spam-mappen din.
se-make-primary = Gjør til primær
se-default-content = Få tilgang til kontoen din hvis du ikke kan logge inn med den primære e-postadressen din.
se-content-note-1 = Merk: En sekundær e-postadresse gjenoppretter ikke informasjonen din — du trenger en <a>kontogjenopprettingsnøkkel</a> for det.
se-secondary-email-none = Ingen


tfa-row-header = Totrinns-autentisering
tfa-row-enabled = Slått på
tfa-row-disabled-status = Slått av
tfa-row-action-add = Legg til
tfa-row-action-disable = Slå av
tfa-row-action-change = Endre
tfa-row-button-refresh =
    .title = Oppdater totrinns-autentisering
tfa-row-cannot-refresh = Dessverre oppstod det et problem med å oppdatere totrinns-autentisering.
tfa-row-enabled-description = Kontoen din er beskyttet av totrinns-autentisering. Du må oppgi en engangskode fra autentiseringsappen din når du logger deg på { -product-mozilla-account }.
tfa-row-enabled-info-link = Slik beskytter dette kontoen din
tfa-row-disabled-description-v2 = Bidra til å sikre kontoen din ved å bruke en tredjeparts autentiseringsapp som et andre trinn for å logge inn.
tfa-row-cannot-verify-session-4 = Beklager, det oppstod et problem med å bekrefte økten din
tfa-row-disable-modal-heading = Slå av totrinns-autentisering
tfa-row-disable-modal-confirm = Slå av
tfa-row-disable-modal-explain-1 = Du kan ikke angre denne handlingen. Du har også muligheten til å <linkExternal>erstatte reserve-autentiseringskodene dine</linkExternal>.
tfa-row-disabled-2 = Totrinns-autentisering deaktivert
tfa-row-cannot-disable-2 = Totrinns-autentisering kunne ikke deaktiveres
tfa-row-verify-session-info = Du må bekrefte din nåværende økt for å konfigurere totrinns-autentisering


terms-privacy-agreement-intro-3 = Ved å fortsette godtar du følgende:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Bruksvilkår</termsLink> og <privacyLink>personvernerklæring</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>bruksvilkår</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernerklæring</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = Ved å fortsette godtar du <mozillaAccountsTos>bruksvilkårene</mozillaAccountsTos> og <mozillaAccountsPrivacy>personvernerklæringen</mozillaAccountsPrivacy>.


third-party-auth-options-or = eller
continue-with-google-button = Fortsett med { -brand-google }
continue-with-apple-button = Fortsett med { -brand-apple }


auth-error-102 = Ukjent konto
auth-error-103 = Feil passord
auth-error-105-2 = Ugyldig bekreftelseskode
auth-error-110 = Ugyldig token
auth-error-114-generic = Du har prøvd for mange ganger. Prøv igjen senere.
auth-error-114 = Du har prøvd for mange ganger. Prøv igjen { $retryAfter }.
auth-error-125 = Forespørselen ble blokkert av sikkerhetsmessige årsaker
auth-error-129-2 = Du skrev inn et ugyldig telefonnummer. Sjekk det og prøv på nytt.
auth-error-138-2 = Ubekreftet økt
auth-error-139 = Sekundær e-postadresse må være forskjellig fra e-postadressen til din konto
auth-error-144 = Denne e-postadressen er reservert av en annen konto. Prøv igjen senere, eller bruk en annen e-postadresse.
auth-error-155 = TOTP-token ikke funnet
auth-error-156 = Fant ikke reserve-autentiseringskode
auth-error-159 = Ugyldig kontogjenopprettingsnøkkel
auth-error-183-2 = Ugyldig eller utløpt bekreftelseskode
auth-error-202 = Funksjonen er ikke slått på
auth-error-203 = Systemet er utilgjengelig, prøv igjen senere
auth-error-206 = Kan ikke opprette passord, passordet er allerede angitt
auth-error-214 = Telefonnummeret for gjenoppretting finnes allerede
auth-error-215 = Telefonnummeret for gjenoppretting finnes ikke
auth-error-216 = Grensen for tekstmeldinger er nådd
auth-error-218 = Kan ikke fjerne gjenopprettingstelefonen, mangler reserve-autentiseringskoder.
auth-error-219 = Dette telefonnummeret er registrert med for mange kontoer. Prøv et annet nummer.
auth-error-224 = Fant ikke passnøkkel
auth-error-225 = Passnøkkelen er allerede registrert
auth-error-226-2 = Grensen for antall passnøkler er nådd. Slett en for å opprette en ny.
auth-error-227 = Passnøkkelautentisering mislyktes
auth-error-228 = Registrering av passnøkkel mislyktes
auth-error-233 = For å opprette en passnøkkel må du konfigurere skjermlås, PIN-kode, fingeravtrykk eller ansiktsgjenkjenning på enheten eller sikkerhetsnøkkelen. Prøv deretter på nytt.
auth-error-238 = Passnøkkelutfordring mislyktes
auth-error-239 = Beklager, vi kunne ikke slette kontoen din. Prøv på nytt, eller kontakt brukerstøtte hvis problemet vedvarer.
auth-error-240 = Denne kontoen er deaktivert
auth-error-999 = Uventet feil
auth-error-1001 = Innloggingsforsøk avbrutt
auth-error-1002 = Økt utløpt. Logg inn for å fortsette.
auth-error-1003 = Lokal lagring eller infokapsler er fortsatt slått av
auth-error-1008 = Ditt nye passord må være forskjellig
auth-error-1010 = Gyldig passord kreves
auth-error-1011 = Gyldig e-postadresse er nødvendig
auth-error-1018 = Bekreftelsesmeldingen kom i retur. Feilstavet e-postadresse?
auth-error-1020 = Feilstavet e-postadresse? firefox.com er ikke en gyldig e-posttjeneste
auth-error-1031 = Du må oppgi alder for å registrere deg
auth-error-1032 = Du må skrive inn en gyldig alder for å registrere deg
auth-error-1054 = Feil totrinns-autentiseringskode
auth-error-1056 = Ugyldig reserve-autentiseringskode
auth-error-1062 = Ugyldig omdirigering
auth-error-1064 = Feilstavet e-postadresse? { $domain } er ikke en gyldig e-posttjeneste
auth-error-1066 = E-postaliaser kan ikke brukes til å opprette en konto.
auth-error-1067 = Feilskreven e-postadresse?
recovery-phone-number-ending-digits = Nummer som slutter på { $lastFourPhoneNumber }
oauth-error-1000 = Noe gikk galt. Lukk denne fanen og prøv på nytt.


passkey-registration-canceled-v3 = Oppsettet av passnøkkel ble avbrutt. Prøv på nytt.
passkey-registration-error-try-again = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt.
passkey-registration-error-not-allowed-existing-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Denne passnøkkelen er kanskje allerede registrert.
passkey-registration-error-timeout-v2 = Det oppstod et tidsavbrudd under oppsettet av passnøkkelen. Prøv på nytt.
passkey-registration-error-not-supported-v3 = Nettleseren eller enheten din støtter kanskje ikke passnøkler.
passkey-registration-error-not-supported-link = Les mer
passkey-registration-error-could-not-complete-v2 = Kunne ikke fullføre oppsettet av passnøkkelen.
passkey-registration-error-could-not-complete-link = Les mer
passkey-registration-error-invalid-state-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Denne passnøkkelen er allerede registrert.
passkey-registration-error-constraint-v2 = Kunne ikke fullføre oppsettet av passnøkkelen. Prøv på nytt med en annen autentiseringsløsning.
passkey-authentication-trouble-heading = Kunne ikke logge inn med en passnøkkel
passkey-authentication-trouble-description = Prøv på nytt eller bruk en annen påloggingsmetode.
passkey-authentication-trouble-link = Slik bruker du passnøkler
passkey-authentication-error-timeout-v2 = Tidsavbrudd ved pålogging med passnøkkel. Prøv på nytt.
passkey-authentication-error-not-supported-v3 = Nettleseren eller enheten din støtter kanskje ikke passnøkler.
passkey-authentication-error-not-found-v2 = Passnøkkelen ble ikke gjenkjent. Prøv å logge inn med en annen metode.


connect-another-device-signed-in-header = Du er logget inn på { -brand-firefox }
connect-another-device-email-confirmed-banner = E-post bekreftet
connect-another-device-signin-confirmed-banner = Innlogging bekreftet
connect-another-device-signin-to-complete-message = Logg inn på denne { -brand-firefox } for å fullføre oppsettet
connect-another-device-signin-link = Logg inn
connect-another-device-still-adding-devices-message = Vil du fortsatt legge til enheter? Logg inn på { -brand-firefox } på en annen enhet for å fullføre oppsettet
connect-another-device-signin-another-device-to-complete-message = Logg inn på { -brand-firefox } på en annen enhet for å fullføre oppsettet.
connect-another-device-get-data-on-another-device-message = Vil du ha fanene, bokmerkene og passordene dine på en annen enhet?
connect-another-device-cad-link = Koble til en annen enhet
connect-another-device-not-now-link = Ikke nå
connect-another-device-android-complete-setup-message = Logg inn på { -brand-firefox } for Android for å fullføre oppsettet.
connect-another-device-ios-complete-setup-message = Logg inn på { -brand-firefox } for iOS for å fullføre oppsettet.
connect-another-device-page-title = Koble til en annen enhet


cookies-disabled-header = Lokal lagring og infokapsler er påkrevd
cookies-disabled-enable-prompt-2 = Slå på infokapsler og lokal lagring i nettleseren din for å få tilgang til din { -product-mozilla-account }. Dette vil aktivere funksjonalitet som for eksempel å huske deg mellom økter.
cookies-disabled-button-try-again = Prøv igjen
cookies-disabled-learn-more = Les mer
cookies-disabled-page-title = Infokapsler og lokal lagring kreves


index-page-title = Logg inn eller opprett en konto
index-header = Skriv inn e-postadressen din
index-sync-header = Fortsett til din { -product-mozilla-account }
index-sync-subheader = Synkroniser passordene, fanene og bokmerkene dine overalt hvor du bruker { -brand-firefox }.
index-relay-header = Opprett et e-postalias
index-relay-subheader = Oppgi e-postadressen du vil videresende e-poster til fra den maskerte e-postadressen din.
index-subheader-with-servicename = Fortsett til { $serviceName }
index-subheader-default = Fortsett til kontoinnstillingene
index-cta = Registrer deg eller logg inn
index-account-info = En { -product-mozilla-account } gir også tilgang til flere personvernbeskyttende produkter fra { -brand-mozilla }.
index-email-input =
    .label = Skriv inn e-postadressen din
index-account-delete-success = Kontoen er nå slettet
index-delete-sync-data-success = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }.
index-delete-sync-data-success-still-signed-in = Dine synkroniserte data er slettet fra serverne til { -brand-mozilla }. Dataene vil bli synkronisert tilbake der du fortsatt er logget på.
index-email-bounced = Bekreftelsesmeldingen kom i retur. Feilstavet e-postadresse?


inline-passwordless-sync-setup-page-title = Hopp over passordet neste gang?
inline-passwordless-sync-setup-success-banner-v2 = Du er logget på, og synkronisering er på
inline-passwordless-sync-setup-heading = Hoppe over passordet neste gang?
inline-passwordless-sync-setup-description = Bruk denne passnøkkelen for å logge på raskere.
inline-passwordless-sync-setup-enable-button = Slå på passnøkkel
inline-passwordless-sync-setup-enabling = Slår på…
inline-passwordless-sync-setup-not-now-button = Ikke nå
inline-passwordless-sync-setup-success-alert-v2 = Denne passnøkkelen er aktivert for pålogging og synkronisering.
inline-passwordless-sync-setup-error-cancelled = Bekreftelsen med passnøkkelen ble ikke fullført
inline-passwordless-sync-setup-error-cancelled-description = Bekreft med passnøkkelen din for å slippe å skrive inn passordet neste gang.
inline-passwordless-sync-setup-error-generic-v2 = Vi kunne ikke aktivere denne passnøkkelen for pålogging og synkronisering. Du må bruke passordet ditt neste gang.


inline-recovery-key-setup-create-error = Beklager! Vi kunne ikke opprette kontogjenopprettingsnøkkelen din. Prøv på nytt senere.
inline-recovery-key-setup-recovery-created = Kontogjenopprettingsnøkkel opprettet
inline-recovery-key-setup-download-header = Sikre kontoen din
inline-recovery-key-setup-download-subheader = Last ned og oppbevar den nå
inline-recovery-key-setup-download-info = Oppbevar denne nøkkelen et sted du husker — du vil ikke kunne komme tilbake til denne siden senere.
inline-recovery-key-setup-hint-header = Sikkerhetsanbefaling
inline-recovery-key-setup-create-page-title = Opprett en kontogjenopprettingsnøkkel
inline-recovery-key-setup-download-page-title = Last ned kontogjenopprettingsnøkkelen
inline-recovery-key-setup-hint-page-title = Legg til et hint for gjenopprettingsnøkkelen
inline-recovery-setup-choice-page-title = Velg en gjenopprettingsmetode
inline-recovery-setup-download-codes-page-title = Lagre reservekodene dine
inline-recovery-setup-confirm-code-page-title = Bekreft en reservekode
inline-recovery-setup-phone-number-page-title = Legg til en gjenopprettingstelefon
inline-recovery-setup-phone-code-page-title = Bekreft gjenopprettingstelefonen din
inline-recovery-setup-complete-page-title = Totrinns-autentisering på


inline-totp-setup-cancel-setup-button = Avbryt oppsett
inline-totp-setup-continue-button = Fortsett
inline-totp-setup-add-security-link = Legg til et ekstra sikkerhetslag til kontoen din ved å kreve sikkerhetskoder fra en av <authenticationAppsLink>disse godkjenningsappene</authenticationAppsLink>.
inline-totp-setup-enable-two-step-authentication-default-header-2 = Aktiver totrinns-autentisering <span>for å fortsette til kontoinnstillingene</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Aktiver totrinns-autentisering <span>for å fortsette til { $serviceName }</span>
inline-totp-setup-ready-button = Klar
inline-totp-setup-show-qr-custom-service-header-2 = Skann autentiseringskoden <span>for å fortsette til { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = Skriv inn koden manuelt <span>for å fortsette til { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = Skann autentiseringskoden <span>for å fortsette til kontoinnstillingene</span>
inline-totp-setup-no-qr-default-service-header-2 = Skriv inn koden manuelt <span>for å fortsette til kontoinnstillingene</span>
inline-totp-setup-enter-key-or-use-qr-instructions = Skriv inn denne hemmelige nøkkelen i autentiseringsappen din. <toggleToQRButton>Skanne QR-koden i stedet?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = Skann QR-koden i autentiseringsappen din, og skriv deretter inn autentiseringskoden den oppgir. <toggleToManualModeButton>Kan ikke skanne koden?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = Når det er ferdig, vil det begynne å generere autentiseringskoder som du må taste inn.
inline-totp-setup-security-code-placeholder = Autentiseringskode
inline-totp-setup-code-required-error = Autentiseringskode kreves
tfa-qr-code-alt = Bruk koden { $code } for å sette opp totrinns-autentisering i støttede apper.
inline-totp-setup-page-title = Totrinns-autentisering
inline-totp-setup-intro-page-title = Konfigurer totrinns-autentisering
inline-totp-setup-enrol-page-title = Koble til autentiseringsappen din


page-not-found-heading = Fant ikke siden
page-not-found-description = Den forespurte siden ble ikke funnet. Vi har blitt varslet, og vil fikse de lenker som ikke virker.
page-not-found-home-button = Hjem
page-not-found-page-title = Fant ikke siden


pair-auth-allow-heading-text = Logget du akkurat inn på { -brand-firefox }?
pair-auth-allow-confirm-button = Ja, godkjenn enheten
pair-auth-allow-refuse-device-link = Hvis det ikke var deg, <a>endre passordet ditt</a>
pair-auth-allow-page-title = Godkjenn { -brand-firefox }-pålogging


pair-auth-complete-heading = Enhet tilkoblet
pair-auth-complete-now-syncing-device-text = Du synkroniserer nå med: { $deviceFamily } på { $deviceOS }
pair-auth-complete-sync-benefits-text = Nå kan du få tilgang til åpne faner, passord og bokmerker på alle enhetene dine.
pair-auth-complete-see-tabs-button = Se faner fra synkroniserte enheter
pair-auth-complete-manage-devices-link = Behandle enheter


pair-auth-complete-send-tab-heading = Du er klar til å sende noen faner
pair-auth-complete-send-tab-device-connected = { $deviceFamily } for { $deviceOS } er tilkoblet.
pair-auth-complete-send-tab-benefits = Du kan umiddelbart sende åpne faner, passord og bokmerker mellom enheter.
pair-auth-complete-page-title = Enhet tilkoblet
pair-auth-complete-send-tab-page-title = Klar til å sende faner


auth-totp-heading-w-default-service = Skriv inn autentiseringskoden <span>for å fortsette til kontoinnstillingene</span>
auth-totp-heading-w-custom-service = Skriv inn autentiseringskoden <span>for å fortsette til { $serviceName }</span>
auth-totp-instruction = Åpne autentiseringsappen din og skriv inn autentiseringskoden den oppgir.
auth-totp-input-label = Skriv inn 6-sifret kode
auth-totp-confirm-button = Bekreft
auth-totp-code-required-error = Autentiseringskode kreves
auth-totp-page-title = Koble til med totrinns-autentisering


pair-wait-for-supp-heading-text = Godkjenning kreves nå <span>fra den andre enheten din</span>
pair-wait-for-supp-page-title = Godkjenn på den andre enheten din


pair-failure-header-v2 = Enhetsparing mislyktes
pair-failure-message-v2 = Konfigurasjonen kunne ikke fullføres. Logg inn med e-postadressen din.
pair-failure-try-again-link = Prøv igjen
pair-failure-page-title = Enhetsparing mislyktes


pair-sync-header = Synkroniser { -brand-firefox } på telefonen eller nettbrettet ditt
pair-cad-header-v2 = Koble til en annen enhet
pair-already-have-firefox-paragraph = Har du allerede { -brand-firefox } på en telefon eller et nettbrett?
pair-sync-your-device-button = Synkroniser enheten din
pair-or-download-subheader = Eller last ned
pair-scan-to-download-message = Skann for å laste ned { -brand-firefox } for mobil, eller send deg selv en <linkExternal>nedlastingslenke</linkExternal>.
pair-not-now-button = Ikke nå
pair-take-your-data-message = Ta med deg faner, bokmerker og passord hvor enn du bruker { -brand-firefox }.
pair-get-started-button = Kom i gang
pair-qr-code-aria-label = QR-kode


pair-choice-subheader = Synkroniser { -brand-firefox }-opplevelsen din
pair-choice-description = Se lagrede passord, faner, nettleserhistorikk og mer — på tvers av alle enhetene dine.
pair-choice-header-send-tab = Last ned eller åpne { -brand-firefox } på enheten du vil sende faner til
pair-choice-legend = Velg et alternativ for å fortsette:
pair-choice-has-mobile-title = Jeg har allerede { -brand-firefox } for mobil
pair-choice-has-mobile-description = Start synkroniseringen din nå hvis du allerede har { -brand-firefox } på mobilenheten din.
pair-choice-needs-mobile-title = Jeg har ikke { -brand-firefox } for mobil
pair-choice-needs-mobile-description = Last ned { -brand-firefox } på mobilenheten din, og start deretter synkroniseringen.
pair-choice-continue-button = Fortsett
pair-signed-in-successfully = Du er logget inn!
pair-account-created-now-syncing = Konto opprettet. Du synkroniserer nå.
pair-password-created-now-syncing = Passord opprettet. Du synkroniserer nå.


pair-download-subheader = Last ned { -brand-firefox } for mobil
pair-download-description = For å synkronisere { -brand-firefox } på telefonen eller nettbrettet ditt, må du først laste ned { -brand-firefox } for mobil. Slik gjør du det:
pair-download-step-scan-qr = <b>Trinn { $stepNumber }</b>: Last ned { -brand-firefox } ved å skanne denne QR-koden med kameraet på mobilenheten din:
pair-download-step-continue-sync = <b>Trinn { $stepNumber }</b>: Velg «Fortsett til synkroniseringe» for å synkronisere { -brand-firefox }-opplevelsen på mobilenheten din.
pair-continue-to-sync-button = Fortsett til synkronisering
pair-choice-page-title = Koble til en annen enhet
pair-choice-send-tab-page-title = Send faner til en annen enhet
pair-download-page-title = Last ned { -brand-firefox } for mobil


pair-success-header-2 = Enhet tilkoblet
pair-success-message-2 = Paring vellykket.
pair-success-tab-close-message = Denne fanen vil bli lukket automatisk av { -brand-firefox }.
pair-success-page-title = Enhet tilkoblet


pair-supp-allow-heading-text = Bekreft paring <span>for { $email }</span>
pair-supp-allow-confirm-button = Bekreft paring
pair-supp-allow-cancel-link = Avbryt
pair-supp-allow-page-title = Bekreft paring


pair-wait-for-auth-heading-text = Godkjenning kreves nå <span>fra den andre enheten din</span>
pair-wait-for-auth-page-title = Godkjenn på den andre enheten din


pair-unsupported-header = Paring via en app
pair-unsupported-message = Brukte du systemkameraet? Du må koble til fra en { -brand-firefox }-app.
pair-unsupported-oops-header = Ups! Det ser ut som om du ikke bruker { -brand-firefox }.
pair-unsupported-switch-to-firefox = Bytt til { -brand-firefox } og åpne denne siden for å koble til en annen enhet.
pair-unsupported-oops-mobile = Ups! Det ser ut som om du ikke bruker { -brand-firefox }.
pair-unsupported-connecting-mobile-header-v2 = Koble din mobilenhet til din { -product-mozilla-account }
pair-unsupported-connecting-mobile-instructions-v2 = Åpne { -brand-firefox } på datamaskinen din, gå til <b>firefox.com/pair</b>, og følg instruksjonene på skjermen for å koble til mobilenheten din.
pair-unsupported-learn-more-link-v2 = Les mer
pair-unsupported-desktop-firefox-fallback-header-v2 = Ups! Noe gikk galt.
pair-unsupported-desktop-firefox-fallback-message-v2 = Lukk denne fanen og prøv igjen.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } kreves
pair-unsupported-system-camera-page-title = Paring via en app
pair-unsupported-mobile-page-title = Koble til din mobile enhet
pair-unsupported-desktop-firefox-fallback-page-title = Noe gikk galt


pair2-authority-approve-sign-in-heading = Godkjenn pålogging?
pair2-authority-approve-sign-in-confirm-button = Ja, godkjenn pålogging
pair2-authority-approve-sign-in-change-password = Ikke deg? <changePassword>Endre passordet ditt</changePassword>
pair2-authority-approve-sign-in-page-title = Godkjenn pålogging


pair2-authority-continue-on-mobile-heading = Fortsett på mobilenheten din
pair2-authority-continue-on-mobile-description = Følg stegene på telefonen eller nettbrettet ditt.
pair2-authority-continue-on-mobile-cancel-button = Avbryt
pair2-authority-continue-on-mobile-page-title = Fortsett på mobilenheten din


pair2-authority-download-firefox-heading = Åpne { -brand-firefox } for å synkronisere
pair2-authority-download-firefox-instruction-v2 = For å konfigurere synkronisering på tvers av enheter, åpne { -brand-firefox } på denne enheten og gå til <b>firefox.com/pair</b>.
pair2-authority-download-firefox-cta = Last ned { -brand-firefox }
pair2-authority-download-firefox-page-title = Åpne { -brand-firefox } for å synkronisere


pair2-authority-scan-qr-heading = Skann for å koble til mobilenheten din
pair2-authority-scan-qr-instruction = Skann QR-koden med telefonen eller nettbrettet ditt for å synkronisere bokmerker, faner og mer fra { -brand-firefox }.
pair2-authority-scan-qr-code-aria-label = QR-kode for å koble til mobilenheten din
pair2-authority-scan-qr-other-ways-link = Andre måter å logge inn på
pair2-authority-scan-qr-skip-button = Hopp over foreløpig
pair2-authority-scan-qr-page-title = Skann for å koble til mobilenheten din


pair2-authority-sync-success-heading-v2 = Enheten din er tilkoblet
pair2-authority-sync-success-description-v2 = Synkronisering pågår. Det kan ta litt tid før dine synkroniserte data vises. Du kan gjerne fortsette å surfe.
pair2-authority-sync-success-sync-settings-button-v2 = Behandle synkroniseringsinnstillinger
pair2-authority-sync-success-page-title = Enhet tilkoblet


pair2-authority-timeout-and-cancel-timeout-heading = Vil du fortsatt koble til en enhet?
pair2-authority-timeout-and-cancel-timeout-description = Det ser ut til at det oppstod et tidsavbrudd. Prøv på nytt hvis du fortsatt vil koble til mobilenheten din og synkronisere { -brand-firefox }-dataene dine.
pair2-authority-timeout-and-cancel-cancelled-heading = Avbrutt
pair2-authority-timeout-and-cancel-canceled-description = Hvis du ombestemmer deg eller vil koble til en annen enhet, kan du prøve på nytt.
pair2-authority-timeout-and-cancel-try-again-button = Prøv på nytt
pair2-authority-timeout-and-cancel-sync-settings-button = Synkroniseringsinnstillinger
pair2-authority-timeout-and-cancel-timeout-page-title = Tilkoblingen fikk tidsavbrudd
pair2-authority-timeout-and-cancel-cancelled-page-title = Paring avbrutt


pair2-supplicant-approve-sign-in-heading = Et siste trinn for å synkronisere
pair2-supplicant-approve-sign-in-instruction = Godkjenn innloggingen på datamaskinen din.
pair2-supplicant-approve-sign-in-cancel-button = Avbryt
pair2-supplicant-approve-sign-in-page-title = Et siste trinn for å synkronisere


pair2-supplicant-connect-this-device-heading = Koble denne enheten til kontoen din?
pair2-supplicant-connect-this-device-connect-button = Koble til
pair2-supplicant-connect-this-device-cancel-button = Avbryt
pair2-supplicant-connect-this-device-page-title = Koble til denne enheten


pair2-supplicant-download-firefox-heading-v2 = Åpne { -brand-firefox } på denne enheten
pair2-supplicant-download-firefox-description-v2 = Last ned { -brand-firefox } for å synkronisere bokmerker, historikk og mer på tvers av enheter.
pair2-supplicant-download-firefox-continue-button = Fortsett i { -brand-firefox }
pair2-supplicant-download-firefox-opening-button = Åpner { -brand-firefox }…
pair2-supplicant-download-firefox-download-button = Last ned { -brand-firefox }
pair2-supplicant-download-firefox-have-firefox-button = Jeg har allerede { -brand-firefox }
pair2-supplicant-download-firefox-learn-more-link = Les mer
pair2-supplicant-download-firefox-page-title = Åpne { -brand-firefox } på denne enheten


pair2-supplicant-connect-hint-page-title = Fullfør sammenkoblingen i appen


pair2-supplicant-ready-to-scan-heading = For å koble til en enhet
pair2-supplicant-ready-to-scan-instruction = Åpne { -brand-firefox } på datamaskinen din, gå til <b>firefox.com/pair</b> og følg instruksjonene på skjermen for å koble til denne mobile enheten.
pair2-supplicant-ready-to-scan-learn-more-link = Les mer
pair2-supplicant-ready-to-scan-page-title = Klar til å skanne


pair2-supplicant-sync-success-heading = Enheten din er tilkoblet
pair2-supplicant-sync-success-description-v2 = Synkronisering pågår. Det kan ta litt tid før dine synkroniserte data vises. Du kan gjerne fortsette å surfe.
pair2-supplicant-sync-success-page-title = Enhet tilkoblet


pair2-supplicant-timeout-and-cancel-timeout-heading = Det ser ut til at det oppstod et tidsavbrudd
pair2-supplicant-timeout-and-cancel-timeout-description = For å koble til mobilenheten din og synkronisere { -brand-firefox }-dataene dine, gå til <b>firefox.com/pair</b> på datamaskinen din.
pair2-supplicant-timeout-and-cancel-cancelled-heading = Avbrutt
pair2-supplicant-timeout-and-cancel-canceled-description = For å koble til en enhet når som helst, gå til <b>firefox.com/pair</b> på datamaskinen din.
pair2-supplicant-timeout-and-cancel-signed-in-heading = Denne enheten er allerede logget inn
pair2-supplicant-timeout-and-cancel-signed-in-description = For å koble til kontoen din på datamaskinen må du logge ut av { -brand-firefox } på denne enheten og deretter gå til <b>firefox.com/pair</b> på datamaskinen for å fullføre påloggingen.
pair2-supplicant-timeout-and-cancel-timeout-page-title = Tilkoblingen fikk tidsavbrudd
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Paring avbrutt
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Enheten er allerede logget på


permissions-heading = { $serviceName } ønsker tilgang til:
permissions-label-email = E-postadresse
permissions-label-display-name = Visningsnavn
permissions-label-avatar = Kontobilde
permissions-continue-button = Fortsett
permissions-cancel-button = Avbryt
permissions-page-title = Gjennomgå tillatelser


force-password-change-heading = Endre passordet ditt
force-password-change-info = Vi oppdaget mistenkelig oppførsel på { -product-mozilla-account } din. Opprett et nytt passord for å beskytte kontoen din. Du bruker dette passordet for å logge deg på alle { -product-mozilla-account }tjenestene dine.
force-password-change-data-info = Synkronisert historikk, bokmerker, innlogginger og andre personlige data vil ikke gå tapt.
force-password-change-page-title = Endre passordet ditt


service-welcome-signup-success-banner = { -product-mozilla-account } bekreftet
service-welcome-signin-success-banner = Du er logget inn!
service-welcome-vpn-heading = Neste: Slå på VPN
service-welcome-vpn-description = Ett steg til for å forbedre nettleserens personvern. Gå til det åpne panelet og slå det på.
service-welcome-vpn-page-title = Slå på VPN


set-password-heading-v2 = Opprett passord for å synkronisere
set-password-info-v2 = Dette krypterer dataene dine. Det må være forskjellig fra passordet til { -brand-google }- eller { -brand-apple }-kontoen din.


set-password-passwordless-info = Dette passordet krypterer de synkroniserte dataene dine og holder dem sikre.
set-password-page-title = Opprett et passord for å synkronisere


third-party-auth-callback-message = Vent litt, du blir omdirigert til det autoriserte programmet.


account-recovery-confirm-key-heading = Skriv inn kontogjenopprettingsnøkkelen din
account-recovery-confirm-key-instruction = Denne nøkkelen gjenoppretter krypterte nettleserdata, for eksempel passord og bokmerker, fra { -brand-firefox }-servere.
account-recovery-confirm-key-input-label =
    .label = Skriv inn kontogjenopprettingsnøkkelen din på 32 tegn
account-recovery-confirm-key-hint = Oppbevaringshintet ditt er:
account-recovery-confirm-key-button-2 = Fortsett
account-recovery-lost-recovery-key-link-2 = Finner du ikke kontogjenopprettingsnøkkelen din?
account-recovery-confirm-key-page-title = Nullstill passord med gjenopprettingsnøkkel


complete-reset-pw-header-v2 = Opprett et nytt passord
complete-reset-password-success-alert = Passord angitt
complete-reset-password-error-alert = Beklager, det oppstod et problem med å angi passordet ditt
complete-reset-pw-recovery-key-link = Bruk kontogjenopprettingsnøkkel
reset-password-complete-banner-heading = Passordet ditt har blitt tilbakestilt.
reset-password-complete-banner-message = Ikke glem å generere en ny kontogjenopprettingsnøkkel fra innstillingene dine for { -product-mozilla-account } for å forhindre fremtidige innloggingsproblemer.
complete-reset-password-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
complete-reset-password-page-title = Opprett et nytt passord
confirm-backup-code-reset-password-input-label = Skriv inn kode på 10 tegn
confirm-backup-code-reset-password-confirm-button = Bekreft
confirm-backup-code-reset-password-subheader = Skriv inn reserve-autentiseringskode
confirm-backup-code-reset-password-instruction = Skriv inn en av engangskodene du lagret da du konfigurerte totrinns-autentisering.
confirm-backup-code-reset-password-locked-out-link = Er du utestengt?
confirm-backup-code-reset-password-page-title = Nullstill passordet med en reservekode


confirm-reset-password-with-code-heading = Sjekk e-posten din
confirm-reset-password-with-code-instruction = Vi sendte en bekreftelseskode til <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = Skriv inn 8-sifret kode innen 10 minutter
confirm-reset-password-otp-submit-button = Fortsett
confirm-reset-password-otp-resend-code-button = Send koden på nytt
confirm-reset-password-otp-different-account-link = Bruk en annen konto
confirm-reset-password-with-code-page-title = Sjekk e-posten din for å tilbakestille passordet ditt


confirm-totp-reset-password-header = Tilbakestill passordet ditt
confirm-totp-reset-password-subheader-v2 = Skriv inn totrinns-autentiseringskode
confirm-totp-reset-password-instruction-v2 = Sjekk <strong>autentiseringsappen</strong> din for å tilbakestille passordet ditt.
confirm-totp-reset-password-trouble-code = Har du problemer med å oppgi kode?
confirm-totp-reset-password-confirm-button = Bekreft
confirm-totp-reset-password-input-label-v2 = Skriv inn 6-sifret kode
confirm-totp-reset-password-use-different-account = Bruk en annen konto
confirm-totp-reset-password-page-title = Tilbakestill passord med totrinns-autentisering


password-reset-flow-heading = Tilbakestill passordet ditt
password-reset-forgot-heading = Glemt passord ditt?
password-reset-alternatives-body = <signInLink>Prøv å logge inn med { -brand-google }, { -brand-apple } eller en passnøkkel i stedet.</signInLink> Eller skriv inn e-postadressen din, så sender vi deg en kode for å tilbakestille passordet.
password-reset-email-input =
    .label = Skriv inn e-postadressen din
password-reset-submit-button-2 = Fortsett
password-reset-data-recovery-warning = Tilbakestilling av passordet ditt kan påvirke om du kan gjenopprette synkroniserte nettleserdata. <learnMoreLink>Les mer</learnMoreLink>
password-reset-flow-page-title = Tilbakestill passord


reset-password-complete-header = Passordet ditt er tilbakestilt
reset-password-confirmed-cta = Fortsett til { $serviceName }
reset-password-confirmed-page-title = Tilbakestilling av passord fullført


password-reset-recovery-method-header = Tilbakestill passord
password-reset-recovery-method-subheader = Velg en gjenopprettingsmetode
password-reset-recovery-method-details = La oss forsikre oss om at det er du som bruker gjenopprettingsmetodene dine.
password-reset-recovery-method-phone = Gjenopprettingstelefon
password-reset-recovery-method-code = Reserve-autentiseringskoder
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode igjen
       *[other] { $numBackupCodes } koder igjen
    }
password-reset-recovery-method-send-code-error-heading = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
password-reset-recovery-method-send-code-error-description = Prøv igjen senere, eller bruk reserve-autentiseringskodene dine.
password-reset-recovery-method-page-title = Tilbakestill passord med en gjenopprettingsmetode


reset-password-recovery-phone-flow-heading = Tilbakestill passord
reset-password-recovery-phone-heading = Oppgi gjenopprettingskode
reset-password-recovery-phone-instruction-v3 = En 6-sifret kode ble sendt til telefonnummeret som slutter på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden utløper etter 5 minutter. Ikke del denne koden med noen.
reset-password-recovery-phone-input-label = Skriv inn 6-sifret kode
reset-password-recovery-phone-code-submit-button = Bekreft
reset-password-recovery-phone-resend-code-button = Send koden på nytt
reset-password-recovery-phone-resend-success = Kode sendt
reset-password-recovery-phone-locked-out-link = Er du utestengt?
reset-password-recovery-phone-send-code-error-heading = Det oppstod et problem med å sende en kode
reset-password-recovery-phone-code-verification-error-heading = Det oppstod et problem med å bekrefte koden din.
reset-password-recovery-phone-general-error-description = Prøv igjen senere.
reset-password-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utløpt.
reset-password-recovery-phone-invalid-code-error-link = Bruk reserve-autentiseringskoder i stedet?
reset-password-recovery-phone-page-title = Tilbakestill passord med gjenopprettingstelefon
reset-password-with-recovery-key-verified-page-title = Passordet er tilbakestilt
reset-password-complete-new-password-saved = Nytt passord lagret!
reset-password-complete-recovery-key-created = Ny kontogjenopprettingsnøkkel er opprettet. Last ned og oppbevar den nå.
reset-password-complete-recovery-key-download-info =
    Denne nøkkelen er viktig for
    datagjenoppretting hvis du glemmer passordet ditt. <b>Last ned og lagre den sikkert
    nå, da du ikke vil kunne få tilgang til denne siden igjen senere.</b>
reset-password-with-recovery-key-verified-hint-page-title = Legg til et hint for gjenopprettingsnøkkelen


server-error-heading = Feil 500
server-error-description = Oi da, noe gikk galt. Vi har fått beskjed om problemet og skal jobbe med å løse det.
server-error-home-button = Hjem
server-error-page-title = Serverfeil


error-label = Feil:
validating-signin = Validerer innlogging …
complete-signin-error-header = Bekreftelsesfeil
signin-link-expired-header = Bekreftelseslenken er utløpt
signin-link-expired-message-2 = Lenken du klikket på er utløpt eller har allerede blitt brukt.
complete-signin-error-page-title = Feil ved bekreftelse av innlogging
complete-signin-validating-page-title = Bekrefter innlogging


signin-password-page-title = Skriv inn passordet ditt
signin-cached-page-title = Logg inn
signin-alternative-auth-page-title = Velg en innloggingsmetode
signin-password-needed-header-2 = Skriv inn passordet ditt <span>for { -product-mozilla-account } din</span>
signin-button-start-syncing = Start synkronisering
signin-subheader-without-logo-with-servicename = Fortsett til { $serviceName }
signin-subheader-without-logo-default = Fortsett til kontoinnstillingene
signin-button = Logg inn
signin-header = Logg inn
signin-use-a-different-account-link = Bruk en annen konto
signin-forgot-password-link = Glemt passord?
signin-password-button-label = Passord
signin-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
signin-code-expired-error = Koden er utløpt. Logg inn på nytt.
signin-recovery-error = Noe gikk galt. Logg inn på nytt.
signin-account-locked-banner-heading = Tilbakestill passord
signin-account-locked-banner-description = Vi låste kontoen din for å beskytte den mot mistenkelig aktivitet.
signin-account-locked-banner-link = Tilbakestill passordet ditt for å logge inn


report-signin-link-damaged-body = Lenken du klikket på mangler noen tegn, og kan ha blitt forandret av e-postklienten. Sjekk at du kopierte riktig, og prøv igjen.
report-signin-header = Rapporter uautorisert innlogging?
report-signin-body = Du har fått e-post om forsøk på å få tilgang til kontoen din. Vil du rapportere denne aktiviteten som mistenkelig?
report-signin-submit-button = Rapporter aktivitet
report-signin-support-link = Hvorfor skjer dette?
report-signin-error = Beklager, det oppstod et problem under innsending av rapporten.
report-signin-page-title = Rapporter uautorisert innlogging
signin-bounced-header = Beklager. Vi har låst kontoen din.
signin-bounced-message = Bekreftelsesmeldingen vi sendte til { $email } ble returnert, og vi har låst kontoen din for å beskytte dataene dine i { -brand-firefox }.
signin-bounced-help = Om dette er en gyldig e-postadresse, <linkExternal>la oss få vite det</linkExternal> slik at vi kan hjelpe deg med å låse opp kontoen din.
signin-bounced-create-new-account = Har du ikke lenger denne e-postadressen? Lag en ny konto
back = Tilbake
signin-bounced-page-title = Konto låst


signin-passkey-fallback-header = Fullfør innloggingen
signin-passkey-fallback-heading = Skriv inn passordet ditt for å synkronisere
signin-passkey-fallback-body = For å holde dataene dine trygge, må du oppgi passordet ditt når du bruker denne passnøkkelen.
signin-passkey-fallback-password-label = Passord
signin-passkey-fallback-continue = Fortsett
signin-passkey-fallback-forgot-password-link = Glemt passord?
signin-passkey-fallback-no-prf-heading = Passord kreves på denne enheten
signin-passkey-fallback-no-prf-description = Denne nettleseren eller enheten kan ikke bruke passnøkkelen din til å logge på for å synkronisere på egenhånd.
signin-passkey-fallback-unwrap-failed-heading = Passnøkkelen din kunne ikke låse opp synkroniseringen
signin-passkey-fallback-unwrap-failed-description = Noe gikk galt, så du trenger passordet ditt denne gangen.
signin-passkey-fallback-wrap-unusable-link = Les mer
signin-passkey-fallback-page-title = Skriv inn passordet ditt for å synkronisere


signin-passwordless-code-heading = Skriv inn bekreftelseskode
signin-passwordless-code-subheading = Innlogging tar bare ett enkelt trinn når du bruker denne koden.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationMinutes } minutt.
       *[other] Skriv inn koden som ble sendt til <email>{ $email }</email> innen { $expirationMinutes } minutter.
    }
signin-passwordless-code-input-label-v2 = Skriv inn 6-sifret kode
signin-passwordless-code-confirm-button = Bekreft
signin-passwordless-code-required-error = Bekreftelseskode kreves
signin-passwordless-code-expired = Har koden utløpt?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
signin-passwordless-code-resend-link = Send ny kode på e-post.
signin-passwordless-code-resend-error = Noe gikk galt. En ny kode kunne ikke sendes.
signin-passwordless-code-other-account-link = Bruk en annen konto


signup-passwordless-code-subheading = Registrering tar bare ett trinn når du bruker denne koden.


signin-passwordless-totp-required = Totrinns-autentisering er aktivert på kontoen din. Logg inn med passordet ditt.
signin-passwordless-code-page-title = Logg inn med e-postkode
signup-passwordless-code-page-title = Registrer deg med e-postkode


signin-recovery-method-header = Logg inn
signin-recovery-method-subheader = Velg en gjenopprettingsmetode
signin-recovery-method-details = La oss forsikre oss om at det er du som bruker gjenopprettingsmetodene dine.
signin-recovery-method-phone = Gjenopprettingstelefon
signin-recovery-method-code-v2 = Reserve-autentiseringskoder
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } kode igjen
       *[other] { $numBackupCodes } koder igjen
    }
signin-recovery-method-send-code-error-heading = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
signin-recovery-method-send-code-error-description = Prøv igjen senere, eller bruk reserve-autentiseringskodene dine.
signin-recovery-method-page-title = Logg på med en gjenopprettingsmetode


signin-recovery-code-heading = Logg inn
signin-recovery-code-sub-heading = Skriv inn reserve-autentiseringskode
signin-recovery-code-instruction-v3 = Skriv inn en av engangskodene du lagret da du konfigurerte totrinns-autentisering.
signin-recovery-code-input-label-v2 = Skriv inn kode på 10 tegn
signin-recovery-code-confirm-button = Bekreft
signin-recovery-code-phone-link = Bruk gjenopprettingstelefonnummer
signin-recovery-code-support-link = Er du utestengt?
signin-recovery-code-required-error = Reserve-autentiseringskode påkrevd
signin-recovery-code-use-phone-failure = Det oppstod et problem da en kode skulle sendes til gjenopprettingstelefonen din
signin-recovery-code-use-phone-failure-description = Prøv igjen senere.
signin-recovery-code-page-title = Logg inn med en reservekode


signin-recovery-phone-flow-heading = Logg inn
signin-recovery-phone-heading = Oppgi gjenopprettingskode
signin-recovery-phone-instruction-v3 = En 6-sifret kode ble sendt til telefonnummeret som slutter på <span>{ $lastFourPhoneDigits }</span> via tekstmelding. Denne koden utløper etter 5 minutter. Ikke del denne koden med noen.
signin-recovery-phone-input-label = Skriv inn 6-sifret kode
signin-recovery-phone-code-submit-button = Bekreft
signin-recovery-phone-resend-code-button = Send koden på nytt
signin-recovery-phone-resend-success = Kode sendt
signin-recovery-phone-locked-out-link = Er du utestengt?
signin-recovery-phone-send-code-error-heading = Det oppstod et problem med å sende en kode
signin-recovery-phone-code-verification-error-heading = Det oppstod et problem med å bekrefte koden din.
signin-recovery-phone-general-error-description = Prøv igjen senere.
signin-recovery-phone-invalid-code-error-description = Koden er ugyldig eller utløpt.
signin-recovery-phone-invalid-code-error-link = Bruk reserve-autentiseringskoder i stedet?
signin-recovery-phone-success-message = Logget inn. Begrensninger kan gjelde hvis du bruker gjenopprettingstelefonen din igjen.
signin-recovery-phone-page-title = Logg på med gjenopprettingstelefon


signin-reported-header = Takk for din årvåkenhet
signin-reported-message = Teamet vårt er varslet. Rapporter som denne hjelper oss med å avverge inntrengere.
signin-reported-page-title = Innlogging rapportert


signin-token-code-heading-2 = Skriv inn bekreftelseskoden<span> for { -product-mozilla-account }en din</span>
signin-token-code-instruction-v2 = Skriv inn koden som ble sendt til <email>{ $email }</email> innen 5 minutter.
signin-token-code-input-label-v2 = Skriv inn 6-sifret kode
signin-token-code-confirm-button = Bekreft
signin-token-code-code-expired = Har koden utløpt?
signin-token-code-resend-code-link = Send ny kode på e-post.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
signin-token-code-required-error = Bekreftelseskode kreves
signin-token-code-resend-error = Noe gikk galt. En ny kode kunne ikke sendes.
signin-token-code-instruction-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
signin-token-code-page-title = Bekreft innlogging med e-postkode


signin-totp-code-header = Logg inn
signin-totp-code-subheader-v2 = Skriv inn totrinns-autentiseringskode
signin-totp-code-instruction-v4 = Sjekk <strong>autentiseringsappen</strong> din for å bekrefte innloggingen din.
signin-totp-code-input-label-v4 = Skriv inn 6-sifret kode
signin-totp-code-aal-banner-header = Hvorfor blir du bedt om å autentisere deg?
signin-totp-code-aal-banner-content = Du har konfigurert totrinnsautentisering på kontoen din, men har ikke logget på med en kode på denne enheten ennå.
signin-totp-code-aal-sign-out = Logg ut på denne enheten
signin-totp-code-aal-sign-out-error = Beklager, det oppstod et problem med å logge deg av
signin-totp-code-confirm-button = Bekreft
signin-totp-code-other-account-link = Bruk en annen konto
signin-totp-code-recovery-code-link = Har du problemer med å oppgi kode?
signin-totp-code-required-error = Autentiseringskode kreves
signin-totp-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
signin-totp-code-page-title = Logg inn med totrinns-autentisering


signin-unblock-header = Godkjenn denne innloggingen
signin-unblock-body = Sjekk e-posten din for godkjenningskoden som ble sendt til { $email }.
signin-unblock-code-input = Skriv inn godkjenningskode
signin-unblock-submit-button = Fortsett
signin-unblock-code-required-error = Godkjenningskode kreves
signin-unblock-code-incorrect-length = Godkjenningskoden må inneholde 8 tegn
signin-unblock-code-incorrect-format-2 = Godkjenningskoden kan bare inneholde bokstaver og/eller tall
signin-unblock-resend-code-button = Ikke i innboks eller mappen for uønsket e-post (spam)? Send på nytt
signin-unblock-support-link = Hvorfor skjer dette?
signin-unblock-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.
signin-unblock-page-title = Godkjenn denne innloggingen


confirm-signup-code-page-title-2 = Bekreft e-postadressen din
confirm-signup-code-heading-2 = Skriv inn bekreftelseskoden <span>for { -product-mozilla-account }en din</span>
confirm-signup-code-instruction-v2 = Skriv inn koden som ble sendt til <email>{ $email }</email> innen 5 minutter.
confirm-signup-code-input-label = Skriv inn 6-sifret kode
confirm-signup-code-confirm-button = Bekreft
confirm-signup-code-sync-button = Start synkronisering
confirm-signup-code-code-expired = Har koden utløpt?
confirm-signup-code-resend-code-link = Send ny kode på e-post.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Send ny kode på e-post om { $seconds } sekund
       *[other] Send ny kode på e-post om { $seconds } sekunder
    }
confirm-signup-code-success-alert = Konto bekreftet
confirm-signup-code-is-required-error = Bekreftelseskode kreves
confirm-signup-code-desktop-relay = { -brand-firefox } vil prøve å sende deg tilbake til å bruke et e-postalias etter at du har logget inn.


signup-heading-v2 = Opprett et passord
signup-relay-info = Et passord er nødvendig for å administrere e-postalias på en sikker måte og få tilgang til sikkerhetsverktøyene til { -brand-mozilla }.
signup-sync-info = Synkroniser passordene, bokmerkene og mer overalt hvor du bruker { -brand-firefox }.
signup-sync-info-with-payment = Synkroniser passordene, betalingsmåter, bokmerkene og mer overalt hvor du bruker { -brand-firefox }.
signup-change-email-link = Endre e-postadresse
signup-page-title = Opprett kontoen din


signup-confirmed-sync-header = Synkronisering er slått på
signup-confirmed-sync-success-banner = { -product-mozilla-account } bekreftet
signup-confirmed-sync-button = Begynn å surfe
signup-confirmed-sync-description-with-payment-v2 = Passordene dine, betalingsmåtene, adressene, bokmerkene, historikken din og mer kan synkroniseres overalt hvor du bruker { -brand-firefox }.
signup-confirmed-sync-description-v2 = Passordene, adressene, bokmerkene, historikken og mer kan synkroniseres overalt hvor du bruker { -brand-firefox }.
signup-confirmed-sync-add-device-link = Legg til en annen enhet
signup-confirmed-sync-manage-sync-button = Behandle synkronisering
signup-confirmed-sync-set-password-success-banner = Synkroniseringspassord opprettet
signup-confirmed-sync-page-title = Synkronisering er slått på


update-firefox-heading = { -brand-firefox } må oppdateres
update-firefox-description = Din { -product-mozilla-account } bruker funksjoner som ikke støttes i din versjon av { -brand-firefox }. Last ned og installer den nyeste versjonen av { -brand-firefox } for å fortsette.
update-firefox-download-button = Last ned siste
update-firefox-page-title = { -brand-firefox }-oppdatering kreves
