loyalty-discount-terms-heading = Villkor och begränsningar
loyalty-discount-terms-support = Kontakta supporten
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
loyalty-discount-terms-contact-support-product-aria = Kontakta support för { $productName }
not-found-page-title-terms = Sidan hittades inte
not-found-page-description-terms = Sidan du letar efter finns inte.
not-found-page-button-terms-manage-subscriptions = Hantera prenumerationer

## Page

checkout-signin-or-create = 1. Logga in eller skapa ett { -product-mozilla-account }
# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = eller
continue-signin-with-google-button = Fortsätt med { -brand-google }
continue-signin-with-apple-button = Fortsätt med { -brand-apple }
next-payment-method-header = Välj din betalningsmetod
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }
next-payment-method-first-approve = Först måste du godkänna din prenumeration

## Error page

error-page-account-not-found-heading = Kontot hittades inte
error-page-account-not-found-message = Kontot som är kopplat till din session finns inte. Använd ett annat konto eller skapa ett nytt för att prenumerera.
error-page-account-not-found-continue-button = Fortsätt
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
location-header = Välj ditt land och ange ditt postnummer <p>för att fortsätta till kassan för { $productName }</p>
location-banner-info = Vi kunde inte identifiera din plats automatiskt
location-required-disclaimer = Vi använder endast denna information för att beräkna skatter och valuta.
location-banner-currency-change = Valutaändring stöds inte. För att fortsätta, välj ett land som matchar din aktuella faktureringsvaluta.

## Page - Upgrade page

upgrade-page-payment-information = Betalningsinformation
# $nextInvoiceDate (number) - The date of the next invoice
upgrade-page-acknowledgment = Din plan kommer att ändras omedelbart och du debiteras ett proportionellt belopp idag för resten av denna faktureringscykel. Från och med { $nextInvoiceDate } debiteras du för hela beloppet.
upgrade-page-acknowledgment-from-trial = Genom att uppgradera kommer din aktiva kostnadsfria provperiod att upphöra omedelbart och du kommer att debiteras för din nya plan idag.

## Authentication Error page

auth-error-page-title = Vi kunde inte logga in dig
checkout-error-boundary-retry-button = Försök igen
checkout-error-boundary-basic-error-message = Något gick fel. Försök igen eller <contactSupportLink>kontakta supporten.</contactSupportLink>
amex-logo-alt-text = { -brand-amex } logotyp
diners-logo-alt-text2 = { -brand-diners } logotyp
discover-logo-alt-text = { -brand-discover } logotyp
jcb-logo-alt-text = { -brand-jcb } logotyp
mastercard-logo-alt-text = { -brand-mastercard } logotyp
paypal-logo-alt-text = { -brand-paypal } logotyp
unionpay-logo-alt-text = { -brand-unionpay } logotyp
visa-logo-alt-text = { -brand-visa } logotyp
# Alt text for generic payment card logo
unbranded-logo-alt-text = Omärkt logotyp
link-logo-alt-text = { -brand-link } logotyp
apple-pay-logo-alt-text = { -brand-apple-pay } logotyp
google-pay-logo-alt-text = { -brand-google-pay } logotyp

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-error-manage-subscription-button = Hantera min prenumeration
next-iap-blocked-contact-support = Du har ett abonnemang i appar för mobil som är i konflikt med den här produkten — vänligen kontakta supporten så kan vi hjälpa dig.
next-payment-error-retry-button = Försök igen
next-basic-error-message = Något gick fel. Vänligen försök igen.
checkout-error-contact-support-button = Kontakta supporten
checkout-error-not-eligible = Du har inte rätt att prenumerera på den här produkten - vänligen kontakta supporten så att vi kan hjälpa dig.
checkout-error-already-subscribed = Du prenumererar redan på den här produkten.
checkout-error-contact-support = Vänligen kontakta supporten så kan vi hjälpa dig.
cart-error-currency-not-determined = Vi kunde inte fastställa valutan för detta köp, var god försök igen.
checkout-processing-general-error = Ett oväntat fel har uppstått vid bearbetningen av din betalning. Försök igen.
cart-total-mismatch-error = Fakturabeloppet har ändrats. Försök igen.
cart-free-trial-mismatch-error = Din behörighet till den kostnadsfria provperioden har ändrats. Försök igen.

## Error pages - Payment method failure messages

intent-card-error = Din transaktion kunde inte behandlas. Kontrollera din kreditkortsinformation och försök igen.
intent-expired-card-error = Det ser ut som att ditt kreditkort har upphört att gälla. Prova ett annat kort.
intent-payment-error-try-again = Hmm. Det gick inte att godkänna din betalning. Försök igen eller kontakta din kortutgivare.
intent-payment-error-get-in-touch = Hmm. Det gick inte att godkänna din betalning. Ta kontakt med din kortutgivare.
intent-payment-error-generic = Ett oväntat fel har uppstått vid bearbetningen av din betalning. Försök igen.
intent-payment-error-insufficient-funds = Det ser ut som att ditt kort inte har tillräckligt med pengar. Prova med ett annat kort.
general-paypal-error = Ett oväntat fel har uppstått vid bearbetningen av din betalning. Försök igen.
paypal-active-subscription-no-billing-agreement-error = Det ser ut som att det uppstod ett problem med faktureringen av ditt { -brand-paypal }-konto. Återaktivera automatiska betalningar för din prenumeration.
new-account-prepaid-card-free-trial-not-allowed = Förbetalda kort kan inte användas för att starta en gratis provperiod på nya konton. Vänligen prova en annan betalningsmetod.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-processing-message = Vänta medan vi behandlar din betalning…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages

next-payment-confirmation-thanks-heading-account-exists = Tack, kolla nu din mejl!
# $email (String) - The user's email.
payment-confirmation-thanks-subheading-account-exists-2 = Du får ett e-postmeddelande till { $email } med instruktioner om din prenumeration samt din betalningsinformation.
next-payment-confirmation-order-heading = Orderdetaljer
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Faktura #{ $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Betalningsinformation

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages

next-payment-confirmation-download-button = Fortsätt till nedladdning

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages

# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Kort som slutar på { $last4 }

## Not found page

not-found-title-subscriptions = Prenumeration hittades inte
not-found-description-subscriptions = Vi kunde inte hitta din prenumeration. Försök igen eller kontakta supporten.
not-found-button-back-to-subscriptions = Tillbaka till prenumerationer

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-title = Erbjudandet har upphört
churn-cancel-flow-error-offer-expired-message = Det finns för närvarande inga rabatter tillgängliga för den här prenumerationen. Du kan fortsätta med uppsägningen om du vill.
churn-cancel-flow-error-button-continue-to-cancel = Fortsätt för att avbryta
churn-cancel-flow-error-page-button-back-to-subscriptions = Tillbaka till prenumerationer

## Loyalty discount - Not found page

not-found-loyalty-discount-title = Sidan hittades inte
not-found-loyalty-discount-description = Sidan du söker finns inte.
not-found-loyalty-discount-button-back-to-subscriptions = Tillbaka till prenumerationer

## Error page

interstitial-offer-error-subscription-not-found-heading = Vi kunde inte hitta en aktiv prenumeration
interstitial-offer-error-subscription-not-found-message = Det ser ut som att den här prenumerationen inte längre är aktiv.
interstitial-offer-error-customer-mismatch-heading = Denna prenumeration är inte kopplad till ditt konto
interstitial-offer-error-customer-mismatch-message = Se till att du är inloggad med rätt konto eller kontakta supporten om du behöver hjälp.
interstitial-offer-error-general-heading = Erbjudandet är inte tillgängligt
interstitial-offer-error-general-message = Det verkar som att erbjudandet inte är tillgängligt vid denna tidpunkt.
interstitial-offer-error-button-back-to-subscriptions = Tillbaka till prenumerationer
interstitial-offer-error-button-cancel-subscription = Fortsätt för att avbryta
interstitial-offer-error-button-sign-in = Logga in
interstitial-offer-error-button-contact-support = Kontakta supporten

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = Ingen betalningsmetod har lagts till
subscription-management-page-banner-warning-link-no-payment-method = Lägg till en betalningsmetod
subscription-management-subscriptions-heading = Prenumerationer
subscription-management-free-trial-heading = Kostnadsfria provperioder
subscription-management-your-free-trials-aria = Dina kostnadsfria provperioder
# Heading for mobile only quick links menu
subscription-management-jump-to-heading = Hoppa till
subscription-management-nav-free-trials = Kostnadsfria provperioder
subscription-management-nav-payment-details = Betalningsinformation
subscription-management-nav-active-subscriptions = Aktiva prenumerationer
subscription-management-nav-explore-products = Upptäck produkter från { -brand-mozilla }
subscription-management-payment-details-heading = Betalningsinformation
subscription-management-email-label = E-post
subscription-management-credit-balance-label = Kredit
subscription-management-credit-balance-message = Kredit kommer automatiskt att tillämpas på framtida fakturor
subscription-management-payment-method-label = Betalningsmetod
subscription-management-button-add-payment-method-aria = Lägg till betalningsmetod
subscription-management-button-add-payment-method = Lägg till
subscription-management-page-warning-message-no-payment-method = Lägg till en betalningsmetod för att undvika avbrott i dina prenumerationer.
subscription-management-button-manage-payment-method-aria = Hantera betalningsmetod
subscription-management-button-manage-payment-method = Hantera
# $last4 (String) - Last four numbers of credit card
subscription-management-card-ending-in = Kort som slutar på { $last4 }
# $expirationDate (Date) - Payment card's expiration date
subscription-management-card-expires-date = Upphör { $expirationDate }
subscription-management-active-subscriptions-heading = Aktiva prenumerationer
subscription-management-you-have-no-active-subscriptions = Du har inga aktiva prenumerationer
subscription-management-new-subs-will-appear-here = Här visas nya prenumerationer.
subscription-management-your-active-subscriptions-aria = Dina aktiva prenumerationer
subscription-management-button-support = Få hjälp
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-support-aria = Få hjälp med { $productName }
subscription-management-your-apple-iap-subscriptions-aria = Dina prenumerationer i { -brand-apple }-appen
subscription-management-apple-in-app-purchase-2 = { -brand-apple } köp i appen
subscription-management-your-google-iap-subscriptions-aria = Dina prenumerationer i { -brand-google }-appen
subscription-management-google-in-app-purchase-2 = { -brand-google } köp i appen
# $date (String) - Date of next bill
subscription-management-iap-sub-expires-on-expiry-date = Upphör { $date }
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-manage-subscription-aria = Hantera prenumerationer för { $productName }
subscription-management-button-manage-subscription-1 = Hantera prenumerationer
# Heading for a section that lists other Mozilla products the customer can explore
subscription-management-explore-products-heading = Upptäck produkter från { -brand-mozilla }
# Accessible label for the list of Mozilla products the customer can explore
subscription-management-explore-products-aria = Produkter från { -brand-mozilla } att utforska
subscription-management-explore-vpn-name = { -product-mozilla-vpn }
subscription-management-explore-vpn-description = Surfa, strömma och utför arbete på servrar i över 30 länder för en säker internetanslutning med ett nytt perspektiv.
subscription-management-explore-vpn-button = Upptäck { -product-mozilla-vpn }
subscription-management-explore-relay-name = { -product-firefox-relay }
subscription-management-explore-relay-description = Skydda din riktiga e-postadress och få bättre kontroll över inkorgen.
subscription-management-explore-relay-button = Upptäck { -product-firefox-relay }
subscription-management-explore-mdn-plus-name = { -product-mdn-plus }
subscription-management-explore-mdn-plus-description = Resurser för utvecklare, skapade av utvecklare. Stöd { -product-mdn } och anpassa tjänsten med samlingar, aviseringar och kodmiljöer.
# Button that links to the MDN Plus page, where people can support MDN
subscription-management-explore-mdn-plus-button = Stöd { -product-mdn }
error-payment-method-banner-title-expired-card = Upphört kort
error-payment-method-banner-message-add-new-card = Lägg till ett nytt kort eller betalningsmetod för att undvika avbrott i dina prenumerationer.
error-payment-method-banner-label-update-payment-method = Uppdatera betalningsmetod
error-payment-method-expired-card = Ditt kort har upphört att gälla. Lägg till ett nytt kort eller betalningsmetod för att undvika avbrott i dina prenumerationer.
error-payment-method-banner-title-invalid-payment-information = Ogiltig betalningsinformation
error-payment-method-banner-message-account-issue = Det finns ett problem med ditt konto.
subscription-management-button-manage-payment-method-1 = Hantera betalningsmetod
subscription-management-error-apple-pay = Det är ett problem med ditt { -brand-apple-pay }-konto. Lös problemet för att behålla dina aktiva prenumerationer.
subscription-management-error-google-pay = Det är ett problem med ditt { -brand-google-pay }-konto. Lös problemet för att behålla dina aktiva prenumerationer.
subscription-management-error-link = Det är ett problem med ditt { -brand-link }-konto. Lös problemet för att behålla dina aktiva prenumerationer.
subscription-management-error-paypal-billing-agreement = Det är ett problem med ditt { -brand-paypal }-konto. Lös problemet för att behålla dina aktiva prenumerationer.
subscription-management-error-payment-method = Det finns ett problem med din betalningsmetod. Lös problemet för att behålla dina aktiva prenumerationer.
manage-payment-methods-heading = Hantera betalningsmetoder
paypal-payment-management-page-invalid-header = Ogiltig faktureringsinformation
paypal-payment-management-page-invalid-description = Det verkar vara ett fel med ditt { -brand-paypal }-konto. Vi måste vidta nödvändiga åtgärder för att lösa det här betalningsproblemet.
# Page - Not Found
page-not-found-title = Sidan hittades inte
page-not-found-description = Sidan du begärde hittades inte. Vi har underrättats och kommer att fixa alla länkar som kan vara trasiga.
page-not-found-back-button = Gå tillbaka
alert-dialog-title = Varningsruta

## Already Canceling

already-canceling-title = Din prenumeration är inställd på att upphöra
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
already-canceling-message = Du fortsätter att ha tillgång till { $productName } tills { $date }.
already-canceling-turn-back-on = Du kan aktivera din prenumeration igen när som helst innan den upphör.
already-canceling-button-back-to-subscriptions = Tillbaka till prenumerationer

## Navigation breadcrumbs

# Link title - Account settings
subscription-management-breadcrumb-account-home = Startsida för konton
# Link title - Subscriptions management
subscription-management-breadcrumb-subscriptions = Prenumerationer
# Link title - Payment method management
subscription-management-breadcrumb-payment-2 = Hantera betalningsmetoder
# $page refers to page titles used in the breadcrumb menu (e.g. Account Home, Subscriptions, Payment Methods)
subscription-management-breadcrumb-back-aria = Gå tillbaka till { $page }

## CancelSubscription

subscription-cancellation-dialog-title = Vi tycker det är tråkigt att du lämnar oss
# $name (String) - The name of the subscribed product.
# $date (Date) - Last day of product access
subscription-cancellation-dialog-msg = Din prenumeration på { $name } har avbrutits. Du har fortfarande åtkomst till { $name } tills { $date }.
subscription-cancellation-dialog-aside = Har du frågor? Besök <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-heading = Avbryt prenumerationen på { $productName }

## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

subscription-content-no-longer-use-message = Du kommer inte längre att kunna använda { $productName } efter { $currentPeriodEnd }, den sista dagen i din faktureringscykel.
subscription-content-cancel-access-message = Avbryt min åtkomst och min sparade information inom { $productName } den { $currentPeriodEnd }

## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

cancel-subscription-button-cancel-subscription = Avbryt prenumeration
    .aria-label = Avbryt din prenumeration på { $productName }
cancel-subscription-button-keep-subscription = Behåll prenumeration

## Component - Payment Consent Checkbox

next-payment-confirm-with-legal-links-static-3 = Jag godkänner { -brand-mozilla } att debitera min betalningsmetod för det visade beloppet, enligt <termsOfServiceLink>användarvillkor</termsOfServiceLink> och <privacyNoticeLink>sekretessmeddelande</privacyNoticeLink>, tills jag säger upp min prenumeration.

## $endDate (Date) - The end date of the free trial

checkbox-payment-required-no-charge = En betalningsmetod krävs för att starta din kostnadsfria provperiod. Du debiteras inte förrän { $endDate }.
checkbox-confirm-free-trial-with-legal-links = Jag godkänner att { -brand-mozilla } debiterar min betalningsmetod för det belopp som visas efter att den kostnadsfria provperioden slutar den { $endDate }, i enlighet med <termsOfServiceLink>användarvillkoren</termsOfServiceLink> och <privacyNoticeLink>sekretesspolicy</privacyNoticeLink>, tills jag avslutar min prenumeration.
next-payment-confirm-checkbox-error = Du måste slutföra detta innan du går vidare

## Checkout Form

next-new-user-submit = Prenumerera nu
next-pay-with-heading-paypal = Betala med { -brand-paypal }
free-trial-ineligible-notice = Ditt konto är inte kvalificerat för en gratis provperiod. Du kan fortsätta med en betald prenumeration.

## Churn flow - cancel

churn-cancel-flow-success-title = Du prenumererar fortfarande
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'you’ll save 10% on your next bill', discountPercent = 10)
churn-cancel-flow-success-message = Din prenumeration kommer att fortsätta och du sparar { $discountPercent }% på din nästa faktura.
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-thanks-valued-subscriber = Tack för att du använder { $productName }!
churn-cancel-flow-button-back-to-subscriptions = Tillbaka till prenumerationer
churn-cancel-flow-action-error = Ett oväntat fel uppstod. Försök igen.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-cancel-flow-button-stay-subscribed-and-save-discount = Behåll din prenumeration och spara { $discountPercent }%
churn-cancel-flow-button-stay-subscribed-and-save = Behåll din prenumeration och spara
churn-cancel-flow-button-cancel-subscription = Avbryt prenumeration
churn-cancel-flow-link-terms-and-restrictions = Begränsade villkor och begränsningar gäller
churn-cancel-flow-discount-already-applied-title = Rabattkod tillämpas redan
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-discount-already-applied-message = Denna rabatt tillämpades på en prenumeration på { $productName } för ditt konto. Om du fortfarande behöver hjälp kan du kontakta vårt supportteam.
churn-cancel-flow-button-manage-subscriptions = Hantera prenumerationer
churn-cancel-flow-button-contact-support = Kontakta support

## $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN

churn-cancel-flow-subscription-active-title = Din prenumeration på { $productName } är aktiv
churn-cancel-flow-button-go-to-product-page = Gå till { $productName }
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-cancel-flow-after = Efter det förnyas ditt abonnemang automatiskt till standardavgift, om du inte säger upp dig.
churn-cancel-flow-cancel-success-title = Vi tycker det är tråkigt att du lämnar oss
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
churn-cancel-flow-cancel-success-dialog-msg = Din prenumeration på { $productName } har avbrutits. Du har fortfarande tillgång till { $productName } tills { $date }.
churn-cancel-flow-cancel-turn-back-on = Du kan aktivera din prenumeration igen när som helst innan den upphör.
churn-cancel-flow-cancel-success-dialog-aside = Har du frågor? Besök <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.

## Churn flow - stay subscribed

churn-stay-subscribed-action-error = Ett oväntat fel uppstod. Försök igen.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-stay-subscribed-button-stay-subscribed-and-save-discount = Behåll din prenumeration och spara { $discountPercent }%
churn-stay-subscribed-button-stay-subscribed-and-save = Behåll din prenumeration och spara
churn-stay-subscribed-button-no-thanks = Nej tack
    .aria-label = Tillbaka till prenumerationssidan
churn-stay-subscribed-link-terms-and-restrictions = Begränsade villkor och begränsningar gäller
churn-stay-subscribed-title-offer-expired = Erbjudandet har upphört att gälla

## $productName (String) - The name of the product associated with the subscription.

churn-stay-subscribed-subtitle-offer-expired = Vill du fortsätta använda { $productName }?
churn-stay-subscribed-message-access-will-continue = Din åtkomst till { $productName } kommer att fortsätta och din faktureringscykel och betalning kommer att förbli desamma.
churn-stay-subscribed-title-subscription-renewed = Prenumeration förnyad
churn-stay-subscribed-title-subscription-active = Din prenumeration på { $productName } är aktiv
churn-stay-subscribed-thanks-valued-subscriber = Tack för att du är en värdefull prenumerant!
churn-stay-subscribed-button-go-to-product-page = Gå till { $productName }
churn-stay-subscribed-button-go-to-subscriptions = Gå till prenumerationer
churn-stay-subscribed-button-stay-subscribed = Fortsätt prenumerera
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-stay-subscribed-after = Efter det förnyas ditt abonnemang automatiskt till standardavgift, om du inte säger upp dig.

## Component - CouponForm

next-coupon-enter-code =
    .placeholder = Ange kod
# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Kampanjkod
# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Kampanjkod tillämpas
next-coupon-remove = Ta bort
next-coupon-submit = Tillämpa

## $amount (Number) - The charge amount excluding tax. It will be formatted as currency.
## $date (Date) - The date the free trial ends or expires (e.g., September 8, 2026)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $tax (Number) - The tax amount. It will be formatted as currency.

free-trial-content-trial-expires = Din kostnadsfria provperiod upphör { $date }.
free-trial-content-trial-cancelled = Din kostnadsfria provperiod har avbrutits.
free-trial-content-charge-info-with-tax-day = Du kommer att debiteras { $amount } + { $tax } skatt per dag efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-with-tax-week = Du kommer att debiteras { $amount } + { $tax } skatt per vecka efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-with-tax-month = Du kommer att debiteras { $amount } + { $tax } skatt per månad efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-with-tax-halfyear = Du kommer att debiteras { $amount } + { $tax } skatt var sjätte månad efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-with-tax-year = Du kommer att debiteras { $amount } + { $tax } skatt per år efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-with-tax-default = Du kommer att debiteras { $amount } + { $tax } skatt efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-day = Du debiteras { $amount } per dag efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-week = Du debiteras { $amount } per vecka efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-month = Du debiteras { $amount } per månad efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-halfyear = Du debiteras { $amount } var sjätte månad efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-year = Du debiteras { $amount } per år efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-charge-info-no-tax-default = Du debiteras { $amount } efter att den kostnadsfria provperioden upphör den { $date }.
free-trial-content-trial-ends = Din kostnadsfria provperiod slutar den { $date }. Uppdatera din betalningsmetod för att behålla åtkomst efter din kostnadsfria provperiod.
free-trial-content-trial-active = Din kostnadsfria provperiod är aktiv.
free-trial-content-action-error = Ett oväntat fel uppstod. Försök igen.
free-trial-content-button-resume-trial = Återuppta provperioden
free-trial-content-button-resume-trial-aria = Återuppta provperioden för { $productName }
free-trial-content-button-cancel-trial = Avbryt provperioden
free-trial-content-button-cancel-trial-aria = Avbryt provperioden för { $productName }
free-trial-content-button-cancel-subscription = Avbryt prenumeration
free-trial-content-button-cancel-subscription-aria = Avbryt prenumeration för { $productName }

## $billedOnDate (Date) - The date of the last bill (e.g., July 20, 2025)
## $invoiceTotal (Number) - The invoice total amount excluding tax. It will be formatted as currency.
## $taxDue (Number) - The tax amount. It will be formatted as currency.

free-trial-content-last-bill = Senaste räkning • { $billedOnDate }
free-trial-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } skatt
free-trial-content-last-bill-no-tax = { $invoiceTotal }

##

free-trial-content-link-view-invoice = Visa faktura
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
free-trial-content-link-view-invoice-aria = Visa faktura för { $productName }
# $date (Date) - The date the free trial ended (e.g., January 16, 2026)
free-trial-content-trial-ended = Din kostnadsfria provperiod upphörde den <bold>{ $date }</bold>.
free-trial-content-could-not-process-payment = Vi kunde inte behandla din betalning. Uppdatera din betalningsmetod för att återställa åtkomsten. Bearbetningen kan ta upp till 24 timmar och kan variera beroende på bank eller betalningsmetod.
free-trial-content-button-update-payment = Uppdatera betalningsmetod
payments-header-help =
    .alt = Hjälp
    .aria-label = Hjälp
    .title = Hjälp
payments-header-bento =
    .alt = { -brand-mozilla } logotyp
    .aria-label = { -brand-mozilla } produkter
    .title = { -brand-mozilla } produkter
payments-header-bento-close =
    .alt = Stäng
payments-header-bento-tagline = Fler produkter från { -brand-mozilla } som skyddar din integritet
payments-header-bento-firefox-desktop = { -brand-firefox } webbläsare för datorer
payments-header-bento-firefox-mobile = { -brand-firefox } webbläsare för mobil
payments-header-bento-monitor = { -product-mozilla-monitor }
payments-header-bento-firefox-relay = { -product-firefox-relay }
payments-header-bento-vpn = { -product-mozilla-vpn }
payments-header-bento-made-by-mozilla = Skapad av { -brand-mozilla }
payments-header-avatar =
    .title = { -product-mozilla-account }-meny
payments-header-avatar-icon =
    .alt = Kontots profilbild
payments-header-avatar-expanded-signed-in-as = Inloggad som
payments-header-avatar-expanded-sign-out = Logga ut

## Interstitial Offer

interstitial-offer-success-cancel-title = Vi tycker det är tråkigt att du lämnar oss
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
interstitial-offer-cancel-success-dialog-msg = Din prenumeration på { $productName } har avbrutits. Du har fortfarande tillgång till { $productName } tills { $date }.
interstitial-offer-turn-back-on = Du kan aktivera din prenumeration igen när som helst innan den upphör.
interstitial-offer-cancel-success-dialog-aside = Har du frågor? Besök <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.
interstitial-offer-button-back-to-subscriptions = Tillbaka till prenumerationer
interstitial-offer-action-error = Ett oväntat fel uppstod. Försök igen.
interstitial-offer-cancel-subscription-button = Avbryt prenumeration

## Daily/Weekly/Monthly refers to the user's current subscription interval

interstitial-offer-button-keep-current-interval-daily = Behåll daglig prenumeration
interstitial-offer-button-keep-current-interval-weekly = Behåll veckovis prenumeration
interstitial-offer-button-keep-current-interval-halfyearly = Behåll sexmånadersprenumerationen
interstitial-offer-button-keep-current-interval-monthly = Behåll månadsprenumerationen
interstitial-offer-button-keep-subscription = Behåll prenumeration

##

payments-client-loading-spinner =
    .alt = Laddar…
    .aria-label = Laddar…

## Payment method management page - Stripe

# Save button for changing which payment method will be used
payment-method-management-save-default = Ange som standardbetalningsmetod
# Save button for saving a new payment method
payment-method-management-save-method = Spara betalningsmetod
manage-stripe-payments-title = Hantera betalningsmetoder

## Component - PurchaseDetails

next-plan-details-header = Produktinformation
next-plan-details-list-price = Listpris
# $productName (String) - The name of the product, e.g. Mozilla VPN
plan-details-product-prorated-price = Proportionellt pris för { $productName }
next-plan-details-tax = Skatter och avgifter
next-plan-details-total-label = Totalt
# "Unused time" refers to the remaining value of the current subscription that hasn't been used yet
purchase-details-unused-time-label = Kredit från oanvänd tid
purchase-details-subtotal-label = Delsumma
# "Credit applied" refers to account credit used to reduce the amount due on the invoice
purchase-details-credit-applied-label = Kredit tillämpas
# "Total due" is the total that the customer owes after all credits, discounts, and taxes have been applied
purchase-details-total-due-label = Totalt att betala
next-plan-details-hide-button = Dölj detaljer
next-plan-details-show-button = Visa detaljer

## $trialDayLength (Number) - The number of days in the free trial

free-trial-start-title =
    { $trialDayLength ->
        [one] Starta din { $trialDayLength }-dagars kostnadsfria provperiod
       *[other] Starta din { $trialDayLength }-dagars kostnadsfria provperiod
    }
free-trial-success-title =
    { $trialDayLength ->
        [one] Din { $trialDayLength }-dagars kostnadsfria provperiod har startat
       *[other] Din { $trialDayLength }-dagars kostnadsfria provperiod har startat
    }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date the free trial ends

free-trial-start-message-daily = Ingen betalning krävs idag. Du debiteras { $firstPrice }/dag efter att den kostnadsfria provperioden upphör den { $endDate }.
free-trial-start-message-weekly = Ingen betalning krävs idag. Du debiteras { $firstPrice }/vecka efter att den kostnadsfria provperioden upphör den { $endDate }.
free-trial-start-message-monthly = Ingen betalning krävs idag. Du debiteras { $firstPrice }/månad efter att den kostnadsfria provperioden upphör den { $endDate }.
free-trial-start-message-halfyearly = Ingen betalning krävs idag. Du debiteras { $firstPrice }/var sjätte månad efter att den kostnadsfria provperioden upphör den { $endDate }.
free-trial-start-message-yearly = Ingen betalning krävs idag. Du debiteras { $firstPrice }/år efter att den kostnadsfria provperioden upphör den { $endDate }.

##

# $endDate (String) - The date of the first charge after the free trial ends
free-trial-first-charge-title = Första debiteringen: { $endDate }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date of the first charge after the free trial ends

free-trial-first-charge-message-daily = Du faktureras { $firstPrice } den { $endDate } och därefter dagligen tills du avbryter.
free-trial-first-charge-message-weekly = Du faktureras { $firstPrice } den { $endDate } och därefter varje vecka tills du avbryter.
free-trial-first-charge-message-monthly = Du faktureras { $firstPrice } den { $endDate } och därefter månadsvis tills du avbryter.
free-trial-first-charge-message-halfyearly = Du faktureras { $firstPrice } den { $endDate }, och därefter var sjätte månad tills du säger upp dig.
free-trial-first-charge-message-yearly = Du faktureras { $firstPrice } den { $endDate } och därefter årligen tills du avbryter.

##

next-coupon-success = Din plan förnyas automatiskt till listpriset.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Din plan förnyas automatiskt efter { $couponDurationDate } till listpriset.

## Select Tax Location

select-tax-location-title = Plats
select-tax-location-edit-button = Redigera
select-tax-location-save-button = Spara
select-tax-location-continue-to-checkout-button = Fortsätt till kassan
select-tax-location-country-code-label = Land
select-tax-location-country-code-placeholder = Välj ditt land
select-tax-location-error-missing-country-code = Välj ditt land
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN
select-tax-location-product-not-available = { $productName } är inte tillgänglig på den här platsen.
select-tax-location-postal-code-label = Postnummer
select-tax-location-postal-code =
    .placeholder = Ange ditt postnummer
select-tax-location-error-missing-postal-code = Ange ditt postnummer
select-tax-location-error-invalid-postal-code = Ange ett giltigt postnummer
select-tax-location-successfully-updated = Din plats har uppdaterats.
select-tax-location-error-location-not-updated = Din plats kunde inte uppdateras. Försök igen.
#  $currencyDisplayName (String) - The display name of a currency code, e.g. US Dollar
select-tax-location-invalid-currency-change = Ditt konto faktureras i { $currencyDisplayName }. Välj ett land som använder { $currencyDisplayName }.
select-tax-location-invalid-currency-change-default = Välj ett land som matchar valutan för dina aktiva prenumerationer.
select-tax-location-new-tax-rate-info = När du uppdaterar din plats kommer den nya skattesatsen att tillämpas på alla aktiva prenumerationer på ditt konto, från och med din nästa faktureringscykel.
signin-form-continue-button = Fortsätt
signin-form-email-input = Ange din e-postadress
signin-form-email-input-missing = Ange din e-postadress
signin-form-email-input-invalid = Ange en giltig e-postadress
next-new-user-subscribe-product-updates-mdnplus = Jag vill få produktnyheter och uppdateringar från { -product-mdn-plus } och { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = Jag vill få produktnyheter och uppdateringar från { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = Jag vill få nyheter och uppdateringar om säkerhet och sekretess från { -brand-mozilla }
next-new-user-subscribe-product-assurance = Vi använder bara din e-postadress för att skapa ditt konto. Vi kommer aldrig att sälja den till en tredje part.

## $productName (String) - The name of the subscribed product.

resubscribe-dialog-title = Vill du fortsätta använda { $productName }?
stay-subscribed-access-will-continue = Din åtkomst till { $productName } kommer att fortsätta, och din faktureringscykel och betalning kommer att förbli desamma.
subscription-content-button-resubscribe = Prenumerera igen
    .aria-label = Prenumerera på { $productName } igen
resubscribe-success-dialog-title = Tack! Du är klar.

## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.
## $last4 (String) - The last four digits of the default payment method card.
## $currentPeriodEnd (Date) - The date of the next charge.

stay-subscribed-next-charge-with-tax = Din nästa debitering är { $nextInvoiceTotal } + { $taxDue } skatt den { $currentPeriodEnd }.
stay-subscribed-next-charge-no-tax = Din nästa debitering är { $nextInvoiceTotal } den { $currentPeriodEnd }.

## $billOnDate (Date) - The billing date of the current invoice (e.g., September 8, 2025)
## $creditApplied (Number) - The amount from account credit balance used to reduce the amount due on the invoice
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $invoiceTotal (Number) - The amount billed (excluding tax if tax does not exist). It will be formatted as currency.
## $nextBillDate (Date) - The date for the next time a charge will occur (e.g., September 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $promotionName (String) - The name of the promotion.
## $taxDue (Number) - The tax added on, not included in amount. It will be formatted as currency.

subscription-content-coupon-will-be-applied = { $promotionName } rabatt kommer att tillämpas
# • is acting as a separator between "Last bill" and the billing date.
subscription-content-last-bill = Senaste räkning • { $billedOnDate }
subscription-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } skatt
subscription-content-last-bill-no-tax = { $invoiceTotal }
subscription-content-view-invoice = Visa faktura
subscription-management-link-view-invoice-aria = Visa faktura för { $productName }
subscription-content-expires-on-expiry-date = Upphör { $date }
# • is acting as a separator between "Next bill" and the next billing date.
subscription-content-next-bill = Nästa räkning • { $billedOnDate }
subscription-content-next-bill-with-tax-1 = { $nextInvoiceTotal } + { $taxDue } skatt
subscription-content-next-bill-no-tax-1 = { $nextInvoiceTotal }
subscription-content-button-stay-subscribed = Fortsätt prenumerera
    .aria-label = Fortsätt prenumerera på { $productName }
subscription-content-button-cancel-subscription = Avbryt prenumeration
    .aria-label = Avbryt prenumeration på { $productName }
# Link to the terms and restrictions for a coupon offer.
subscription-content-link-churn-intervention-terms-apply = Villkor gäller
subscription-content-link-churn-intervention-terms-aria = Visa kupongvillkor och restriktioner

##

dialog-close = Stäng dialogrutan
button-back-to-subscriptions = Tillbaka till prenumerationer
subscription-content-cancel-action-error = Ett oväntat fel uppstod. Försök igen.
paypal-unavailable-error = { -brand-paypal } är för närvarande inte tillgänglig. Använd ett annat betalningssätt eller försök igen senare.

## Churn flow - Error page

churn-error-page-title-discount-already-applied = Rabattkod tillämpas redan
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-message-discount-already-applied = Denna rabatt tillämpades på en prenumeration på { $productName } för ditt konto. Om du fortfarande behöver hjälp, kontakta vårt supportteam.
churn-error-page-button-manage-subscriptions = Hantera prenumerationer
churn-error-page-button-contact-support = Kontakta supporten
churn-error-page-button-try-again = Försök igen
churn-error-page-title-customer-mismatch = Kupongen kan inte lösas in
churn-error-page-message-customer-mismatch = Denna kupong utfärdades för en annan prenumeration och kan endast lösas in av den ursprungliga mottagaren.
churn-error-page-button-sign-in = Logga in
churn-error-page-title-general-error = Det uppstod ett problem med att förnya din prenumeration
churn-error-page-message-general-error = Kontakta support eller försök igen.
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-button-go-to-product-page = Gå till { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-not-active = Denna rabatt är endast tillgänglig för nuvarande { $productName }-prenumeranter
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-still-active = Din prenumeration på { $productName } är fortfarande aktiv

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } dagligen
plan-price-interval-weekly = { $amount } veckovis
plan-price-interval-monthly = { $amount } månadsvis
plan-price-interval-halfyearly = { $amount } var sjätte månad
plan-price-interval-yearly = { $amount } årligen

## Component - SubscriptionTitle

next-subscription-create-title = Konfigurera din prenumeration
next-subscription-success-title = Prenumerationsbekräftelse
next-subscription-processing-title = Bekräftar prenumerationen…
next-subscription-error-title = Fel vid bekräftelse av prenumeration…
subscription-title-sub-exists = Du prenumererar redan
subscription-title-plan-change-heading = Granska din ändring
subscription-title-not-supported = Ändringen av prenumerationsplanen stöds inte
next-sub-guarantee = 30-dagars återbetalningsgaranti

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(capitalization: "uppercase") }
next-terms = Användarvillkor
next-privacy = Sekretesspolicy
terms-and-privacy-stripe-label = { -brand-mozilla } använder { -brand-name-stripe } för säker betalningshantering.
terms-and-privacy-stripe-link = { -brand-name-stripe } sekretesspolicy
terms-and-privacy-paypal-label = { -brand-mozilla } använder { -brand-paypal } för säker betalningshantering.
terms-and-privacy-paypal-link = { -brand-paypal } sekretesspolicy
terms-and-privacy-stripe-and-paypal-label = { -brand-mozilla } använder { -brand-name-stripe } och { -brand-paypal } för säker betalningshantering.

## Component - UpdatedPurchaseDetails

upgrade-purchase-details-current-plan-label = Nuvarande plan
upgrade-purchase-details-new-plan-label = Ny plan
upgrade-purchase-details-promo-code = Kampanjkod
upgrade-purchase-details-tax-label = Skatter och avgifter
# "Credit issued to account" refers to credit that will be added to the account balance that will be used toward future invoices
upgrade-purchase-details-credit-to-account = Kredit utfärdad till konto
upgrade-purchase-details-credit-will-be-applied = Kredit kommer att sättas in på ditt konto och användas för framtida fakturor.

## $productName (String) - Name of the upgraded product (e.g. Mozilla VPN)
## Daily/Weekly/Monthly/Yearly refers to the subscription interval/amount of time between billing occurrences

upgrade-purchase-details-new-plan-daily = { $productName } (dagligen)
upgrade-purchase-details-new-plan-weekly = { $productName } (veckovis)
upgrade-purchase-details-new-plan-monthly = { $productName } (månadsvis)
upgrade-purchase-details-new-plan-halfyearly = { $productName } (6 månader)
upgrade-purchase-details-new-plan-yearly = { $productName } (årligen)

## Page Metadata Information
## $productTitle (String) - The name of the product to create subscription, e.g. Mozilla VPN

# Checkout start
metadata-title-checkout-start = Köp | { $productTitle }
metadata-description-checkout-start = Ange dina betalningsuppgifter för att slutföra ditt köp.
# Checkout processing
metadata-title-checkout-processing = Behandlar | { $productTitle }
metadata-description-checkout-processing = Vänta medan vi slutför behandlingen av din betalning.
# Checkout error
metadata-title-checkout-error = Fel | { $productTitle }
metadata-description-checkout-error = Det uppstod ett fel vid bearbetning av din prenumeration. Om problemet kvarstår, vänligen kontakta supporten.
# Checkout success
metadata-title-checkout-success = Lyckad betalning | { $productTitle }
metadata-description-checkout-success = Grattis! Du har slutfört ditt köp.
# Checkout needs_input
metadata-title-checkout-needs-input = Åtgärd krävs | { $productTitle }
metadata-description-checkout-needs-input = Slutför nödvändiga åtgärder för att fortsätta med din betalning.
# Upgrade start
metadata-title-upgrade-start = Uppgradera | { $productTitle }
metadata-description-upgrade-start = Ange din betalningsinformation för att slutföra din uppgradering.
# Upgrade processing
metadata-title-upgrade-processing = Behandlar | { $productTitle }
metadata-description-upgrade-processing = Vänta medan vi slutför behandlingen av din betalning.
# Upgrade error
metadata-title-upgrade-error = Fel | { $productTitle }
metadata-description-upgrade-error = Det uppstod ett fel vid bearbetningen av din uppgradering. Om problemet kvarstår, vänligen kontakta supporten.
# Upgrade success
metadata-title-upgrade-success = Lyckad uppgradering | { $productTitle }
metadata-description-upgrade-success = Grattis! Du har slutfört din uppgradering.
# Upgrade needs_input
metadata-title-upgrade-needs-input = Åtgärd krävs | { $productTitle }
metadata-description-upgrade-needs-input = Slutför nödvändiga åtgärder för att fortsätta med din betalning.
# Default
metadata-title-default = Sidan hittades inte | { $productTitle }
metadata-description-default = Sidan du begärde hittades inte.

## Coupon Error Messages

next-coupon-error-cannot-redeem = Koden du angav kan inte lösas in — ditt konto har ett tidigare abonnemang på någon av våra tjänster.
next-coupon-error-expired = Koden du angav har upphört.
next-coupon-error-generic = Ett fel uppstod vid bearbetning av koden. Försök igen.
next-coupon-error-invalid = Koden du angav är ogiltig.
# "Limit" refers to the maximum number of times a coupon can be redeemed.
next-coupon-error-limit-reached = Koden du angav har nått sin gräns.

## Stay Subscribed Error Messages

stay-subscribed-error-expired = Erbjudandet har upphört.
stay-subscribed-error-discount-used = Rabattkoden har redan använts.
# $productTitle (String) - The name of the product
stay-subscribed-error-not-current-subscriber = Denna rabatt är endast tillgänglig för nuvarande prenumeranter på { $productTitle }.
stay-subscribed-error-still-active = Din prenumeration på { $productTitle } är fortfarande aktiv.
stay-subscribed-error-general = Det uppstod ett problem med att förnya din prenumeration.

## Manage Payment Method Error Messages

manage-payment-method-intent-error-card-declined = Din transaktion kunde inte behandlas. Kontrollera din kreditkortsinformation och försök igen.
manage-payment-method-intent-error-expired-card-error = Det ser ut som att ditt kreditkort har upphört att gälla. Prova ett annat kort.
manage-payment-method-intent-error-try-again = Hmm. Det gick inte att godkänna din betalning. Försök igen eller kontakta din kortutgivare.
manage-payment-method-intent-error-get-in-touch = Hmm. Det gick inte att godkänna din betalning. Ta kontakt med din kortutgivare.
manage-payment-method-intent-error-insufficient-funds = Det ser ut som att ditt kort inte har tillräckligt med pengar. Prova ett annat kort.
manage-payment-method-intent-error-generic = Ett oväntat fel har uppstått vid bearbetningen av din betalning. Försök igen.
manage-payment-method-tax-address-required = Vi kunde inte fastställa din faktureringsplats. Kontrollera din information om betalningsmetod och försök igen.

## $currentPeriodEnd (Date) - The date of the next charge.
## $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g. "You will save 10% on your next charge of $12.00 on December 25, 2025.", discountPercent = 10)
## $last4 (String) - The last four digits of the default payment method card.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $paymentMethod (String) - The name of the default payment method - "Google Pay", "Apple Pay", "PayPal", "Link".
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.

next-charge-with-discount-and-tax-card = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt på kortet som slutar på { $last4 } den { $currentPeriodEnd }.
next-charge-with-discount-and-tax-payment-method = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt med din betalningsmetod { $paymentMethod } den { $currentPeriodEnd }.
next-charge-next-charge-with-discount-and-tax = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt på { $currentPeriodEnd }.
next-charge-with-discount-no-tax-card = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } på kortet som slutar på { $last4 } den { $currentPeriodEnd }.
next-charge-with-discount-no-tax-payment-method = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } med din betalningsmetod { $paymentMethod } den { $currentPeriodEnd }.
next-charge-with-discount-no-tax = Du sparar { $discountPercent }% på din nästa betalning på { $nextInvoiceTotal } den { $currentPeriodEnd }.
next-charge-with-tax-card = Din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt på kortet som slutar på { $last4 } den { $currentPeriodEnd }.
next-charge-with-tax-payment-method = Din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt med din betalningsmetod { $paymentMethod } den { $currentPeriodEnd }.
next-charge-with-tax = Din nästa betalning på { $nextInvoiceTotal } + { $taxDue } skatt den { $currentPeriodEnd }.
next-charge-no-tax-card = Din nästa betalning på { $nextInvoiceTotal } på kortet som slutar på { $last4 } den { $currentPeriodEnd }.
next-charge-no-tax-payment-method = Din nästa betalning på { $nextInvoiceTotal } med din betalningsmetod { $paymentMethod } den { $currentPeriodEnd }.
next-charge-no-tax = Din nästa betalning på { $nextInvoiceTotal } den { $currentPeriodEnd }.
