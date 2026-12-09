## Non-email strings

# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-body = { $code } ha’e ayvu rechajeyha { -brand-mozilla } mba’éva. Ijaravopáta 5 aravo’ípe.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-short-body = Ayvu rechajeyha { -brand-mozilla } mba’e: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-body = { $code } ha’e ayvu guerujeyha { -brand-mozilla } mba’e. Ijaravopáta 5 aravo’ípe.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-short-body = { -brand-mozilla } ayvu: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-sms-body = { $code } ha’e ayvu guerujeyha { -brand-mozilla } mba’e. Opáta 5 aravo’ípe.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-short-body = { -brand-mozilla } ayvu: { $code }
# Default name given to a newly added passkey, shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a passkey with this name, a number is appended (e.g. “Passkey 2”).
passkey-default-name = Ñe’ẽñemi
# Default name given to a newly added hardware security key (such as a USB or NFC key used to sign in), shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a key with this name, a number is appended (e.g. “Security key 2”).
passkey-default-name-security-key = Tekorosã mbotyha
subplat-header-mozilla-logo-2 = <img data-l10n-name="subplat-mozilla-logo" alt="{ -brand-mozilla } ra’ãnga’i">
subplat-footer-mozilla-logo-2 = <img data-l10n-name="mozilla-logo-footer" alt="{ -brand-mozilla } ra’ãnga’i">
subplat-automated-email = Kóva ñanduti veve ijeheguíva. Og̃uahẽrõ ko ñanduti veve jejavýpe, ehejareínte.
subplat-privacy-notice = Marandu’i ñemiguáva
subplat-privacy-plaintext = Ñemigua porureko:
subplat-update-billing-plaintext = { subplat-update-billing }:
# Variables:
#  $email (String) - A user's primary email address
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subplat-explainer-specific-2 = Og̃uahẽ ko ñanduti veve { $email } ereko rupi { -product-mozilla-account } ha eñemboheraguapy { $productName } peg̃uarã.
# Variables:
#  $email (String) - A user's primary email address
subplat-explainer-reminder-form-2 = Og̃uahẽ ndéve ko ñanduti veve { $email } oreko rupi { -product-mozilla-account }.
subplat-explainer-multiple-2 = Og̃uahẽ ko ñanduti veve { $email } eguereko rupi { -product-mozilla-account } mba’ete ha eñemboheraguapýre heta apopyrépe.
subplat-explainer-was-deleted-2 = Og̃uahẽ ndéve ko ñanduti veve { $email } oñemboheraguapy rupi { -product-mozilla-account }.
subplat-manage-account-2 = Eñangareko nde { -product-mozilla-account } mba’ete ñemoĩporãre eikévo nde <a data-l10n-name="subplat-account-page">mba’ete kuatiaroguépe</a>.
# Variables:
#  $accountSettingsUrl (String) - URL to Account Settings
subplat-manage-account-plaintext-2 = Eñangareko { -product-mozilla-account } ñangarekóre eikévo ne mba’ete kuatiaroguépe: { $accountSettingsUrl }
subplat-terms-policy = Ñemboguata ha jeheja porureko
subplat-terms-policy-plaintext = { subplat-terms-policy }:
subplat-cancel = Ñemboheraguapy jeheja
subplat-cancel-plaintext = { subplat-cancel }:
subplat-reactivate = Emyandyjey mboheraguapy
subplat-reactivate-plaintext = { subplat-reactivate }:
subplat-update-billing = Embohekopyahu marandu kuatiañemugua
subplat-privacy-policy = { -brand-mozilla } Ñemigua Porureko
subplat-privacy-policy-2 = { -product-mozilla-accounts(capitalization: "uppercase") } Porureko Ñemigua
subplat-privacy-policy-plaintext = { subplat-privacy-policy }:
subplat-privacy-policy-plaintext-2 = { subplat-privacy-policy-2 }
subplat-moz-terms = { -product-mozilla-accounts(capitalization: "uppercase") } Mba’eporu reko
subplat-moz-terms-plaintext = { subplat-moz-terms }:
subplat-legal = Añete
subplat-legal-plaintext = { subplat-legal }:
subplat-privacy = Ñemigua
subplat-privacy-website-plaintext = { subplat-privacy }:
cancellationSurvey = Orepytyvõna romoĩporãvévo mba’eporu ejapóvo ko <a data-l10n-name="cancellationSurveyUrl">ñeporandu mbykymi</a>.
# After the colon, there's a link to https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21
cancellationSurvey-plaintext = Orepytyvõ romoĩporãvévo ore mba’eporurã rojapóvo ko ñeporandu:
payment-details = Mba’éicha ehepyme’ẽta:
# Variables:
#  $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
payment-plan-invoice-number = Ñemuhague papapy: { $invoiceNumber }
# Variables:
#  $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
payment-plan-charged = Hepyme’ẽmbyre: { $invoiceTotal } { $invoiceDateOnly } rehegua
# Variables
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
payment-plan-next-invoice = Ñemuhague oútava: { $nextInvoiceDateOnly }

## $paymentProviderName (String) - The brand name of the payment method, e.g. PayPal, Apple Pay, Google Pay, Link

payment-method-payment-provider = <b>Jehepyme’ẽ rape:</b> { $paymentProviderName }
payment-method-payment-provider-plaintext = Jehepyme’ẽ rape: { $paymentProviderName }

## This string displays when the type of credit card is known
## https://stripe.com/docs/payments/cards/supported-card-brands
## Variables:
##  $cardName (String) - The brand name of the credit card, e.g. American Express
##  $lastFour (String) - The last four digits of the credit card, e.g. 5309

payment-provider-card-name-ending-in-plaintext = Jehepyme’ẽ rape: { $cardName } opáva { $lastFour }-pe
payment-provider-card-ending-in-plaintext = Jehepyme’ẽ rape: Kuatia’atã opáva { $lastFour }-pe
payment-provider-card-ending-in = <b>Jehepyme’ẽ rape:</b> Kuatia’atã opáva { $lastFour }-pe
payment-provider-card-ending-in-card-name = <b> Jehepyme’ẽ rape:</b> { $cardName } opáva { $lastFour }-pe
subscription-charges-invoice-summary = Ñemuhague mombykypy

## $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
## $invoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025

subscription-charges-invoice-number = <b>Ñemuhague papapy:</b> { $invoiceNumber }
subscription-charges-invoice-number-plaintext = Ñemuhague papapy: { $invoiceNumber }
subscription-charges-invoice-date = <b>Arange:</b> { $invoiceDateOnly }
subscription-charges-invoice-date-plaintext = Arange: { $invoiceDateOnly }
subscription-charges-prorated-price = Tepy mboja’opyre
# $remainingAmountTotal (String) - The prorated amount of the subscription invoice, including currency, e.g. $4.00
subscription-charges-prorated-price-plaintext = Tepy mboja’opyre: { $remainingAmountTotal }
subscription-charges-list-price = Tysýi repy
# $offeringPrice (String) - The list price of the subscription offering, including currency, e.g. $10.00
subscription-charges-list-price-plaintext = Tysýi repy: { $offeringPrice }
subscription-charges-credit-from-unused-time = Virume’ẽ aravo eiporu’ỹvare
# $unusedAmountTotal (String) - The credit amount from unused time of the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-from-unused-time-plaintext = Virume’ẽ aravo eiporu’ỹvare: { $unusedAmountTotal }
subscription-charges-subtotal = <b>Oĩmba’ỹva</b>
# $invoiceSubtotal (String) - The amount, before discount, of the subscription invoice, including currency, e.g. $10.00
subscriptionFirstInvoiceDiscount-content-subtotal = Oĩmba’ỹva: { $invoiceSubtotal }

## $invoiceDiscountAmount (String) - The amount of the discount of the subscription invoice, including currency, e.g. $2.00
## $discountDuration - The duration of the discount in number of months, e.g. "3" if the discount is 3-months

subscription-charges-one-time-discount = Tepykue mboguejy
subscription-charges-one-time-discount-plaintext = Tepykue mboguejy: { $invoiceDiscountAmount }
subscription-charges-repeating-discount =
    { $discountDuration ->
        [one] { $discountDuration } tepyguejy jasygua
       *[other] { $discountDuration } tepyguejy jasygua
    }
subscription-charges-repeating-discount-plaintext =
    { $discountDuration ->
       *[other] { $discountDuration } Tepykue mboguejy: { $invoiceDiscountAmount }
    }
subscription-charges-discount = Tepyguejy
subscription-charges-discount-plaintext = Tepyguejy: { $invoiceDiscountAmount }
subscription-charges-taxes = Impuesto ha tarifa
# $invoiceTaxAmount (String) - The amount of the tax of the subscription invoice, including currency, e.g. $2.00
subscriptionCharges-content-tax-plaintext = Impuesto ha tarifa: { $invoiceTaxAmount }
subscription-charges-total = <b>Oĩmba</b>
# $invoiceTotal (String) - The total amount of the subscription invoice, including currency, e.g. $10.00
subscription-charges-total-plaintext = Oĩmba: { $invoiceTotal }
subscription-charges-credit-applied = Virume’ẽmbyre
# $creditApplied (String) - The amount of credit applied to the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-applied-plaintext = Virume’ẽmbyre: { $creditApplied }
subscription-charges-amount-paid = <b>Mboýpa ehepyme’ẽ</b>
# $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied, including currency, e.g. $8.00
subscription-charges-amount-paid-plaintext = Mboýpa ehepyme’ẽ: { $invoiceAmountDue }
# $creditReceived (String) - The amount, after discount, of the subscription invoice, including currency, e.g. $8.00
subscription-charges-credit-received = Og̃uahẽ ndéve peteĩ crédito ne mba’ete { $creditReceived }-guápe, oñemboguapýtava kuatiañemure oútavape.

##

subscriptionSupport = ¿Porandu ne mboheraguapy rehegua? Ore <a data-l10n-name="subscriptionSupportUrl">aty pytyvõha</a> oĩ ápe nepytyvõ hag̃ua.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupport-plaintext = ¿Porandu ne ñemboheraguapýre? Ore aty pytyvõha oĩ ápe nepytyvõ hag̃ua:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSupportContact = Aguyje eñemboheraguapýre { $productName } ndive. Eporanduséramo ne ñemboheraguapýre térã eikotevẽve marandu { $productName } rehegua, ikatúpa <a data-l10n-name="subscriptionSupportUrl">eñe’ẽmi orendive</a>.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupportContact-plaintext = Aguyje eñemboheraguapýre { $productName } ndive. Eporanduséramo ne ñemboheraguapýre térã eikotevẽve marandu { $productName } rehegua, ikatúpa eñe’ẽmi orendive:
subscription-support-get-help = Eñepytyvõta ne mboheraguapy ndive
subscription-support-manage-your-subscription = <a data-l10n-name="manageSubscriptionUrl">Eñangareko ne ñemboheraguapy:</a>
# After the colon, there's a link to https://payments.firefox.com/subscriptions
subscription-support-manage-your-subscription-plaintext = Eñangareko ne ñemboheraguapy:
subscription-support-contact-support = <a data-l10n-name="subscriptionSupportUrl">Eñe’ẽ pytyvõha ndive</a>
# After the colon, there's a link to https://support.mozilla.com/products
subscription-support-contact-support-plaintext = Eñe’ẽ pytyvõha aty ndive:
subscriptionUpdateBillingEnsure = Eikuaáta mba’éichapa ehepyme’ẽta ha pe marandu ne mba’ete rehegua hekopyahúma <a data-l10n-name="updateBillingUrl">ápe</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingEnsure-plaintext = Eikuaáta mba’éichapa ehepyme’ẽta ha pe marandu ne mba’ete rehegua hekopyahúma ápe:
subscriptionUpdateBillingTry = Rohechajeýta nde jehepyme’ẽ tenondeve, hákatu oikotevẽkuaa ore pytyvõ oĩporã hag̃ua <a data-l10n-name="updateBillingUrl">embohekopyahúvo nde jehepyme’ẽ marandu</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingTry-plaintext = Rohechajeýta nde jehepyme’ẽ tenondeve, hákatu oikotevẽkuaa ore pytyvõ oĩporã hag̃ua embohekopyahúvo nde jehepyme’ẽ marandu:
subscriptionUpdatePayment = Emboykekuaa hag̃ua pe mba’eporu ñekytĩ, ikatúpiko <a data-l10n-name="updateBillingUrl">embohekopyahumi ne marandu tepyme’ẽguáva</a> pya’e porã.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdatePayment-plaintext = Emboykekuaa hag̃ua pe mba’eporu ñekytĩ, ikatúpiko embohekopyahumi ne marandu tepyme’ẽguáva pya’e porã:
view-invoice-link-action = Ehecha kuatiañemure
# Variables:
#  $invoiceLink (String) - The link to the invoice
# After the colon, there's a link to https://pay.stripe.com/
view-invoice-plaintext = Ehecha ñemuhague: { $invoiceLink }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-subject = ¡Eg̃uahẽporãite { $productName }-pe!
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-title = ¡Eg̃uahẽporãite { $productName }-pe!
downloadSubscription-content-2 = Ñañepyrũkatu jaiporu opaite tembiapoite oikéva ne ñemboheraguapýpe:
downloadSubscription-link-action-2 = Jeguata Ñepyrũ
fraudulentAccountDeletion-subject-2 = Nde { -product-mozilla-account } oñemboguéma
fraudulentAccountDeletion-title = Ne mba’ete oñemboguéma
fraudulentAccountDeletion-content-part1-v2 = Oñemoheñoiramoite { -product-mozilla-account } ha orekóta ñemboheraguapy ñanduti veve kundaharape ndive. Rojapoháicha mba’ete pyahu ndive, rojerure ndéve emoneĩ hag̃ua mba’ete emboajévo ñepyrũrã ñanduti veve kundaharape.
fraudulentAccountDeletion-content-part2-v2 = Ko’ag̃aite, rohecha pe mba’e noñemboajeihague. Kóva ndojejapói haguére, ndoroikuaaporãi ha’épa ñemboheraguapy moneĩmbyrépa. Ha upéicha rupi, { -product-mozilla-account } oñemboheraguapýva ko ñanduti veve kundaharapépe oñemboguéma ha ne ñemboheraguapy ojejokóma opaite mba’e heseguáva reheve.
fraudulentAccountDeletion-contact = Eporanduséramo, eñe’ẽ ore <a data-l10n-name="mozillaSupportUrl">aty pytyvõha ndive</a>.
# Variables:
#  $mozillaSupportUrl (String) - Link to https://support.mozilla.org
fraudulentAccountDeletion-contact-plaintext = Eporanduséramo, eñe’ẽ ore aty pytyvõha ndive: { $mozillaSupportUrl }
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-subject = Nde jeporu reigua { $productName } opátama
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-greeting = Ñemuhára { $productName } pegua,
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the free trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-trial-ending = Nde jeporu reigua ojekuaáma opaitetaha <strong>{ $serviceLastActiveDateOnly }</strong>.
freeTrialEndingReminder-content-trial-ending-plaintext = Nde jeporu reigua ojekuaáma opaitetaha { $serviceLastActiveDateOnly }.
# Variables:
#   $invoiceTotal (String) - The total amount that will be charged, e.g. $9.99
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
freeTrialEndingReminder-content-auto-charge = Nderembogue’ỹiramo upe ára ohupyty mboyve, ne ñemboheraguapy oñepyrũta ijehegui ha rehepyme’ẽtama <strong>{ $invoiceTotal }</strong> oĩmaháicha ne jehepyme’ẽrãme <strong>{ $serviceLastActiveDateOnly }</strong>-pe.
freeTrialEndingReminder-content-auto-charge-plaintext = Nderembogue’ỹiramo upe ára ohupyty mboyve, ne ñemboheraguapy oñepyrũta ijehegui ha rehepyme’ẽtama { $invoiceTotal } oĩmaháicha ne jehepyme’ẽrãme { $serviceLastActiveDateOnly }-pe.
freeTrialEndingReminder-content-charge-heading = Mba’emimi jehepyme’ẽrã
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $invoiceSubtotal (String) - The subtotal amount of the subscription, e.g. $12.99
freeTrialEndingReminder-content-charge-subscription = { $productName } mboheraguapy: { $invoiceSubtotal }
freeTrialEndingReminder-content-charge-subscription-2 = Eñemboheraguapy { $productName }-pe
# Variables:
#   $invoiceDiscountAmount (String) - The discount amount, as a negative number, e.g. -$3.00
freeTrialEndingReminder-content-charge-discount = Tepyguejy: { $invoiceDiscountAmount }
freeTrialEndingReminder-content-charge-discount-2 = Tepyguejy
# Variables:
#   $invoiceTaxAmount (String) - The tax amount, e.g. $1.20
freeTrialEndingReminder-content-charge-tax = Impuésto: { $invoiceTaxAmount }
freeTrialEndingReminder-content-charge-tax-2 = Impuésto
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
#   $invoiceTotal (String) - The total amount due, e.g. $9.99
freeTrialEndingReminder-content-charge-total = Ehepyme’ẽtava { $serviceLastActiveDateOnly }: { $invoiceTotal }
freeTrialEndingReminder-content-charge-total-2 = Edevéva guive { $serviceLastActiveDateOnly }
freeTrialEndingReminder-content-account-link = Ehechajeykuaa térã embopyahu ne jehepyme’ẽrã ha marandu ne mba’etegua <a data-l10n-name="freeTrialEndingReminder-update-billing">ko’ápe</a>.
freeTrialEndingReminder-content-account-link-plaintext = Ehechajey térã embohekopyahu mba’éicha ehepyme’ẽta ha marandu mba’ete rehegua ápe:
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-cancel-link = Ani hag̃ua ehepyme’ẽ, emboyke <strong>{ $serviceLastActiveDateOnly }</strong>: <a data-l10n-name="freeTrialEndingReminder-cancel-subscription">Emboyke ñembokuatia</a>
freeTrialEndingReminder-content-cancel-link-plaintext = Emboyke hag̃ua jehepyme’ẽ, ejoko { $serviceLastActiveDateOnly } mboyve:
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-thanks = Aguyje eiporúre { $productName }. Oimérõ ereko ñeporandu eiporu ñepyrũvare térã mboheraguapy rehegua, <a data-l10n-name="freeTrialEndingReminder-contact-support">eñe’ẽ orendive</a>.
freeTrialEndingReminder-content-thanks-plaintext = Aguyje eiporúre { $productName }. Oimérõ ereko ñeporandu nde jeporu ñepyrũ térã mboheraguapy rehegua, eñe’ẽ orendive.
freeTrialEndingReminder-content-closing = Ma’ẽag̃uíme,
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-signature = { $productName } atyguáva
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
freeTrialEndingReminder-content-support-plaintext = Eñe’ẽ orendive: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionAccountDeletion-subject = Ojejokóma ne ñemboheraguapy { $productName } pegua
subscriptionAccountDeletion-title = Ambyasy eho haguére
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $invoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
subscriptionAccountDeletion-content-cancelled-2 = Embogueramoite nde { -product-mozilla-account }. Péva rupi, romboykéma ne ñemboheraguapy { $productName }. Ñe ñehepyme’ẽ ipaháva { $invoiceTotal } pegua oñehepyme’ẽvo { $invoiceDateOnly }.
subscriptionAccountReminderFirst-subject = Mandu’arã: Embohekopyahupa ne mba’ete
subscriptionAccountReminderFirst-title = Ndereikekuaái gueteri ne ñemboheraguapýpe
subscriptionAccountReminderFirst-content-info-3 = Nda’areiete emoheñoihague { -product-mozilla-account } hákatu araka’eve neremoneĩri. Roha’ãrõ embohekóvo ne mba’ete, péichamante eiporukuaa ne ñemboheraguapy pyahúpe.
subscriptionAccountReminderFirst-content-select-2 = Eiporavo “Ñe’ẽñemi moheñói” emboheko hag̃ua ñe’ẽñemi pyahu ha péicha emoneĩ ne mba’ete.
subscriptionAccountReminderFirst-action = Emoheñói ñe’ẽñemi
subscriptionAccountReminderFirst-action-plaintext = { subscriptionAccountReminderFirst-action }:
subscriptionAccountReminderSecond-subject = Mandu’arã paha: Emboheko ne mba’ete
subscriptionAccountReminderSecond-title-2 = ¡Eg̃uahẽporã { -brand-mozilla }-pe!
subscriptionAccountReminderSecond-content-info-3 = Nda’areiete emoheñoihague { -product-mozilla-account } hákatu araka’eve neremoneĩri. Roha’ãrõ embohekóvo ne mba’ete, péichamante eiporukuaa ne ñemboheraguapy pyahúpe.
subscriptionAccountReminderSecond-content-select-2 = Eiporavo “Ñe’ẽñemi moheñói” emboheko hag̃ua ñe’ẽñemi pyahu ha péicha emoneĩ ne mba’ete.
subscriptionAccountReminderSecond-action = Emoheñói ñe’ẽñemi
subscriptionAccountReminderSecond-action-plaintext = { subscriptionAccountReminderSecond-action }:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-subject = Ojejokóma ne ñemboheraguapy { $productName } pegua
subscriptionCancellation-title = Ambyasy eho haguére

## Variables
##   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
##   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
##   $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016

subscriptionCancellation-content-2 = Roipe’a ndereraguapy { $productName }-gui. Ne ñehepyme’ẽ paha { $invoiceTotal } rehegua oñehepyme’ẽma { $invoiceDateOnly }
subscriptionCancellation-outstanding-content-2 = Roipe’a ndereraguapy { $productName }-gui. Ne ñehepyme’ẽ paha { $invoiceTotal } rehegua oñehepyme’ẽta ag̃a { $invoiceDateOnly }.
# Variables
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionCancellation-content-continue = Ne mba’eporu ohóta opa peve kuatiañemure ko’ag̃aguáva, oikótava { $serviceLastActiveDateOnly } peve.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-freeTrial-subject = Ojejokóma ne ñeha’ã reigua { $productName } rehegua
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $trialEndDateOnly (String) - The date when the free trial ends, e.g. 01/20/2016
subscriptionCancellation-freeTrial-content = Ojejokóma ne ñeha’ã reigua { $productName } rehegua. Pe jeike ijaravopáta ág̃a { $trialEndDateOnly }. Nderehepyme’ẽmo’ãi.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-subject = Eñemoambuéma { $productName }-pe
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-switch = Emoambuéma hekopete { $productNameOld } guive { $productName } peve.
# Variables:
# $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
# $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
# $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
# $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
# $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00
subscriptionDowngrade-content-charge-info = Ne ñehepyme’ẽrã ipyahúvape, iñambuéta { $paymentAmountOld }-gui { $productPaymentCycleOld } rupive { $paymentAmountNew }-pe { $productPaymentCycleNew } rupi. Upe javete, avei oñeme’ẽta ndéve jeporurã ha’etéva { $paymentProrated } guive ohehechauka hag̃ua michĩveháicha pe hembýva ko { $productPaymentCycleOld } guive.
# Variables:
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-install = Emohendátarõ peteĩ tembiaporape ipyahúva eiporu hag̃ua { $productName }, og̃uahẽ ndéve ñanduti veve ha’eño’eño mba’eichaitépa emboguejýta.
subscriptionDowngrade-content-auto-renew = Ne ñemboheraguapy ipyahúta ijeheguiete ehepyme’ẽvo eiporuva’ekue neremoneĩriramo ndete voi.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionEndingReminder-subject = Ne ñemboheraguapy { $productName } opapotaitéma
subscriptionEndingReminder-title = Ne ñemboheraguapy { $productName } opapotaitéma
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionEndingReminder-content-line1 = Nde jeike { $productName }-pe opáta <strong>{ $serviceLastActiveDateOnly }</strong>.
subscriptionEndingReminder-content-line2-v2 = Eipurusevéramo { $productName }, ikatu repyta ñemboheraguapýpe <a data-l10n-name="subscriptionEndingReminder-subscription-management">Ñemboheraguapy ñangarekorã</a>-pe <strong>{ $serviceLastActiveDateOnly }</strong> mboyve. Reikotevẽramo ñepytyvõ, <a data-l10n-name="subscriptionEndingReminder-contact-support">eñomongeta ore pytyvõhára ndive</a>.
subscriptionEndingReminder-content-line1-plaintext = Nde jeike { $productName }-pe opáta { $serviceLastActiveDateOnly }.
subscriptionEndingReminder-content-line2-plaintext-v2 = Eipurusevéramo rehóvo { $productName }, ikatu repyta mboheraguapýpe Ñemboheraguapy ñangarekohápe { $serviceLastActiveDateOnly } mboyve. Reikotevẽramo ñepytyvõ, eñe’ẽ ore pytyvõhára ndive.
subscriptionEndingReminder-content-closing = ¡Aguyje mboheraguapy guerohorypýre!
subscriptionEndingReminder-churn-title = ¿Erekomemesépa jeikeha?
subscriptionEndingReminder-churn-terms = <a data-l10n-name="subscriptionEndingReminder-churn-terms">Oguerojera aporã ha jejokopy heta’ỹva</a>
# Variables:
#  $churnTermsUrlWithUtm (String) - URL to the terms and restrictions page applied to this promotion
subscriptionEndingReminder-churn-terms-plaintext = { $churnTermsUrlWithUtm } - Aporã ha jejokopy heta’ỹva: { $churnTermsUrlWithUtm }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
subscriptionEndingReminder-content-support-plaintext = Eñe’ẽ ore aty pytyvõha ndive: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-subject = Ojejokóma ne ñemboheraguapy { $productName } pegua
subscriptionFailedPaymentsCancellation-title = Ne ñemboheraguapy ojejokóma
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-content = Romboykéma ne ñemboheraguapy { $productName } pegua ndoikói rupi heta jey jehepyme’ẽse rire. Eikekuaa jey hag̃ua, eñemboheraguapy pyahu jehepyme’ẽ hekopyahúva ndive.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-subject = { $productName } tepyme’ẽ moneĩmbyre
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-title = Aguyje eñemboheraguapýre { $productName }-pe
subscriptionFirstInvoice-content-processing = Rehepyme’ẽva oku’éma ko’ag̃aite ha ikatu imbeguemi ohupytykuaáva irundy ára oĩmbávo.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-content-install-2 = Og̃uahẽta ñanduti veve peteĩteĩ mba’éichapa eiporukuaáta { $productName }.
subscriptionFirstInvoice-content-auto-renew = Ne ñemboheraguapy ipyahúta ijeheguiete ehepyme’ẽvo eiporuva’ekue neremoneĩriramo ndete voi.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionFirstInvoice-content-your-next-invoice = Nde kuatiañemure oútava osẽta { $nextInvoiceDateOnly }.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-subject-2 = Mba’éichapa ehepyme’ẽta { $productName }-pe g̃uarã ndoikói térã potaite
subscriptionPaymentExpired-title-2 = Nde jehepyme’ẽrã opáma térã ndoikovéi potaite
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-content-2 = Nde jehepyme’ẽrã eiporúva { $productName } rehegua opáma térã ndoikovéi potaite.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-subject = Jejavy ehepyme’ẽkuévo { $productName }
subscriptionPaymentFailed-title = Rombyasy, roguereko apañuái ne ñehepyme’ẽme
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-content-problem = Rorekókuri apañuái ne ñehepyme’ẽ paha { $productName } peguápe.
subscriptionPaymentFailed-content-outdated-1 = Ikatuhína pe nde jehepyme’ẽrã ndoikovéima térã pe ehepyme’ẽha ko’ag̃aguáva ndahekopyahúi.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-subject = Marandu tepyme’ẽgua rekopyahu oikotevẽva { $productName }.
subscriptionPaymentProviderCancelled-title = Rombyasy, roguereko apañuái ne ñehepyme’ẽ rekópe
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-content-detect = Roguerekókuri apañuái ne ñehepyme’ẽ reko { $productName } peguápe.
subscriptionPaymentProviderCancelled-content-reason-1 = Ikatuhína pe nde jehepyme’ẽrã ndoikovéima térã pe ehepyme’ẽha ko’ag̃aguáva ndahekopyahúi.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-subject-2 = Ne ñemboheraguapy { $productName } eiporukuaa jeýma
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-subject = Oñemyandyjeýma nde jeporu reiguáva { $productName }
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-title = ¡Aguyje emyandyjeýre ne mboheraguapy { $productName }-pe!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-title = ¡Aguyje emyandyjey rehe nde jeporu reiguáva { $productName }!
# Variables:
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 2016/01/20
subscriptionReactivation-content = Nde ñemuhague ha jehepyme’ẽ opytáta péichante. Pe oútaba ha’éta { $invoiceTotal } { $nextInvoiceDateOnly }-pe. Ne ñemboheraguapy hekopyahúta ijehegui ohasa pukumívo ára ñemuhague rehegua ndete nderejokóiramo.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-subject = { $productName } marandu’i ñembopyahu ijeheguíva
subscriptionRenewalReminder-title = Ne ñemboheraguapy ipyahúta sapy’aitépe
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-greeting = Ñemuhára { $productName } pegua,
# Variables
#   $reminderLength (String) - The number of days until the current subscription is set to automatically renew, e.g. 14
subscriptionRenewalReminder-content-intro = Ne ñemboheraguapy ag̃agua oñemboheko hekopyahu hag̃ua ijehegui { $reminderLength } árape.
subscriptionRenewalReminder-content-discount-change = Ehepyme’ẽtahína hekoambuéva hepykue, opáma rupi hepyguejyva’ekue ymave ha ko’ág̃a oĩ jeýma peteĩ tepyguejy ipyahúva.
subscriptionRenewalReminder-content-discount-ending = Opáma rupi hepyguejyva’ekue ymave, ne ñemboheraguapýre ehepyme’ẽta opavave ojapoháicha.
# Variables
#   $invoiceTotalExcludingTax (String) - The amount of the subscription invoice before tax, including currency, e.g. $10.00
#   $invoiceTax (String) - The tax amount of the subscription invoice, including currency, e.g. $1.29
subscriptionRenewalReminder-content-charge-with-tax-day = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy aragua ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-with-tax-week = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy arapokõindygua ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-with-tax-month = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy jasygua ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-with-tax-halfyear = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy poteĩ jasygua ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-with-tax-year = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy arygua ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-with-tax-default = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy ha ehepyme’ẽta { $invoiceTotalExcludingTax } + { $invoiceTax } rehegua impuesto ehepyme’ẽháicha tapiaite nde eiporúva.
# Variables
#   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
subscriptionRenewalReminder-content-charge-invoice-total-day = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy aragua ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽmemeháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-invoice-total-week = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy arapokõindygua ha ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-invoice-total-month = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy jasygua ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽmemeháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-invoice-total-halfyear = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy poteĩ jasygua ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽmemeháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-invoice-total-year = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy arygua ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽmemeháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-charge-invoice-total-default = Upéramo, { -brand-mozilla } ombopyahúta ne ñemboheraguapy ehepyme’ẽta { $invoiceTotal } rehegua ehepyme’ẽmemeháicha tapiaite nde eiporúva.
subscriptionRenewalReminder-content-closing = Ma’ẽag̃uíme,
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-signature = { $productName } atyguáva
subscriptionReplaced-subject = Ne ñemboheraguapy hekopyahu nembohekopyahu reheguávaramo
subscriptionReplaced-title = Ne ñemboheraguapy oñembohekopyahu
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReplaced-content-replaced = Ne ñembokuatia peteĩteĩva { $productName } rehegua oñemyengovia ha ko’ág̃a oike ne mba’e’oka pyahúpe.
subscriptionReplaced-content-credit = Rehupytýta peteĩ crédito oimeraẽ aravo ndojeporúiva rehe ne ñembokuatia ymavévape. Ko crédito ojejapóta ijeheguiete nde mba’etépe ha ojeporúta umi oútavape g̃uarã.
subscriptionReplaced-content-no-action = Noikotevẽi mba’evete ndehegui.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-subject = Jehepyme’ẽ oúva { $productName }-gui
subscriptionSubsequentInvoice-title = ¡Aguyje ne mboheraguapýre!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-content-received = Og̃uahẽma ne ñehepyme’ẽ paha { $productName } rupi.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionSubsequentInvoice-content-your-next-invoice = Nde kuatiañemure oútava osẽta { $nextInvoiceDateOnly }.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-subject = Embohekopyahúma { $productName }-pe
subscriptionUpgrade-title = ¡Aguyje embohekopyahúre!
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-upgrade-info-2 = Oñembohekopyahúma { $productName } hekopete.

## Variables:
## $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
## $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
## $paymentTaxOld (String) - The tax amount of the previous subscription payment, including currency, e.g. $1.00
## $paymentTaxNew (String) - The tax amount of the new subscription payment, including currency, e.g. $1.00
## $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
## $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
## $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied
## $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00

subscriptionUpgrade-content-charge-prorated-1 = Ehepyme’ẽma peteĩ jeýnte { $invoiceAmountDue } eikuaa hag̃ua ne ñemboheraguapy repykue hepyvéva ko kuatiañemure pukukue ryepýpe ({ $productPaymentCycleOld }).
subscriptionUpgrade-content-charge-credit = Rehupyty peteĩ crédito mba’ete rehegua { $paymentProrated } repykuépe.
subscriptionUpgrade-content-subscription-next-bill-change = Nde kuatiañemure tenondeguáva, ne ñemboheraguapy repy iñambuétama.
subscriptionUpgrade-content-old-price-day = Pe tása mboyveguáva ha’e { $paymentAmountOld } aragua.
subscriptionUpgrade-content-old-price-week = Pe tása mboyveguáva ha’e { $paymentAmountOld } arapokõindygua.
subscriptionUpgrade-content-old-price-month = Pe tása mboyveguáva ha’e { $paymentAmountOld } jasygua.
subscriptionUpgrade-content-old-price-halfyear = Pe tása mboyveguáva ha’e { $paymentAmountOld } poteĩ jasygua.
subscriptionUpgrade-content-old-price-year = Pe tása mboyveguáva ha’e { $paymentAmountOld } arygua.
subscriptionUpgrade-content-old-price-default = Pe tása mboyveguáva ha’e { $paymentAmountOld } kuatiañemure memegua’ỹva.
subscriptionUpgrade-content-old-price-day-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } jehepyme’ẽ aragua.
subscriptionUpgrade-content-old-price-week-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } jehepyme’ẽ arapokõindygua.
subscriptionUpgrade-content-old-price-month-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } jehepyme’ẽ jasygua.
subscriptionUpgrade-content-old-price-halfyear-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } jehepyme’ẽ poteĩ jasygua.
subscriptionUpgrade-content-old-price-year-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } jehepyme’ẽ arygua.
subscriptionUpgrade-content-old-price-default-tax = Pe tása mboyveguáva ha’e { $paymentAmountOld } + { $paymentTaxOld } kuatiañemure memegua’ỹva.
subscriptionUpgrade-content-new-price-day = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } peteĩ árape, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-week = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } arapokõindygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-month = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } jasygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-halfyear = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } poteĩ jasygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-year = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } aryguáva, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-default = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } ñemure mbokuatia pa’ũme, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-day-dtax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } peteĩteĩ árape, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-week-tax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } arapokõindygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-month-tax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } jasygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-halfyear-tax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } poteĩ jasygua, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-year-tax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } aryguáva, oguejy’ỹre hepy.
subscriptionUpgrade-content-new-price-default-tax = Ko’águi tenondévo, oñehepyme’ẽta { $paymentAmountNew } + { $paymentTaxNew } ñemure mbokuatia pa’ũme, oguejy’ỹre hepy.
subscriptionUpgrade-existing = Oĩramo ne ñemboheraguapy ag̃agua okañy ko ñembohekopyahu ndive, roñangarekóta hese ha romondóta ndéve ñanduti veve umi mba’emimi reheve. Ne mba’epyahu orekórõ apopyre oikotevẽrõ ñemohenda, romondóta ndéve ñanduti veve orekóva mba’éichapa embohekóta.
subscriptionUpgrade-auto-renew = Ne ñemboheraguapy ipyahúta ijeheguiete ehepyme’ẽvo eiporuva’ekue neremoneĩriramo ndete voi.
subscriptionsPaymentExpired-subject-2 = Nde jehepyme’ẽrã ne mboheraguapýpe g̃uarã ndokovéitama térã potaite
subscriptionsPaymentExpired-title-2 = Nde ehepyme’ẽha opáma térã ndoikovéi potaite
subscriptionsPaymentExpired-content-2 = Nde jehepyme’ẽrã eiporúva ehepyme’ẽkuaa hag̃ua ko’ã ñemboheraguapy rehegua opáma térã ndoikovéi potaite.
subscriptionsPaymentProviderCancelled-subject = Marandu tepyme’ẽgua rekopyahu oikotevẽva { -brand-mozilla } mboheraguapýpe g̃uarã.
subscriptionsPaymentProviderCancelled-title = Rombyasy, roguereko apañuái ne ñehepyme’ẽ rekópe
subscriptionsPaymentProviderCancelled-content-detected = Rohechakuaa peteĩ apañuái ne ñehepyme’ẽ reko rehegua mboheraguapy tenondeve g̃uarãva.
subscriptionsPaymentProviderCancelled-content-payment-1 = Ikatuhína pe nde jehepyme’ẽrã ndoikovéima térã pe ehepyme’ẽha ko’ag̃aguáva ndahekopyahúi.
