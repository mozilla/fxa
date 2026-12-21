loyalty-discount-terms-heading = Termini e restrizioni
loyalty-discount-terms-support = Contatta l’assistenza
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
loyalty-discount-terms-contact-support-product-aria = Contatta l’assistenza per { $productName }
not-found-page-title-terms = Pagina non trovata
not-found-page-description-terms = La pagina che stai cercando non esiste.
not-found-page-button-terms-manage-subscriptions = Gestisci gli abbonamenti

## Page

checkout-signin-or-create = 1. Accedi o crea un { -product-mozilla-account }
# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = o
continue-signin-with-google-button = Continua con { -brand-google }
continue-signin-with-apple-button = Continua con { -brand-apple }
next-payment-method-header = Scegli il tuo metodo di pagamento
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }
next-payment-method-first-approve = Per prima cosa devi approvare il tuo abbonamento

## Error page

error-page-account-not-found-heading = Account non trovato
error-page-account-not-found-message = L’account associato alla sessione non esiste. Utilizza un altro account o creane uno nuovo per abbonarti.
error-page-account-not-found-continue-button = Continua
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
location-header = Seleziona il tuo Paese e inserisci il tuo codice postale <p>per continuare con il pagamento per { $productName }</p>
location-banner-info = Non è stato possibile rilevare automaticamente la tua posizione
location-required-disclaimer = Utilizziamo queste informazioni solo per calcolare tasse e valuta.
location-banner-currency-change = Cambio valuta non supportato. Per continuare, seleziona un Paese che corrisponda alla valuta di fatturazione corrente.

## Page - Upgrade page

upgrade-page-payment-information = Informazioni di pagamento
# $nextInvoiceDate (number) - The date of the next invoice
upgrade-page-acknowledgment = Il tuo piano verrà cambiato immediatamente e ti verrà addebitato oggi un importo ripartito proporzionalmente per la parte restante del ciclo di fatturazione. A partire da { $nextInvoiceDate } ti verrà addebitato l’intero importo.
upgrade-page-acknowledgment-from-trial = Con l’aggiornamento, la versione di prova gratuita terminerà immediatamente e il nuovo abbonamento verrà addebitato oggi stesso.

## Authentication Error page

auth-error-page-title = Impossibile accedere
checkout-error-boundary-retry-button = Riprova
checkout-error-boundary-basic-error-message = Si è verificato un errore. Riprova o <contactSupportLink>contatta il supporto</contactSupportLink>.
amex-logo-alt-text = Logo { -brand-amex }
diners-logo-alt-text2 = Logo { -brand-diners }
discover-logo-alt-text = Logo { -brand-discover }
jcb-logo-alt-text = Logo { -brand-jcb }
mastercard-logo-alt-text = Logo { -brand-mastercard }
paypal-logo-alt-text = Logo { -brand-paypal }
unionpay-logo-alt-text = Logo { -brand-unionpay }
visa-logo-alt-text = Logo { -brand-visa }
# Alt text for generic payment card logo
unbranded-logo-alt-text = Logo senza marchio
link-logo-alt-text = Logo { -brand-link }
apple-pay-logo-alt-text = Logo { -brand-apple-pay }
google-pay-logo-alt-text = Logo { -brand-google-pay }

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-error-manage-subscription-button = Gestisci il mio abbonamento
next-iap-blocked-contact-support = Hai un abbonamento in-app effettuato da mobile in conflitto con questo prodotto. Contatta il supporto per ricevere assistenza.
next-payment-error-retry-button = Riprova
next-basic-error-message = Si è verificato un problema. Riprova più tardi.
checkout-error-contact-support-button = Contatta l’assistenza
checkout-error-not-eligible = Non puoi abbonarti a questo prodotto. Contatta il supporto per ricevere assistenza.
checkout-error-already-subscribed = Sei già abbonato a questo prodotto.
checkout-error-contact-support = Contatta il supporto per ricevere assistenza.
cart-error-currency-not-determined = Non è stato possibile determinare la valuta per questo acquisto. Riprova.
checkout-processing-general-error = Si è verificato un errore imprevisto durante l’elaborazione del pagamento, riprova.
cart-total-mismatch-error = L’importo della fattura è cambiato. Riprova.
cart-free-trial-mismatch-error = La tua idoneità alla versione di prova gratuita è cambiata. Riprova.

## Error pages - Payment method failure messages

intent-card-error = La transazione non può essere elaborata. Verifica i dati della tua carta di credito e riprova.
intent-expired-card-error = Questa carta di credito risulta scaduta. Prova con un’altra carta.
intent-payment-error-try-again = Uhm… si è verificato un problema durante l’autorizzazione del pagamento. Riprova o contatta l’emittente della carta.
intent-payment-error-get-in-touch = Uhm… si è verificato un problema durante l’autorizzazione del pagamento. Contatta l’emittente della carta.
intent-payment-error-generic = Si è verificato un errore imprevisto durante l’elaborazione del pagamento, riprova.
intent-payment-error-insufficient-funds = Questa carta non dispone di credito sufficiente. Prova con un’altra carta.
general-paypal-error = Si è verificato un errore imprevisto durante l’elaborazione del pagamento, riprova.
paypal-active-subscription-no-billing-agreement-error = Sembra che si sia verificato un problema di fatturazione con il tuo account { -brand-paypal }. Riattiva i pagamenti automatici per il tuo abbonamento.
new-account-prepaid-card-free-trial-not-allowed = Non è possibile utilizzare carte prepagate per ottenere una versione di prova gratuita su un nuovo account. Scegli un altro metodo di pagamento.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-processing-message = Attendi mentre elaboriamo il tuo pagamento…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages

next-payment-confirmation-thanks-heading-account-exists = Grazie! Ora controlla la tua email.
# $email (String) - The user's email.
payment-confirmation-thanks-subheading-account-exists-2 = Riceverai un’email all’indirizzo { $email } con le istruzioni relative all’abbonamento e i dettagli per il pagamento.
next-payment-confirmation-order-heading = Dettagli dell’ordine
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Fattura #{ $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Informazioni di pagamento

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages

next-payment-confirmation-download-button = Prosegui con il download

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages

# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Carta che termina con { $last4 }

## Not found page

not-found-title-subscriptions = Abbonamento non trovato
not-found-description-subscriptions = Impossibile trovare l’abbonamento. Riprova o contatta il supporto.
not-found-button-back-to-subscriptions = Torna agli abbonamenti

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-title = Questa offerta è scaduta
churn-cancel-flow-error-offer-expired-message = Al momento non sono disponibili sconti per questo abbonamento. Se lo desideri, puoi procedere con l’annullamento.
churn-cancel-flow-error-button-continue-to-cancel = Continua per annullare
churn-cancel-flow-error-page-button-back-to-subscriptions = Torna agli abbonamenti

## Loyalty discount - Not found page

not-found-loyalty-discount-title = Pagina non trovata
not-found-loyalty-discount-description = La pagina che stai cercando non esiste.
not-found-loyalty-discount-button-back-to-subscriptions = Torna agli abbonamenti

## Error page

interstitial-offer-error-subscription-not-found-heading = Impossibile trovare un abbonamento attivo
interstitial-offer-error-subscription-not-found-message = Sembra che questo abbonamento non sia più attivo.
interstitial-offer-error-customer-mismatch-heading = Questo abbonamento non è associato al tuo account
interstitial-offer-error-customer-mismatch-message = Assicurati di aver effettuato l’accesso con l’account corretto o contatta l’assistenza se hai bisogno di aiuto.
interstitial-offer-error-general-heading = L’offerta non è disponibile
interstitial-offer-error-general-message = Sembra che questa offerta non sia al momento disponibile.
interstitial-offer-error-button-back-to-subscriptions = Torna agli abbonamenti
interstitial-offer-error-button-cancel-subscription = Continua per annullare
interstitial-offer-error-button-sign-in = Accedi
interstitial-offer-error-button-contact-support = Contatta l’assistenza

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = Nessun metodo di pagamento aggiunto
subscription-management-page-banner-warning-link-no-payment-method = Aggiungi un metodo di pagamento
subscription-management-subscriptions-heading = Abbonamenti
subscription-management-free-trial-heading = Versione di prova gratuita
subscription-management-your-free-trials-aria = Le tue versioni di prova gratuita
# Heading for mobile only quick links menu
subscription-management-jump-to-heading = Vai a
subscription-management-nav-free-trials = Versione di prova gratuita
subscription-management-nav-payment-details = Dettagli del pagamento
subscription-management-nav-active-subscriptions = Abbonamenti attivi
subscription-management-nav-explore-products = Esplora i prodotti { -brand-mozilla }
subscription-management-payment-details-heading = Dettagli del pagamento
subscription-management-email-label = Email
subscription-management-credit-balance-label = Credito residuo
subscription-management-credit-balance-message = Il credito verrà automaticamente applicato alle fatture future
subscription-management-payment-method-label = Metodo di pagamento
subscription-management-button-add-payment-method-aria = Aggiungi metodo di pagamento
subscription-management-button-add-payment-method = Aggiungi
subscription-management-page-warning-message-no-payment-method = Aggiungi un metodo di pagamento per evitare interruzioni dei tuoi abbonamenti.
subscription-management-button-manage-payment-method-aria = Gestisci il metodo di pagamento
subscription-management-button-manage-payment-method = Gestisci
# $last4 (String) - Last four numbers of credit card
subscription-management-card-ending-in = Carta che termina con { $last4 }
# $expirationDate (Date) - Payment card's expiration date
subscription-management-card-expires-date = Scade il { $expirationDate }
subscription-management-active-subscriptions-heading = Abbonamenti attivi
subscription-management-you-have-no-active-subscriptions = Non ci sono abbonamenti attivi
subscription-management-new-subs-will-appear-here = I nuovi abbonamenti verranno visualizzati qui.
subscription-management-your-active-subscriptions-aria = I tuoi abbonamenti attivi
subscription-management-button-support = Ottieni assistenza
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-support-aria = Ottieni assistenza per { $productName }
subscription-management-your-apple-iap-subscriptions-aria = I tuoi abbonamenti in-app via { -brand-apple }
subscription-management-apple-in-app-purchase-2 = Acquisto in-app con { -brand-apple }
subscription-management-your-google-iap-subscriptions-aria = I tuoi abbonamenti in-app via { -brand-google }
subscription-management-google-in-app-purchase-2 = Acquisto in-app con { -brand-google }
# $date (String) - Date of next bill
subscription-management-iap-sub-expires-on-expiry-date = Scade il { $date }
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-manage-subscription-aria = Gestisci abbonamento a { $productName }
subscription-management-button-manage-subscription-1 = Gestisci abbonamento
# Heading for a section that lists other Mozilla products the customer can explore
subscription-management-explore-products-heading = Esplora i prodotti { -brand-mozilla }
# Accessible label for the list of Mozilla products the customer can explore
subscription-management-explore-products-aria = Prodotti { -brand-mozilla } da scoprire
subscription-management-explore-vpn-name = { -product-mozilla-vpn }
subscription-management-explore-vpn-description = Naviga, guarda contenuti in streaming e lavora appoggiandoti a server in più di 30 Paesi. Osserva il mondo da una nuova prospettiva con una connessione internet sempre sicura.
subscription-management-explore-vpn-button = Esplora { -product-mozilla-vpn }
subscription-management-explore-relay-name = { -product-firefox-relay }
subscription-management-explore-relay-description = Proteggi il tuo indirizzo email reale per un maggior controllo della tua casella di posta
subscription-management-explore-relay-button = Esplora { -product-firefox-relay }
subscription-management-explore-mdn-plus-name = { -product-mdn-plus }
subscription-management-explore-mdn-plus-description = Risorse per sviluppatori, da sviluppatori. Sostieni { -product-mdn } e personalizzalo con raccolte, notifiche e aree per provare il tuo codice.
# Button that links to the MDN Plus page, where people can support MDN
subscription-management-explore-mdn-plus-button = Sostieni { -product-mdn }
error-payment-method-banner-title-expired-card = Carta scaduta
error-payment-method-banner-message-add-new-card = Aggiungi una nuova carta o un metodo di pagamento per evitare interruzioni dei tuoi abbonamenti.
error-payment-method-banner-label-update-payment-method = Aggiorna metodo di pagamento
error-payment-method-expired-card = La carta è scaduta. Aggiungi una nuova carta o metodo di pagamento per evitare interruzioni dei tuoi abbonamenti.
error-payment-method-banner-title-invalid-payment-information = Informazioni di pagamento non valide
error-payment-method-banner-message-account-issue = Si è verificato un problema con il tuo account.
subscription-management-button-manage-payment-method-1 = Gestisci il metodo di pagamento
subscription-management-error-apple-pay = Si è verificato un problema con il tuo account { -brand-apple-pay }. Risolvi il problema per mantenere attivi gli abbonamenti.
subscription-management-error-google-pay = Si è verificato un problema con il tuo account { -brand-google-pay }. Risolvi il problema per mantenere attivi gli abbonamenti.
subscription-management-error-link = Si è verificato un problema con il tuo account { -brand-link }. Risolvi il problema per mantenere attivi gli abbonamenti.
subscription-management-error-paypal-billing-agreement = Si è verificato un problema con il tuo account { -brand-paypal }. Risolvi il problema per mantenere attivi gli abbonamenti.
subscription-management-error-payment-method = Si è verificato un problema con il metodo di pagamento. Risolvi il problema per mantenere attivi gli abbonamenti.
manage-payment-methods-heading = Gestisci metodi di pagamento
paypal-payment-management-page-invalid-header = Informazioni di fatturazione non valide
paypal-payment-management-page-invalid-description = Sembra che si sia verificato un errore con il tuo account { -brand-paypal }. È necessario seguire i passaggi richiesti per risolvere questo problema con il pagamento.
# Page - Not Found
page-not-found-title = Pagina non trovata
page-not-found-description = La pagina richiesta non è stata trovata. Abbiamo ricevuto una segnalazione e risolveremo eventuali collegamenti non funzionanti.
page-not-found-back-button = Torna indietro
alert-dialog-title = Finestra di avviso

## Already Canceling

already-canceling-title = L’abbonamento terminerà
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
already-canceling-message = Continuerai ad avere accesso a { $productName } fino al { $date }.
already-canceling-turn-back-on = Puoi riattivare il tuo abbonamento in qualsiasi momento prima che scada.
already-canceling-button-back-to-subscriptions = Torna agli abbonamenti

## Navigation breadcrumbs

# Link title - Account settings
subscription-management-breadcrumb-account-home = Pagina principale dell’account
# Link title - Subscriptions management
subscription-management-breadcrumb-subscriptions = Abbonamenti
# Link title - Payment method management
subscription-management-breadcrumb-payment-2 = Gestisci metodi di pagamento
# $page refers to page titles used in the breadcrumb menu (e.g. Account Home, Subscriptions, Payment Methods)
subscription-management-breadcrumb-back-aria = Torna a { $page }

## CancelSubscription

subscription-cancellation-dialog-title = Ci dispiace che tu abbia deciso di andartene
# $name (String) - The name of the subscribed product.
# $date (Date) - Last day of product access
subscription-cancellation-dialog-msg = Il tuo abbonamento a { $name } è stato annullato. Potrai comunque accedere a { $name } fino al { $date }.
subscription-cancellation-dialog-aside = Hai una domanda? Visita il sito per il <LinkExternal>supporto { -brand-mozilla }</LinkExternal>.
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-heading = Annulla l’abbonamento a { $productName }

## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

subscription-content-no-longer-use-message = Non potrai più utilizzare { $productName } dopo il { $currentPeriodEnd }, l’ultimo giorno del ciclo di fatturazione.
subscription-content-cancel-access-message = Disattiva il mio accesso e rimuovi le informazioni salvate in { $productName } il { $currentPeriodEnd }

## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

cancel-subscription-button-cancel-subscription = Annulla abbonamento
    .aria-label = Annulla l’abbonamento a { $productName }
cancel-subscription-button-keep-subscription = Mantieni l’abbonamento

## Component - Payment Consent Checkbox

next-payment-confirm-with-legal-links-static-3 = Autorizzo { -brand-mozilla } ad addebitare l’importo visualizzato utilizzando il metodo di pagamento da me scelto, in base alle <termsOfServiceLink>condizioni di utilizzo del servizio</termsOfServiceLink> e all’<privacyNoticeLink>informativa sulla privacy</privacyNoticeLink>, fino a quando non annullerò il mio abbonamento.

## $endDate (Date) - The end date of the free trial

checkbox-payment-required-no-charge = È necessario configurare un metodo di pagamento per ottenere una versione di prova gratuita. Non ti verrà addebitato alcun importo fino a { $endDate }.
checkbox-confirm-free-trial-with-legal-links = Al termine del periodo di prova gratuito il { $endDate }, autorizzo { -brand-mozilla } ad addebitare l’importo visualizzato utilizzando il metodo di pagamento da me scelto, in base alle <termsOfServiceLink>condizioni di utilizzo del servizio</termsOfServiceLink> e all’<privacyNoticeLink>informativa sulla privacy</privacyNoticeLink>, fino a quando non avrò annullato il mio abbonamento.
next-payment-confirm-checkbox-error = È necessario selezionare questa opzione per procedere

## Checkout Form

next-new-user-submit = Abbonati adesso
next-pay-with-heading-paypal = Paga con { -brand-paypal }
free-trial-ineligible-notice = Il tuo account non è idoneo per una versione di prova gratuita. Puoi comunque procedere con un abbonamento a pagamento.

## Churn flow - cancel

churn-cancel-flow-success-title = Sei ancora abbonato
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'you’ll save 10% on your next bill', discountPercent = 10)
churn-cancel-flow-success-message = Il tuo abbonamento continuerà e risparmierai il { $discountPercent }% sulla prossima fattura.
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-thanks-valued-subscriber = Grazie per aver scelto { $productName }.
churn-cancel-flow-button-back-to-subscriptions = Torna agli abbonamenti
churn-cancel-flow-action-error = Si è verificato un errore imprevisto. Riprova.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-cancel-flow-button-stay-subscribed-and-save-discount = Rimani abbonato e risparmia il { $discountPercent }%
churn-cancel-flow-button-stay-subscribed-and-save = Rimani abbonato e risparmia
churn-cancel-flow-button-cancel-subscription = Annulla abbonamento
churn-cancel-flow-link-terms-and-restrictions = Si applicano termini e restrizioni limitati
churn-cancel-flow-discount-already-applied-title = Codice sconto già applicato
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-discount-already-applied-message = Questo sconto è stato applicato all’abbonamento a { $productName } per il tuo account. Se hai ancora bisogno di aiuto, contatta il nostro team di supporto.
churn-cancel-flow-button-manage-subscriptions = Gestisci gli abbonamenti
churn-cancel-flow-button-contact-support = Contatta l’assistenza

## $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN

churn-cancel-flow-subscription-active-title = Il tuo abbonamento a { $productName } è attivo
churn-cancel-flow-button-go-to-product-page = Vai a { $productName }
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-cancel-flow-after = Successivamente, il tuo abbonamento si rinnoverà automaticamente alla tariffa standard, a meno che non venga annullato.
churn-cancel-flow-cancel-success-title = Ci dispiace che tu abbia deciso di andartene
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
churn-cancel-flow-cancel-success-dialog-msg = Il tuo abbonamento a { $productName } è stato annullato. Potrai comunque accedere a { $productName } fino al { $date }.
churn-cancel-flow-cancel-turn-back-on = Puoi riattivare il tuo abbonamento in qualsiasi momento prima che scada.
churn-cancel-flow-cancel-success-dialog-aside = Hai una domanda? Visita il sito per il <LinkExternal>supporto { -brand-mozilla }</LinkExternal>.

## Churn flow - stay subscribed

churn-stay-subscribed-action-error = Si è verificato un errore imprevisto. Riprova.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-stay-subscribed-button-stay-subscribed-and-save-discount = Rimani abbonato e risparmia il { $discountPercent }%
churn-stay-subscribed-button-stay-subscribed-and-save = Rimani abbonato e risparmia
churn-stay-subscribed-button-no-thanks = No grazie
    .aria-label = Torna alla pagina degli abbonamenti
churn-stay-subscribed-link-terms-and-restrictions = Si applicano termini e restrizioni limitati
churn-stay-subscribed-title-offer-expired = Questa offerta è scaduta

## $productName (String) - The name of the product associated with the subscription.

churn-stay-subscribed-subtitle-offer-expired = Vuoi continuare a utilizzare { $productName }?
churn-stay-subscribed-message-access-will-continue = Continuerai ad avere accesso a { $productName }. Il ciclo di fatturazione e il pagamento non verranno modificati.
churn-stay-subscribed-title-subscription-renewed = Abbonamento rinnovato
churn-stay-subscribed-title-subscription-active = Il tuo abbonamento a { $productName } è attivo
churn-stay-subscribed-thanks-valued-subscriber = Grazie per essere un prezioso abbonato.
churn-stay-subscribed-button-go-to-product-page = Vai a { $productName }
churn-stay-subscribed-button-go-to-subscriptions = Vai agli abbonamenti
churn-stay-subscribed-button-stay-subscribed = Rimani abbonato
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-stay-subscribed-after = Successivamente, il tuo abbonamento si rinnoverà automaticamente alla tariffa standard, a meno che non venga annullato.

## Component - CouponForm

next-coupon-enter-code =
    .placeholder = Inserisci il codice
# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Codice promozionale
# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Codice promozionale applicato
next-coupon-remove = Rimuovi
next-coupon-submit = Applica

## $amount (Number) - The charge amount excluding tax. It will be formatted as currency.
## $date (Date) - The date the free trial ends or expires (e.g., September 8, 2026)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $tax (Number) - The tax amount. It will be formatted as currency.

free-trial-content-trial-expires = La versione di prova gratuita scade il { $date }.
free-trial-content-trial-cancelled = La versione di prova gratuita è stata annullata.
free-trial-content-charge-info-with-tax-day = Ti verranno addebitati { $amount } + { $tax } (tasse) al giorno al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-with-tax-week = Ti verranno addebitati { $amount } + { $tax } (tasse) a settimana al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-with-tax-month = Ti verranno addebitati { $amount } + { $tax } (tasse) al mese al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-with-tax-halfyear = Ti verranno addebitati { $amount } + { $tax } (tasse) ogni sei mesi al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-with-tax-year = Ti verranno addebitati { $amount } + { $tax } (tasse) all’anno al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-with-tax-default = Ti verranno addebitati { $amount } + { $tax } (tasse) al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-day = Ti verranno addebitati { $amount } al giorno al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-week = Ti verranno addebitati { $amount } alla settimana al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-month = Ti verranno addebitati { $amount } al mese al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-halfyear = Ti verranno addebitati { $amount } ogni sei mesi al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-year = Ti verranno addebitati { $amount } all’anno al termine del periodo di prova gratuito il { $date }.
free-trial-content-charge-info-no-tax-default = Ti verranno addebitati { $amount } al termine del periodo di prova gratuito il { $date }.
free-trial-content-trial-ends = La versione di prova gratuita termina il { $date }. Aggiorna il tuo metodo di pagamento per mantenere l’accesso dopo la prova gratuita.
free-trial-content-trial-active = La versione di prova gratuita è attiva.
free-trial-content-action-error = Si è verificato un errore imprevisto. Riprova.
free-trial-content-button-resume-trial = Riprendi il periodo di prova
free-trial-content-button-resume-trial-aria = Riprendi il periodo di prova per { $productName }
free-trial-content-button-cancel-trial = Annulla il periodo di prova
free-trial-content-button-cancel-trial-aria = Annulla il periodo di prova per { $productName }
free-trial-content-button-cancel-subscription = Annulla abbonamento
free-trial-content-button-cancel-subscription-aria = Annulla abbonamento a { $productName }

## $billedOnDate (Date) - The date of the last bill (e.g., July 20, 2025)
## $invoiceTotal (Number) - The invoice total amount excluding tax. It will be formatted as currency.
## $taxDue (Number) - The tax amount. It will be formatted as currency.

free-trial-content-last-bill = Ultima fattura • { $billedOnDate }
free-trial-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } (tasse)
free-trial-content-last-bill-no-tax = { $invoiceTotal }

##

free-trial-content-link-view-invoice = Visualizza fattura
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
free-trial-content-link-view-invoice-aria = Visualizza fattura per { $productName }
# $date (Date) - The date the free trial ended (e.g., January 16, 2026)
free-trial-content-trial-ended = La versione di prova gratuita è terminata il <bold>{ $date }</bold>.
free-trial-content-could-not-process-payment = Non siamo riusciti a elaborare il tuo pagamento. Aggiorna il metodo di pagamento per riottenere l’accesso. L’elaborazione può richiedere fino a 24 ore e i tempi possono variare a seconda della banca o del metodo utilizzato.
free-trial-content-button-update-payment = Aggiorna metodo di pagamento
payments-header-help =
    .alt = Assistenza
    .aria-label = Assistenza
    .title = Assistenza
payments-header-bento =
    .alt = Logo { -brand-mozilla }
    .aria-label = Prodotti { -brand-mozilla }
    .title = Prodotti { -brand-mozilla }
payments-header-bento-close =
    .alt = Chiudi
payments-header-bento-tagline = Altri prodotti { -brand-mozilla } che proteggono la tua privacy
payments-header-bento-firefox-desktop = Browser { -brand-firefox } per desktop
payments-header-bento-firefox-mobile = Browser { -brand-firefox } per dispositivi mobili
payments-header-bento-monitor = { -product-mozilla-monitor }
payments-header-bento-firefox-relay = { -product-firefox-relay }
payments-header-bento-vpn = { -product-mozilla-vpn }
payments-header-bento-made-by-mozilla = Realizzato da { -brand-mozilla }
payments-header-avatar =
    .title = Menu dell’{ -product-mozilla-account }
payments-header-avatar-icon =
    .alt = Immagine del profilo per l’account
payments-header-avatar-expanded-signed-in-as = Accesso effettuato come
payments-header-avatar-expanded-sign-out = Disconnetti

## Interstitial Offer

interstitial-offer-success-cancel-title = Ci dispiace che tu abbia deciso di andartene
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
interstitial-offer-cancel-success-dialog-msg = Il tuo abbonamento a { $productName } è stato annullato. Potrai comunque accedere a { $productName } fino al { $date }.
interstitial-offer-turn-back-on = Puoi riattivare il tuo abbonamento in qualsiasi momento prima che scada.
interstitial-offer-cancel-success-dialog-aside = Hai una domanda? Visita il sito per il <LinkExternal>supporto { -brand-mozilla }</LinkExternal>.
interstitial-offer-button-back-to-subscriptions = Torna agli abbonamenti
interstitial-offer-action-error = Si è verificato un errore imprevisto. Riprova.
interstitial-offer-cancel-subscription-button = Annulla abbonamento

## Daily/Weekly/Monthly refers to the user's current subscription interval

interstitial-offer-button-keep-current-interval-daily = Mantieni l’abbonamento giornaliero
interstitial-offer-button-keep-current-interval-weekly = Mantieni l’abbonamento settimanale
interstitial-offer-button-keep-current-interval-halfyearly = Mantieni l’abbonamento semestrale
interstitial-offer-button-keep-current-interval-monthly = Mantieni l’abbonamento mensile
interstitial-offer-button-keep-subscription = Mantieni l’abbonamento

##

payments-client-loading-spinner =
    .alt = Caricamento…
    .aria-label = Caricamento…

## Payment method management page - Stripe

# Save button for changing which payment method will be used
payment-method-management-save-default = Imposta come metodo di pagamento predefinito
# Save button for saving a new payment method
payment-method-management-save-method = Salva metodo di pagamento
manage-stripe-payments-title = Gestisci metodi di pagamento

## Component - PurchaseDetails

next-plan-details-header = Dettagli del prodotto
next-plan-details-list-price = Prezzo di listino
# $productName (String) - The name of the product, e.g. Mozilla VPN
plan-details-product-prorated-price = Prezzo ripartito proporzionalmente per { $productName }
next-plan-details-tax = Tasse e commissioni
next-plan-details-total-label = Totale
# "Unused time" refers to the remaining value of the current subscription that hasn't been used yet
purchase-details-unused-time-label = Credito per il tempo non utilizzato
purchase-details-subtotal-label = Subtotale
# "Credit applied" refers to account credit used to reduce the amount due on the invoice
purchase-details-credit-applied-label = Credito applicato
# "Total due" is the total that the customer owes after all credits, discounts, and taxes have been applied
purchase-details-total-due-label = Totale dovuto
next-plan-details-hide-button = Nascondi dettagli
next-plan-details-show-button = Mostra dettagli

## $trialDayLength (Number) - The number of days in the free trial

free-trial-start-title =
    { $trialDayLength ->
        [one] Inizia la versione di prova gratuita di { $trialDayLength } giorno
       *[other] Inizia la versione di prova gratuita di { $trialDayLength } giorni
    }
free-trial-success-title =
    { $trialDayLength ->
        [one] Il periodo di prova gratuito di { $trialDayLength } giorno è iniziato
       *[other] Il periodo di prova gratuito di { $trialDayLength } giorni è iniziato
    }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date the free trial ends

free-trial-start-message-daily = Nessun pagamento richiesto oggi. Ti verranno addebitati { $firstPrice } al giorno al termine del periodo di prova gratuito il { $endDate }.
free-trial-start-message-weekly = Nessun pagamento richiesto oggi. Ti verranno addebitati { $firstPrice } alla settimana al termine del periodo di prova gratuito il { $endDate }.
free-trial-start-message-monthly = Nessun pagamento richiesto oggi. Ti verranno addebitati { $firstPrice } al mese al termine del periodo di prova gratuito il { $endDate }.
free-trial-start-message-halfyearly = Nessun pagamento richiesto oggi. Ti verranno addebitati { $firstPrice } ogni 6 mesi al termine del periodo di prova gratuito il { $endDate }.
free-trial-start-message-yearly = Nessun pagamento richiesto oggi. Ti verranno addebitati { $firstPrice } all’anno al termine del periodo di prova gratuito il { $endDate }.

##

# $endDate (String) - The date of the first charge after the free trial ends
free-trial-first-charge-title = Primo addebito: { $endDate }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date of the first charge after the free trial ends

free-trial-first-charge-message-daily = Ti verranno addebitati { $firstPrice } il { $endDate }, poi giornalmente fino all’annullamento.
free-trial-first-charge-message-weekly = Ti verranno addebitati { $firstPrice } il { $endDate }, poi settimanalmente fino all’annullamento.
free-trial-first-charge-message-monthly = Ti verranno addebitati { $firstPrice } il { $endDate }, poi mensilmente fino all’annullamento.
free-trial-first-charge-message-halfyearly = Ti verranno addebitati { $firstPrice } il { $endDate }, successivamente ogni 6 mesi fino all’annullamento.
free-trial-first-charge-message-yearly = Ti verranno addebitati { $firstPrice } il { $endDate }, poi annualmente fino all’annullamento.

##

next-coupon-success = Il tuo piano si rinnoverà automaticamente al prezzo di listino.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Il tuo piano si rinnoverà automaticamente dopo { $couponDurationDate } al prezzo di listino.

## Select Tax Location

select-tax-location-title = Posizione
select-tax-location-edit-button = Modifica
select-tax-location-save-button = Salva
select-tax-location-continue-to-checkout-button = Procedi con il pagamento
select-tax-location-country-code-label = Paese
select-tax-location-country-code-placeholder = Seleziona il tuo Paese
select-tax-location-error-missing-country-code = Seleziona il tuo Paese
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN
select-tax-location-product-not-available = { $productName } non è disponibile in questa posizione.
select-tax-location-postal-code-label = Codice postale
select-tax-location-postal-code =
    .placeholder = Inserisci il tuo codice postale
select-tax-location-error-missing-postal-code = Inserisci il tuo codice postale
select-tax-location-error-invalid-postal-code = Inserisci un codice postale valido
select-tax-location-successfully-updated = La tua posizione è stata aggiornata.
select-tax-location-error-location-not-updated = Impossibile aggiornare la posizione. Riprova.
#  $currencyDisplayName (String) - The display name of a currency code, e.g. US Dollar
select-tax-location-invalid-currency-change = Il tuo account viene fatturato in { $currencyDisplayName }. Seleziona un Paese che utilizza { $currencyDisplayName }.
select-tax-location-invalid-currency-change-default = Seleziona un Paese che corrisponda alla valuta dei tuoi abbonamenti attivi.
select-tax-location-new-tax-rate-info = Aggiornando la tua posizione verrà applicata la nuova aliquota fiscale a tutti gli abbonamenti attivi sul tuo account, a partire dal prossimo ciclo di fatturazione.
signin-form-continue-button = Continua
signin-form-email-input = Inserisci il tuo indirizzo email
signin-form-email-input-missing = Inserisci il tuo indirizzo email
signin-form-email-input-invalid = Inserisci un indirizzo email valido
next-new-user-subscribe-product-updates-mdnplus = Desidero ricevere aggiornamenti e novità sui prodotti da { -product-mdn-plus } e { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = Desidero ricevere aggiornamenti e novità sui prodotti da { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = Desidero ricevere aggiornamenti su sicurezza e privacy da { -brand-mozilla }
next-new-user-subscribe-product-assurance = Utilizziamo la tua email solo per creare il tuo account. Non la venderemo mai a terzi.

## $productName (String) - The name of the subscribed product.

resubscribe-dialog-title = Vuoi continuare a utilizzare { $productName }?
stay-subscribed-access-will-continue = Continuerai ad avere accesso a { $productName } e il ciclo di fatturazione e il pagamento non subiranno cambiamenti.
subscription-content-button-resubscribe = Abbonati nuovamente
    .aria-label = Abbonati nuovamente a { $productName }
resubscribe-success-dialog-title = Grazie! Tutto pronto.

## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.
## $last4 (String) - The last four digits of the default payment method card.
## $currentPeriodEnd (Date) - The date of the next charge.

stay-subscribed-next-charge-with-tax = Il prossimo addebito sarà di { $nextInvoiceTotal } + { $taxDue } (tasse) il { $currentPeriodEnd }.
stay-subscribed-next-charge-no-tax = Il prossimo addebito sarà di { $nextInvoiceTotal } il { $currentPeriodEnd }.

## $billOnDate (Date) - The billing date of the current invoice (e.g., September 8, 2025)
## $creditApplied (Number) - The amount from account credit balance used to reduce the amount due on the invoice
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $invoiceTotal (Number) - The amount billed (excluding tax if tax does not exist). It will be formatted as currency.
## $nextBillDate (Date) - The date for the next time a charge will occur (e.g., September 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $promotionName (String) - The name of the promotion.
## $taxDue (Number) - The tax added on, not included in amount. It will be formatted as currency.

subscription-content-coupon-will-be-applied = Verrà applicato lo sconto { $promotionName }
# • is acting as a separator between "Last bill" and the billing date.
subscription-content-last-bill = Ultima fattura • { $billedOnDate }
subscription-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } (tasse)
subscription-content-last-bill-no-tax = { $invoiceTotal }
subscription-content-view-invoice = Visualizza fattura
subscription-management-link-view-invoice-aria = Visualizza fattura per { $productName }
subscription-content-expires-on-expiry-date = Scade il { $date }
# • is acting as a separator between "Next bill" and the next billing date.
subscription-content-next-bill = Prossima fattura • { $billedOnDate }
subscription-content-next-bill-with-tax-1 = { $nextInvoiceTotal } + { $taxDue } (tasse)
subscription-content-next-bill-no-tax-1 = { $nextInvoiceTotal }
subscription-content-button-stay-subscribed = Rimani abbonato
    .aria-label = Rimani abbonato a { $productName }
subscription-content-button-cancel-subscription = Annulla abbonamento
    .aria-label = Annulla l’abbonamento a { $productName }
# Link to the terms and restrictions for a coupon offer.
subscription-content-link-churn-intervention-terms-apply = Termini applicabili
subscription-content-link-churn-intervention-terms-aria = Visualizza i termini e le restrizioni del codice promozionale

##

dialog-close = Chiudi finestra di dialogo
button-back-to-subscriptions = Torna agli abbonamenti
subscription-content-cancel-action-error = Si è verificato un errore imprevisto. Riprova.
paypal-unavailable-error = { -brand-paypal } non è attualmente disponibile. Utilizza un altro metodo di pagamento o riprova più tardi.

## Churn flow - Error page

churn-error-page-title-discount-already-applied = Codice sconto già applicato
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-message-discount-already-applied = Questo sconto è stato applicato all’abbonamento a { $productName } per il tuo account. Se hai ancora bisogno di aiuto, contatta il nostro team di supporto.
churn-error-page-button-manage-subscriptions = Gestisci gli abbonamenti
churn-error-page-button-contact-support = Contatta l’assistenza
churn-error-page-button-try-again = Riprova
churn-error-page-title-customer-mismatch = Il codice promozionale non può essere utilizzato
churn-error-page-message-customer-mismatch = Questo codice promozionale è stato emesso per un abbonamento diverso e può essere utilizzato solo dal destinatario originale.
churn-error-page-button-sign-in = Accedi
churn-error-page-title-general-error = Si è verificato un problema con il rinnovo dell’abbonamento
churn-error-page-message-general-error = Contatta il supporto o riprova.
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-button-go-to-product-page = Vai a { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-not-active = Questo sconto è disponibile solo per gli attuali abbonati a { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-still-active = Il tuo abbonamento a { $productName } è ancora attivo

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } al giorno
plan-price-interval-weekly = { $amount } alla settimana
plan-price-interval-monthly = { $amount } al mese
plan-price-interval-halfyearly = { $amount } ogni 6 mesi
plan-price-interval-yearly = { $amount } all’anno

## Component - SubscriptionTitle

next-subscription-create-title = Configura l’abbonamento
next-subscription-success-title = Conferma dell’abbonamento
next-subscription-processing-title = Conferma abbonamento…
next-subscription-error-title = Errore durante la conferma dell’abbonamento…
subscription-title-sub-exists = Sei già abbonato
subscription-title-plan-change-heading = Rivedi la tua modifica
subscription-title-not-supported = Questa modifica al piano di abbonamento non è supportata
next-sub-guarantee = Garanzia di rimborso di 30 giorni

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(capitalization: "uppercase") }
next-terms = Condizioni di utilizzo del servizio
next-privacy = Informativa sulla privacy
terms-and-privacy-stripe-label = { -brand-mozilla } utilizza { -brand-name-stripe } per l’elaborazione sicura dei pagamenti.
terms-and-privacy-stripe-link = Informativa sulla privacy di { -brand-name-stripe }
terms-and-privacy-paypal-label = { -brand-mozilla } utilizza { -brand-paypal } per l’elaborazione sicura dei pagamenti.
terms-and-privacy-paypal-link = Informativa sulla privacy di { -brand-paypal }
terms-and-privacy-stripe-and-paypal-label = { -brand-mozilla } utilizza { -brand-name-stripe } e { -brand-paypal } per l’elaborazione sicura dei pagamenti.

## Component - UpdatedPurchaseDetails

upgrade-purchase-details-current-plan-label = Piano attuale
upgrade-purchase-details-new-plan-label = Nuovo piano
upgrade-purchase-details-promo-code = Codice promozionale
upgrade-purchase-details-tax-label = Tasse e commissioni
# "Credit issued to account" refers to credit that will be added to the account balance that will be used toward future invoices
upgrade-purchase-details-credit-to-account = Credito emesso sull’account
upgrade-purchase-details-credit-will-be-applied = Il credito verrà applicato al tuo account e utilizzato per le prossime fatture.

## $productName (String) - Name of the upgraded product (e.g. Mozilla VPN)
## Daily/Weekly/Monthly/Yearly refers to the subscription interval/amount of time between billing occurrences

upgrade-purchase-details-new-plan-daily = { $productName } (al giorno)
upgrade-purchase-details-new-plan-weekly = { $productName } (alla settimana)
upgrade-purchase-details-new-plan-monthly = { $productName } (al mese)
upgrade-purchase-details-new-plan-halfyearly = { $productName } (6 mesi)
upgrade-purchase-details-new-plan-yearly = { $productName } (all’anno)

## Page Metadata Information
## $productTitle (String) - The name of the product to create subscription, e.g. Mozilla VPN

# Checkout start
metadata-title-checkout-start = Pagamento | { $productTitle }
metadata-description-checkout-start = Inserisci i dati per il pagamento per completare l’acquisto.
# Checkout processing
metadata-title-checkout-processing = Elaborazione | { $productTitle }
metadata-description-checkout-processing = Attendi il completamento dell’elaborazione del pagamento.
# Checkout error
metadata-title-checkout-error = Errore | { $productTitle }
metadata-description-checkout-error = Si è verificato un errore durante l’elaborazione dell’abbonamento. Se il problema persiste, contatta il supporto.
# Checkout success
metadata-title-checkout-success = Operazione riuscita | { $productTitle }
metadata-description-checkout-success = Congratulazioni. L’acquisto è stato completato correttamente.
# Checkout needs_input
metadata-title-checkout-needs-input = Azione richiesta | { $productTitle }
metadata-description-checkout-needs-input = Completa l’azione richiesta per procedere con il pagamento.
# Upgrade start
metadata-title-upgrade-start = Aggiorna | { $productTitle }
metadata-description-upgrade-start = Inserisci i dati per il pagamento per completare l’aggiornamento.
# Upgrade processing
metadata-title-upgrade-processing = Elaborazione | { $productTitle }
metadata-description-upgrade-processing = Attendi il completamento dell’elaborazione del pagamento.
# Upgrade error
metadata-title-upgrade-error = Errore | { $productTitle }
metadata-description-upgrade-error = Si è verificato un errore durante l’aggiornamento. Se il problema persiste, contatta il supporto.
# Upgrade success
metadata-title-upgrade-success = Operazione riuscita | { $productTitle }
metadata-description-upgrade-success = Congratulazioni. L’aggiornamento è stato completato correttamente.
# Upgrade needs_input
metadata-title-upgrade-needs-input = Azione richiesta | { $productTitle }
metadata-description-upgrade-needs-input = Completa l’azione richiesta per procedere con il pagamento.
# Default
metadata-title-default = Pagina non trovata | { $productTitle }
metadata-description-default = La pagina richiesta non è stata trovata.

## Coupon Error Messages

next-coupon-error-cannot-redeem = Il codice inserito non può essere utilizzato: il tuo account è già abbonato a uno dei nostri servizi.
next-coupon-error-expired = Il codice inserito è scaduto.
next-coupon-error-generic = Si è verificato un errore durante l’elaborazione del codice. Riprova.
next-coupon-error-invalid = Il codice inserito non è valido.
# "Limit" refers to the maximum number of times a coupon can be redeemed.
next-coupon-error-limit-reached = Il codice inserito ha raggiunto il proprio limite.

## Stay Subscribed Error Messages

stay-subscribed-error-expired = Questa offerta è scaduta.
stay-subscribed-error-discount-used = Codice sconto già applicato.
# $productTitle (String) - The name of the product
stay-subscribed-error-not-current-subscriber = Questo sconto è disponibile solo per gli attuali abbonati a { $productTitle }.
stay-subscribed-error-still-active = Il tuo abbonamento a { $productTitle } è ancora attivo.
stay-subscribed-error-general = Si è verificato un problema con il rinnovo dell’abbonamento.

## Manage Payment Method Error Messages

manage-payment-method-intent-error-card-declined = La transazione non può essere elaborata. Verifica i dati della tua carta di credito e riprova.
manage-payment-method-intent-error-expired-card-error = Questa carta di credito risulta scaduta. Prova con un’altra carta.
manage-payment-method-intent-error-try-again = Uhm… si è verificato un problema durante l’autorizzazione del pagamento. Riprova o contatta l’emittente della carta.
manage-payment-method-intent-error-get-in-touch = Uhm… si è verificato un problema durante l’autorizzazione del pagamento. Contatta l’emittente della carta.
manage-payment-method-intent-error-insufficient-funds = Questa carta non dispone di credito sufficiente. Prova con un’altra carta.
manage-payment-method-intent-error-generic = Si è verificato un errore imprevisto durante l’elaborazione del pagamento, riprova.
manage-payment-method-tax-address-required = Non è stato possibile determinare la posizione di fatturazione. Verifica le informazioni relative al metodo di pagamento e riprova.

## $currentPeriodEnd (Date) - The date of the next charge.
## $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g. "You will save 10% on your next charge of $12.00 on December 25, 2025.", discountPercent = 10)
## $last4 (String) - The last four digits of the default payment method card.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $paymentMethod (String) - The name of the default payment method - "Google Pay", "Apple Pay", "PayPal", "Link".
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.

next-charge-with-discount-and-tax-card = Risparmierai il { $discountPercent }% sul prossimo addebito di { $nextInvoiceTotal } + { $taxDue } (tasse) sulla carta che termina con { $last4 } il { $currentPeriodEnd }.
next-charge-with-discount-and-tax-payment-method = Risparmierai il { $discountPercent }% sul tuo prossimo addebito di { $nextInvoiceTotal } + { $taxDue } (tasse) sul tuo metodo di pagamento { $paymentMethod } il { $currentPeriodEnd }.
next-charge-next-charge-with-discount-and-tax = Risparmierai il { $discountPercent }% sul prossimo addebito di { $nextInvoiceTotal } + { $taxDue } (tasse) il { $currentPeriodEnd }.
next-charge-with-discount-no-tax-card = Risparmierai il { $discountPercent }% sul prossimo addebito di { $nextInvoiceTotal } sulla carta che termina con { $last4 } il { $currentPeriodEnd }.
next-charge-with-discount-no-tax-payment-method = Risparmierai il { $discountPercent }% sul prossimo addebito di { $nextInvoiceTotal } sul tuo metodo di pagamento { $paymentMethod } il { $currentPeriodEnd }.
next-charge-with-discount-no-tax = Risparmierai il { $discountPercent }% sul prossimo addebito di { $nextInvoiceTotal } il { $currentPeriodEnd }.
next-charge-with-tax-card = Il prossimo addebito sarà di { $nextInvoiceTotal } + { $taxDue } (tasse) sulla carta che termina con { $last4 } il { $currentPeriodEnd }.
next-charge-with-tax-payment-method = Il prossimo addebito sarà di { $nextInvoiceTotal } + { $taxDue } (tasse) sul tuo metodo di pagamento { $paymentMethod } il { $currentPeriodEnd }.
next-charge-with-tax = Il prossimo addebito sarà di { $nextInvoiceTotal } + { $taxDue } (tasse) il { $currentPeriodEnd }.
next-charge-no-tax-card = Il prossimo addebito sarà di { $nextInvoiceTotal } sulla carta che termina con { $last4 } il { $currentPeriodEnd }.
next-charge-no-tax-payment-method = Il prossimo addebito sarà di { $nextInvoiceTotal } sul tuo metodo di pagamento { $paymentMethod } il { $currentPeriodEnd }.
next-charge-no-tax = Il prossimo addebito sarà di { $nextInvoiceTotal } il { $currentPeriodEnd }.
