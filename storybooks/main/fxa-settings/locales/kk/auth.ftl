## Non-email strings

# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-body = { $code } — сіздің { -brand-mozilla } растау кодыңыз. Оның мерзімі 5 минуттан кейін бітеді.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-short-body = { -brand-mozilla } растау коды: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-body = { $code } — сіздің { -brand-mozilla } қалпына келтіру кодыңыз. Оның мерзімі 5 минуттан кейін бітеді.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-short-body = { -brand-mozilla } коды: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-sms-body = { $code } — сіздің { -brand-mozilla } қалпына келтіру кодыңыз. Оның мерзімі 5 минуттан кейін бітеді.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-short-body = { -brand-mozilla } коды: { $code }
# Default name given to a newly added passkey, shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a passkey with this name, a number is appended (e.g. “Passkey 2”).
passkey-default-name = Рұқсат кілті
# Default name given to a newly added hardware security key (such as a USB or NFC key used to sign in), shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a key with this name, a number is appended (e.g. “Security key 2”).
passkey-default-name-security-key = Қауіпсіздік кілті
subplat-header-mozilla-logo-2 = <img data-l10n-name="subplat-mozilla-logo" alt="{ -brand-mozilla } logo">
subplat-footer-mozilla-logo-2 = <img data-l10n-name="mozilla-logo-footer" alt="{ -brand-mozilla } logo">
subplat-automated-email = Бұл автоматтандырылған эл. пошта хаты; осыны алғаныңыз қате деп ойласаңыз, еш әрекетті жасау керек емес.
subplat-privacy-notice = Жекелік ескертуі
subplat-privacy-plaintext = Жекелік ескертуі:
subplat-update-billing-plaintext = { subplat-update-billing }:
# Variables:
#  $email (String) - A user's primary email address
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subplat-explainer-specific-2 = Бұл электрондық поштаны алып отырсыз, себебі { $email } адресінде { -product-mozilla-account } бар және сіз { $productName } қызметіне тіркелгенсіз.
# Variables:
#  $email (String) - A user's primary email address
subplat-explainer-reminder-form-2 = Бұл электрондық поштаны алып отырсыз, себебі { $email } адресінде { -product-mozilla-account } бар.
subplat-explainer-multiple-2 = Бұл электрондық поштаны алып отырсыз, себебі { $email } адресінде { -product-mozilla-account } бар және сіз бірнеше өнімге жазылғансыз.
subplat-explainer-was-deleted-2 = Бұл электрондық поштаны алып отырсыз, себебі { $email } адресі { -product-mozilla-account } өніміне тіркелген.
subplat-manage-account-2 = <a data-l10n-name="subplat-account-page">Тіркелгі парағын</a> шолу арқылы өз { -product-mozilla-account } баптауларын басқарыңыз.
# Variables:
#  $accountSettingsUrl (String) - URL to Account Settings
subplat-manage-account-plaintext-2 = Тіркелгі парағын шолу арқылы өз { -product-mozilla-account } баптауларын басқарыңыз: { $accountSettingsUrl }
subplat-terms-policy = Шарттар мен бас тарту саясаты
subplat-terms-policy-plaintext = { subplat-terms-policy }:
subplat-cancel = Жазылудан бас тарту
subplat-cancel-plaintext = { subplat-cancel }:
subplat-reactivate = Жазылуды қайта белсендіру
subplat-reactivate-plaintext = { subplat-reactivate }:
subplat-update-billing = Төлем ақпаратын жаңарту
subplat-privacy-policy = { -brand-mozilla } жекелік саясаты
subplat-privacy-policy-2 = { -product-mozilla-accounts(capitalization: "uppercase") } жекелік ескертуі
subplat-privacy-policy-plaintext = { subplat-privacy-policy }:
subplat-privacy-policy-plaintext-2 = { subplat-privacy-policy-2 }:
subplat-moz-terms = { -product-mozilla-accounts(capitalization: "uppercase") } Қолдану Шарттары
subplat-moz-terms-plaintext = { subplat-moz-terms }:
subplat-legal = Құқықтық ақпарат
subplat-legal-plaintext = { subplat-legal }:
subplat-privacy = Жекелік
subplat-privacy-website-plaintext = { subplat-privacy }:
cancellationSurvey = Осы <a data-l10n-name="cancellationSurveyUrl">қысқа сауалнамаға</a> қатысу арқылы қызметтерімізді жақсартуға көмектесіңіз.
# After the colon, there's a link to https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21
cancellationSurvey-plaintext = Осы қысқа сауалнамаға қатысу арқылы қызметтерімізді жақсартуға көмектесіңіз:
payment-details = Төлем мәліметтері:
# Variables:
#  $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
payment-plan-invoice-number = Шот нөмірі: { $invoiceNumber }
# Variables:
#  $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
payment-plan-charged = Төлем: { $invoiceDateOnly } күні { $invoiceTotal }
# Variables
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
payment-plan-next-invoice = Келесі шот: { $nextInvoiceDateOnly }

## $paymentProviderName (String) - The brand name of the payment method, e.g. PayPal, Apple Pay, Google Pay, Link

payment-method-payment-provider = <b>Төлем әдісі:</b> { $paymentProviderName }
payment-method-payment-provider-plaintext = Төлем әдісі: { $paymentProviderName }

## This string displays when the type of credit card is known
## https://stripe.com/docs/payments/cards/supported-card-brands
## Variables:
##  $cardName (String) - The brand name of the credit card, e.g. American Express
##  $lastFour (String) - The last four digits of the credit card, e.g. 5309

payment-provider-card-name-ending-in-plaintext = Төлем әдісі: { $lastFour } сандармен аяқталатын { $cardName } картасы
payment-provider-card-ending-in-plaintext = Төлем әдісі: { $lastFour } сандармен аяқталатын карта
payment-provider-card-ending-in = <b>Төлем әдісі:</b> { $lastFour } сандармен аяқталатын карта
payment-provider-card-ending-in-card-name = <b>Төлем әдісі:</b> { $lastFour } сандармен аяқталатын { $cardName }
subscription-charges-invoice-summary = Шот қорытындысы

## $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
## $invoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025

subscription-charges-invoice-number = <b>Шот нөмірі:</b> { $invoiceNumber }
subscription-charges-invoice-number-plaintext = Шот нөмірі: { $invoiceNumber }
subscription-charges-invoice-date = <b>Күні:</b> { $invoiceDateOnly }
subscription-charges-invoice-date-plaintext = Күні: { $invoiceDateOnly }
subscription-charges-prorated-price = Пропорционалды баға
# $remainingAmountTotal (String) - The prorated amount of the subscription invoice, including currency, e.g. $4.00
subscription-charges-prorated-price-plaintext = Пропорционалды баға: { $remainingAmountTotal }
subscription-charges-list-price = Прейскурант бойынша бағасы
# $offeringPrice (String) - The list price of the subscription offering, including currency, e.g. $10.00
subscription-charges-list-price-plaintext = Прейскурант бойынша бағасы: { $offeringPrice }
subscription-charges-credit-from-unused-time = Пайдаланылмаған уақыттан алынған несие
# $unusedAmountTotal (String) - The credit amount from unused time of the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-from-unused-time-plaintext = Пайдаланылмаған уақыттан алынған несие: { $unusedAmountTotal }
subscription-charges-subtotal = <b>Аралық сома</b>
# $invoiceSubtotal (String) - The amount, before discount, of the subscription invoice, including currency, e.g. $10.00
subscriptionFirstInvoiceDiscount-content-subtotal = Аралық сома: { $invoiceSubtotal }

## $invoiceDiscountAmount (String) - The amount of the discount of the subscription invoice, including currency, e.g. $2.00
## $discountDuration - The duration of the discount in number of months, e.g. "3" if the discount is 3-months

subscription-charges-one-time-discount = Бір реттік жеңілдік
subscription-charges-one-time-discount-plaintext = Бір реттік жеңілдік: { $invoiceDiscountAmount }
subscription-charges-repeating-discount =
    { $discountDuration ->
        [one] { $discountDuration }-айлық жеңілдік
       *[other] { $discountDuration }-айлық жеңілдік
    }
subscription-charges-repeating-discount-plaintext =
    { $discountDuration ->
        [one] { $discountDuration }-айлық жеңілдік: -{ $invoiceDiscountAmount }
       *[other] { $discountDuration }-айлық жеңілдік: -{ $invoiceDiscountAmount }
    }
subscription-charges-discount = Жеңілдік
subscription-charges-discount-plaintext = Жеңілдік: { $invoiceDiscountAmount }
subscription-charges-taxes = Салықтар мен алымдар
# $invoiceTaxAmount (String) - The amount of the tax of the subscription invoice, including currency, e.g. $2.00
subscriptionCharges-content-tax-plaintext = Салықтар мен алымдар: { $invoiceTaxAmount }
subscription-charges-total = <b>Жалпы</b>
# $invoiceTotal (String) - The total amount of the subscription invoice, including currency, e.g. $10.00
subscription-charges-total-plaintext = Жалпы: { $invoiceTotal }
subscription-charges-credit-applied = Несие қолданылды
# $creditApplied (String) - The amount of credit applied to the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-applied-plaintext = Несие қолданылды: { $creditApplied }
subscription-charges-amount-paid = <b>Төленген сома</b>
# $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied, including currency, e.g. $8.00
subscription-charges-amount-paid-plaintext = Төленген сома: { $invoiceAmountDue }
# $creditReceived (String) - The amount, after discount, of the subscription invoice, including currency, e.g. $8.00
subscription-charges-credit-received = Сіз болашақ шоттарыңызға қолданылатын { $creditReceived } шот несиесін алдыңыз.

##

subscriptionSupport = Жазылуыңыз туралы сұрақтарыңыз бар ма? Біздің <a data-l10n-name="subscriptionSupportUrl">қолдау тобы</a> сізге көмектесе алады.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupport-plaintext = Жазылуыңыз туралы сұрақтарыңыз бар ма? Біздің қолдау тобы сізге көмектесе алады:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSupportContact = { $productName } қызметіне жазылғаныңыз үшін рақмет. Жазылуыңыз туралы сұрақтарыңыз болса немесе { $productName } туралы қосымша ақпарат қажет болса, <a data-l10n-name="subscriptionSupportUrl">бізге хабарласыңыз</a>
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupportContact-plaintext = { $productName } қызметіне жазылғаныңыз үшін рақмет. Жазылуыңыз туралы сұрақтарыңыз болса немесе { $productName } туралы қосымша ақпарат қажет болса, бізге хабарласыңыз
subscription-support-get-help = Жазылымыңыз бойынша көмек алу
subscription-support-manage-your-subscription = <a data-l10n-name="manageSubscriptionUrl">Жазылымыңызды басқарыңыз</a>
# After the colon, there's a link to https://payments.firefox.com/subscriptions
subscription-support-manage-your-subscription-plaintext = Жазылымыңызды басқарыңыз:
subscription-support-contact-support = <a data-l10n-name="subscriptionSupportUrl">Қолдау қызметіне хабарласу</a>
# After the colon, there's a link to https://support.mozilla.com/products
subscription-support-contact-support-plaintext = Қолдау қызметіне хабарласу
subscriptionUpdateBillingEnsure = Төлем әдісіңіз бен шот ақпаратыңыздың ескірмегеніне <a data-l10n-name="updateBillingUrl">осы жерде</a> көз жеткізе аласыз.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingEnsure-plaintext = Төлем әдісіңіз бен шот ақпаратыңыздың ескірмегеніне осы жерде көз жеткізе аласыз:
subscriptionUpdateBillingTry = Төлеміңізді келесі бірнеше күнде қайталап көреміз, бірақ сізге <a data-l10n-name="updateBillingUrl">төлем ақпаратын жаңарту</a> арқылы оны түзетуге көмектесу қажет болуы мүмкін.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingTry-plaintext = Төлеміңізді келесі бірнеше күнде қайталап көреміз, бірақ сізге төлем ақпаратын жаңарту арқылы оны түзетуге көмектесу қажет болуы мүмкін:
subscriptionUpdatePayment = Қызметіңіздің үзілуіне жол бермеу үшін, мүмкіндігінше тезірек <a data-l10n-name="updateBillingUrl">төлем ақпаратыңызды жаңартыңыз</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdatePayment-plaintext = Қызметіңіздің үзілуіне жол бермеу үшін, мүмкіндігінше тезірек төлем ақпаратыңызды жаңартыңыз:
view-invoice-link-action = Шотты қарау
# Variables:
#  $invoiceLink (String) - The link to the invoice
# After the colon, there's a link to https://pay.stripe.com/
view-invoice-plaintext = Шот-фактураны қарау: { $invoiceLink }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-subject = { $productName } ішіне қош келдіңіз
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-title = { $productName } ішіне қош келдіңіз
downloadSubscription-content-2 = Жазылуыңыздағы барлық мүмкіндіктерді пайдалануды бастайық:
downloadSubscription-link-action-2 = Бастау
fraudulentAccountDeletion-subject-2 = Сіздің { -product-mozilla-account } өшірілді
fraudulentAccountDeletion-title = Сіздің тіркелгіңіз өшірілді
fraudulentAccountDeletion-content-part1-v2 = { -product-mozilla-account } жуырда жасалды және осы эл. пошта адресі арқылы жазылым ақысы алынды. Барлық жаңа тіркелгілермен сияқты, алдымен осы эл. пошта адресін растау арқылы тіркелгіңізді растауыңызды сұрадық.
fraudulentAccountDeletion-content-part2-v2 = Қазіргі уақытта біз тіркелгінің ешқашан расталмағанын көріп отырмыз. Бұл қадам аяқталмағандықтан, бұл рұқсат етілген жазылу болғанына сенімді емеспіз. Нәтижесінде, осы эл. пошта адресіне тіркелген { -product-mozilla-account } өшірілді және барлық төлемдер қайтарылып, жазылуыңыздан бас тартылды.
fraudulentAccountDeletion-contact = Сұрақтарыңыз болса, біздің <a data-l10n-name="mozillaSupportUrl">қолдау көрсету тобымызға</a> хабарласыңыз.
# Variables:
#  $mozillaSupportUrl (String) - Link to https://support.mozilla.org
fraudulentAccountDeletion-contact-plaintext = Сұрақтарыңыз болса, біздің қолдау көрсету тобымызға хабарласыңыз: { $mozillaSupportUrl }
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-subject = Сіздің { $productName } тегін сынақ нұсқаңыз жақында аяқталады
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-greeting = Құрметті { $productName } пайдаланушысы,
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the free trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-trial-ending = Сіздің тегін сынақ мерзімі <strong>{ $serviceLastActiveDateOnly }</strong> күні аяқталады деп жоспарланған.
freeTrialEndingReminder-content-trial-ending-plaintext = Сіздің тегін сынақ мерзімі { $serviceLastActiveDateOnly } күні аяқталады деп жоспарланған.
# Variables:
#   $invoiceTotal (String) - The total amount that will be charged, e.g. $9.99
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
freeTrialEndingReminder-content-auto-charge = Егер оған дейін бас тартпасаңыз, жазылымыңыз автоматты түрде басталады және біз <strong>{ $serviceLastActiveDateOnly }</strong> күні тіркелгіңіздегі төлем әдісінен <strong>{ $invoiceTotal }</strong> сомасын ұстап қаламыз.
freeTrialEndingReminder-content-auto-charge-plaintext = Егер оған дейін бас тартпасаңыз, жазылымыңыз автоматты түрде басталады және біз { $serviceLastActiveDateOnly } күні тіркелгіңіздегі төлем әдісінен { $invoiceTotal } сомасын ұстап қаламыз.
freeTrialEndingReminder-content-charge-heading = Төлем мәліметтері
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $invoiceSubtotal (String) - The subtotal amount of the subscription, e.g. $12.99
freeTrialEndingReminder-content-charge-subscription = { $productName } жазылымы: { $invoiceSubtotal }
freeTrialEndingReminder-content-charge-subscription-2 = { $productName } жазылымы
# Variables:
#   $invoiceDiscountAmount (String) - The discount amount, as a negative number, e.g. -$3.00
freeTrialEndingReminder-content-charge-discount = Жеңілдік: { $invoiceDiscountAmount }
freeTrialEndingReminder-content-charge-discount-2 = Жеңілдік
# Variables:
#   $invoiceTaxAmount (String) - The tax amount, e.g. $1.20
freeTrialEndingReminder-content-charge-tax = Салық: { $invoiceTaxAmount }
freeTrialEndingReminder-content-charge-tax-2 = Салық
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
#   $invoiceTotal (String) - The total amount due, e.g. $9.99
freeTrialEndingReminder-content-charge-total = { $serviceLastActiveDateOnly } күні төленуі тиіс жалпы сома: { $invoiceTotal }
freeTrialEndingReminder-content-charge-total-2 = { $serviceLastActiveDateOnly } күнгі сома
freeTrialEndingReminder-content-account-link = Төлем әдісі мен тіркелгі ақпаратын <a data-l10n-name="freeTrialEndingReminder-update-billing">осы жерден</a> қарап шығуға немесе жаңартуға болады.
freeTrialEndingReminder-content-account-link-plaintext = Төлем әдісі мен тіркелгі ақпаратын мына жерден қарап шығуға немесе жаңартуға болады:
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-cancel-link = Төлем алынбауы үшін, <strong>{ $serviceLastActiveDateOnly }</strong> мерзіміне дейін бас тартыңыз: <a data-l10n-name="freeTrialEndingReminder-cancel-subscription">Жазылымды болдырмау</a>
freeTrialEndingReminder-content-cancel-link-plaintext = Төлем алынбауы үшін, { $serviceLastActiveDateOnly } мерзіміне дейін бас тартыңыз:
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-thanks = { $productName } қолданып көргеніңіз үшін рақмет. Сынақ нұсқасы немесе жазылым туралы сұрақтарыңыз болса, <a data-l10n-name="freeTrialEndingReminder-contact-support">бізге хабарласыңыз</a>.
freeTrialEndingReminder-content-thanks-plaintext = { $productName } қолданып көргеніңіз үшін рақмет. Сынақ нұсқасы немесе жазылым туралы сұрақтарыңыз болса, бізбен хабарласыңыз.
freeTrialEndingReminder-content-closing = Құрметпен,
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-signature = { $productName } командасы
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
freeTrialEndingReminder-content-support-plaintext = Бізбен хабарласу: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionAccountDeletion-subject = Сіздің { $productName } жазылуыңыз тоқтатылды
subscriptionAccountDeletion-title = Кеткеніңізге өкінеміз
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $invoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
subscriptionAccountDeletion-content-cancelled-2 = Сіз жақында { -product-mozilla-account } тіркелгіңізді өшірдіңіз. Нәтижесінде { $productName } жазылуыңызды тоқтаттық. Соңғы { $invoiceTotal } төлеміңіз { $invoiceDateOnly } күні төленді.
subscriptionAccountReminderFirst-subject = Еске салғыш: тіркелгіңізді баптауды аяқтаңыз
subscriptionAccountReminderFirst-title = Жазылуыңызға әлі қол жеткізе алмайсыз
subscriptionAccountReminderFirst-content-info-3 = Бірнеше күн бұрын сіз { -product-mozilla-account } тіркелгісін жасадыңыз, бірақ оны ешқашан растамадыңыз. Жаңа жазылуды пайдалана алуыңыз үшін тіркелгіңізді баптауды аяқтайсыз деп үміттенеміз.
subscriptionAccountReminderFirst-content-select-2 = Жаңа парольді орнату және тіркелгіңізді растауды аяқтау үшін "Парольді жасау" опциясын таңдаңыз.
subscriptionAccountReminderFirst-action = Парольді жасау
subscriptionAccountReminderFirst-action-plaintext = { subscriptionAccountReminderFirst-action }:
subscriptionAccountReminderSecond-subject = Соңғы ескерту: тіркелгіңізді баптаңыз
subscriptionAccountReminderSecond-title-2 = { -brand-mozilla } ішіне қош келдіңіз!
subscriptionAccountReminderSecond-content-info-3 = Бірнеше күн бұрын сіз { -product-mozilla-account } тіркелгісін жасадыңыз, бірақ оны ешқашан растамадыңыз. Жаңа жазылуды пайдалана алуыңыз үшін тіркелгіңізді баптауды аяқтайсыз деп үміттенеміз.
subscriptionAccountReminderSecond-content-select-2 = Жаңа парольді орнату және тіркелгіңізді растауды аяқтау үшін "Парольді жасау" опциясын таңдаңыз.
subscriptionAccountReminderSecond-action = Парольді жасау
subscriptionAccountReminderSecond-action-plaintext = { subscriptionAccountReminderSecond-action }:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-subject = Сіздің { $productName } жазылуыңыз тоқтатылды
subscriptionCancellation-title = Кеткеніңізге өкінеміз

## Variables
##   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
##   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
##   $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016

subscriptionCancellation-content-2 = Біз сіздің { $productName } жазылуыңызды тоқтаттық. { $invoiceTotal } соңғы төлеміңіз { $invoiceDateOnly } күні төленді.
subscriptionCancellation-outstanding-content-2 = Біз сіздің { $productName } жазылуыңызды тоқтаттық. { $invoiceTotal } соңғы төлеміңіз { $invoiceDateOnly } күні төленеді.
# Variables
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionCancellation-content-continue = Сіздің қызмет көрсету ағымдағы төлем кезеңіңіздің соңына дейін жалғасады, яғни { $serviceLastActiveDateOnly } дейін.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-freeTrial-subject = { $productName } тегін сынақ мерзімінен бас тартылды
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $trialEndDateOnly (String) - The date when the free trial ends, e.g. 01/20/2016
subscriptionCancellation-freeTrial-content = { $productName } қызметінің тегін сынақ мерзімінен бас тартылды. Оған қолжетімділігіңіз { $trialEndDateOnly } күні аяқталады. Сізден ешқандай ақы алынбайды.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-subject = Сіз { $productName } өніміне ауыстыңыз
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-switch = Сіз { $productNameOld } өнімінен { $productName } өніміне сәтті ауыстыңыз.
# Variables:
# $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
# $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
# $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
# $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
# $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00
subscriptionDowngrade-content-charge-info = Келесі шотыңыздан бастап төлеміңіз әр { $productPaymentCycleOld } сайын { $paymentAmountOld } болса, әр { $productPaymentCycleNew } сайын { $paymentAmountNew } болып өзгереді. Сол кезде сізге осы { $productPaymentCycleOld } қалған бөлігі үшін азырақ төлемді сипаттау үшін { $paymentProrated } бір реттік бонус беріледі.
# Variables:
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-install = { $productName } пайдалану үшін жаңа бағдарламалық қамтаманы орнату керек болса, жүктеп алу нұсқаулары бар бөлек электрондық хат аласыз.
subscriptionDowngrade-content-auto-renew = Бас тартуды таңдамасаңыз, жазылуыңыз әрбір есеп айырысу кезеңінде автоматты түрде жаңартылады.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionEndingReminder-subject = Сіздің { $productName } жазылымыңыздың мерзімі жуырда аяқталады
subscriptionEndingReminder-title = Сіздің { $productName } жазылымыңыздың мерзімі жуырда аяқталады
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionEndingReminder-content-line1 = Сіздің { $productName } қызметіне қол жеткізу мүмкіндігіңіз <strong>{ $serviceLastActiveDateOnly }</strong> күні аяқталады.
subscriptionEndingReminder-content-line2-v2 = Егер { $productName } қызметін пайдалануды жалғастырғыңыз келсе, жазылымды <strong>{ $serviceLastActiveDateOnly }</strong> күніне дейін <a data-l10n-name="subscriptionEndingReminder-subscription-management">Жазылымды басқару</a> бөлімінде ұзарта аласыз. Көмек қажет болса, <a data-l10n-name="subscriptionEndingReminder-contact-support">қолдау көрсету тобына хабарласыңыз</a>.
subscriptionEndingReminder-content-line1-plaintext = Сіздің { $productName } қызметіне қол жеткізу мүмкіндігіңіз { $serviceLastActiveDateOnly } күні аяқталады.
subscriptionEndingReminder-content-line2-plaintext-v2 = Егер { $productName } қызметін пайдалануды жалғастырғыңыз келсе, жазылымды { $serviceLastActiveDateOnly } күніне дейін Жазылымды басқару бөлімінде ұзарта аласыз. Көмек қажет болса, қолдау көрсету тобына хабарласыңыз.
subscriptionEndingReminder-content-closing = Құрметті жазылушы болғаныңыз үшін рақмет!
subscriptionEndingReminder-churn-title = Кіру мүмкіндігін сақтап қалғыңыз келе ме?
subscriptionEndingReminder-churn-terms = <a data-l10n-name="subscriptionEndingReminder-churn-terms">Шектеулі шарттар мен ережелер іске асады</a>
# Variables:
#  $churnTermsUrlWithUtm (String) - URL to the terms and restrictions page applied to this promotion
subscriptionEndingReminder-churn-terms-plaintext = Шектеулі шарттар мен ережелер іске асады: { $churnTermsUrlWithUtm }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
subscriptionEndingReminder-content-support-plaintext = Қолдау көрсету тобына хабарласыңыз: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-subject = Сіздің { $productName } жазылуыңыз тоқтатылды
subscriptionFailedPaymentsCancellation-title = Сіздің жазылуыңыз тоқтатылды
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-content = Бірнеше төлем әрекеті сәтсіз аяқталатындықтан, сіздің { $productName } жазылуыңызды тоқтаттық. Қайта қол жеткізу үшін, жаңартылған төлем әдісімен жаңа жазылуды бастаңыз.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-subject = { $productName } төлемі расталды
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-title = { $productName } қызметіне жазылғаныңыз үшін рахмет
subscriptionFirstInvoice-content-processing = Сіздің төлеміңіз қазір өңделуде және оған төрт жұмыс күні кетуі мүмкін.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-content-install-2 = Сіз { $productName } пайдалануды қалай бастау керектігі туралы бөлек электрондық хат аласыз.
subscriptionFirstInvoice-content-auto-renew = Бас тартуды таңдамасаңыз, жазылуыңыз әрбір есеп айырысу кезеңінде автоматты түрде жаңартылады.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionFirstInvoice-content-your-next-invoice = Келесі шотыңыз { $nextInvoiceDateOnly } күні шығарылады.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-subject-2 = { $productName } үшін төлем әдісінің мерзімі бітті немесе жақында аяқталады
subscriptionPaymentExpired-title-2 = Сіздің төлем әдісіңіздің мерзімі бітті немесе аяқталуға жақын
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-content-2 = { $productName } үшін пайдаланып жатқан төлем әдісінің мерзімі біткен немесе мерзімі аяқталуға жақын.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-subject = { $productName } төлемі сәтсіз аяқталды
subscriptionPaymentFailed-title = Кешіріңіз, төлеміңізге қатысты мәселе орын алды
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-content-problem = { $productName } үшін соңғы төлеміңізге қатысты мәселе орын алды.
subscriptionPaymentFailed-content-outdated-1 = Төлем әдісіңіздің мерзімі өтіп кеткен немесе ағымдағы төлем әдісіңіз ескірген болуы мүмкін.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-subject = { $productName } үшін төлем ақпаратын жаңарту қажет
subscriptionPaymentProviderCancelled-title = Кешіріңіз, төлем әдісіңізге қатысты мәселе орын алды
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-content-detect = { $productName } үшін төлем әдісіңізге қатысты мәселе анықталды.
subscriptionPaymentProviderCancelled-content-reason-1 = Төлем әдісіңіздің мерзімі өтіп кеткен немесе ағымдағы төлем әдісіңіз ескірген болуы мүмкін.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-subject-2 = Сіздің { $productName } жазылымыңыз қайта белсендірілді
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-subject = Сіздің { $productName } тегін сынақ мерзіміңіз қайта белсендірілді
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-title = { $productName } жазылуын қайта белсендіргеніңіз үшін рақмет!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-title = { $productName } тегін сынақ мерзімін қайта белсендіргеніңіз үшін рақмет!
# Variables:
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 2016/01/20
subscriptionReactivation-content = Төлем цикліңіз бен төлеміңіз өзгеріссіз қалады. Келесі төлеміңіз { $nextInvoiceDateOnly } күні { $invoiceTotal } болады. Бас тартуды таңдамасаңыз, жазылуыңыз әрбір есеп айырысу кезеңінде автоматты түрде жаңартылады.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-subject = { $productName } автоматты жаңарту туралы хабарлама
subscriptionRenewalReminder-title = Сіздің жазылуыңыз жақында жаңартылады
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-greeting = Құрметті { $productName } пайдаланушысы,
# Variables
#   $reminderLength (String) - The number of days until the current subscription is set to automatically renew, e.g. 14
subscriptionRenewalReminder-content-intro = Ағымдағы жазылымыңыз { $reminderLength } күннен кейін автоматты түрде жаңартылады.
subscriptionRenewalReminder-content-discount-change = Келесі төлем шотыңызда бағаның өзгергенін көресіз: ескі жеңілдік тоқтатылып, оның орнына жаңа жеңілдік қосылды.
subscriptionRenewalReminder-content-discount-ending = Алдыңғы жеңілдік мерзімі аяқталғандықтан, жазылымыңыз стандартты бағамен жаңартылады.
# Variables
#   $invoiceTotalExcludingTax (String) - The amount of the subscription invoice before tax, including currency, e.g. $10.00
#   $invoiceTax (String) - The tax amount of the subscription invoice, including currency, e.g. $1.29
subscriptionRenewalReminder-content-charge-with-tax-day = Сол уақытта { -brand-mozilla } сіздің күнделікті жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
subscriptionRenewalReminder-content-charge-with-tax-week = Сол уақытта { -brand-mozilla } сіздің апта сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
subscriptionRenewalReminder-content-charge-with-tax-month = Сол уақытта { -brand-mozilla } сіздің ай сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
subscriptionRenewalReminder-content-charge-with-tax-halfyear = Сол уақытта { -brand-mozilla } сіздің алты ай сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
subscriptionRenewalReminder-content-charge-with-tax-year = Сол уақытта { -brand-mozilla } сіздің жыл сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
subscriptionRenewalReminder-content-charge-with-tax-default = Сол уақытта { -brand-mozilla } сіздің жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotalExcludingTax } + { $invoiceTax } салық мөлшерінде төлем алынады.
# Variables
#   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
subscriptionRenewalReminder-content-charge-invoice-total-day = Сол уақытта { -brand-mozilla } сіздің күнделікті жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-charge-invoice-total-week = Сол уақытта { -brand-mozilla } сіздің апта сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-charge-invoice-total-month = Сол уақытта { -brand-mozilla } сіздің ай сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-charge-invoice-total-halfyear = Сол уақытта { -brand-mozilla } сіздің алты ай сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-charge-invoice-total-year = Сол уақытта { -brand-mozilla } сіздің жыл сайынғы жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-charge-invoice-total-default = Сол уақытта { -brand-mozilla } сіздің жазылымыңызды жаңартады және шотыңыздағы төлем әдісінен { $invoiceTotal } төлем алынады.
subscriptionRenewalReminder-content-closing = Құрметпен,
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-signature = { $productName } командасы
subscriptionReplaced-subject = Жазылымыңыз жаңартудың бөлігі ретінде жаңартылды
subscriptionReplaced-title = Жазылымыңыз жаңартылды
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReplaced-content-replaced = Сіздің жеке { $productName } жазылымыңыз ауыстырылды және енді жаңа пакетіңізге қосылды.
subscriptionReplaced-content-credit = Алдыңғы жазылымыңыздан қалған пайдаланылмаған уақыт үшін сізге несие беріледі. Бұл несие тіркелгіңізге автоматты түрде қосылады және алдағы төлемдерге жұмсалады.
subscriptionReplaced-content-no-action = Сіздің тарапыңыздан ешқандай әрекет қажет емес.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-subject = { $productName } төлемі алынды
subscriptionSubsequentInvoice-title = Жазылушы болғаныңыз үшін рахмет!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-content-received = { $productName }үшін соңғы төлеміңізді алдық.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionSubsequentInvoice-content-your-next-invoice = Келесі шотыңыз { $nextInvoiceDateOnly } күні шығарылады.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-subject = Сіз { $productName } нұсқасына жаңартылдыңыз
subscriptionUpgrade-title = Жаңартылғаныңыз үшін рахмет!
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-upgrade-info-2 = Сіз { $productName } нұсқасына сәтті жаңартылдыңыз

## Variables:
## $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
## $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
## $paymentTaxOld (String) - The tax amount of the previous subscription payment, including currency, e.g. $1.00
## $paymentTaxNew (String) - The tax amount of the new subscription payment, including currency, e.g. $1.00
## $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
## $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
## $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied
## $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00

subscriptionUpgrade-content-charge-prorated-1 = Осы төлем кезеңінің қалған бөлігінде жазылымыңыздың жоғарылау бағасына жеткізу үшін сізден бір реттік { $invoiceAmountDue } төлем алынды ({ $productPaymentCycleOld }).
subscriptionUpgrade-content-charge-credit = Сіз { $paymentProrated } сомасындағы шот несиесін алдыңыз.
subscriptionUpgrade-content-subscription-next-bill-change = Келесі шотыңыздан бастап жазылымыңыздың бағасы өзгереді.
subscriptionUpgrade-content-old-price-day = Бұрынғы бағам күн сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-week = Бұрынғы бағам апта сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-month = Бұрынғы бағам ай сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-halfyear = Бұрынғы бағам әр 6 ай сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-year = Бұрынғы бағам жыл сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-default = Бұрынғы бағам әр төлем аралығы сайын { $paymentAmountOld } болған.
subscriptionUpgrade-content-old-price-day-tax = Бұрынғы бағам әр күн сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-old-price-week-tax = Бұрынғы бағам әр апта сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-old-price-month-tax = Бұрынғы бағам әр ай сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-old-price-halfyear-tax = Бұрынғы бағам әр 6 ай сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-old-price-year-tax = Бұрынғы бағам әр жыл сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-old-price-default-tax = Бұрынғы бағам әр төлем аралығы сайын { $paymentAmountOld } + { $paymentTaxOld } салық болған.
subscriptionUpgrade-content-new-price-day = Әрі қарай сізден, жеңілдіктерді қоспағанда, әр күн сайын { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-week = Әрі қарай сізден, жеңілдіктерді қоспағанда, әр апта сайын { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-month = Әрі қарай сізден, жеңілдіктерді қоспағанда, әр ай сайын { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-halfyear = Әрі қарай сізден, жеңілдіктерді қоспағанда, әр 6 ай сайын { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-year = Әрі қарай сізден, жеңілдіктерді қоспағанда, жылына { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-default = Әрі қарай, жеңілдіктерді қоспағанда, әрбір төлем аралығы үшін сізден { $paymentAmountNew } төлем алынады.
subscriptionUpgrade-content-new-price-day-dtax = Әрі қарай сізден әр күн сайын, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-content-new-price-week-tax = Әрі қарай сізден әр апта сайын, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-content-new-price-month-tax = Әрі қарай сізден әр ай сайын, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-content-new-price-halfyear-tax = Әрі қарай сізден әрбір 6 ай сайын, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-content-new-price-year-tax = Әрі қарай сізден жыл сайын, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-content-new-price-default-tax = Әрі қарай сізден әр төлем аралығы үшін, жеңілдіктерді қоспағанда, { $paymentAmountNew } төлем + { $paymentTaxNew } салық алынады.
subscriptionUpgrade-existing = Егер сіздің қолданыстағы жазылымдарыңыздың кез келгені осы жаңартумен сәйкес келсе, біз оларды өңдеп, сізге мәліметтері бар бөлек электрондық пошта жібереміз. Егер сіздің жаңа жоспарыңызда орнатуды қажет ететін өнімдер болса, біз сізге орнату нұсқаулары бар бөлек электрондық пошта жібереміз.
subscriptionUpgrade-auto-renew = Бас тартуды таңдамасаңыз, жазылуыңыз әрбір есеп айырысу кезеңінде автоматты түрде жаңартылады.
subscriptionsPaymentExpired-subject-2 = Жазылымдарыңыздың төлем әдісінің мерзімі біткен немесе жақында аяқталады
subscriptionsPaymentExpired-title-2 = Сіздің төлем әдісіңіздің мерзімі бітті немесе аяқталуға жақын
subscriptionsPaymentExpired-content-2 = Келесі жазылымдар үшін төлем жасау үшін пайдаланып жатқан төлем әдісінің мерзімі аяқталған немесе мерзімі аяқталуға жақын.
subscriptionsPaymentProviderCancelled-subject = { -brand-mozilla } жазылулары үшін төлем ақпаратын жаңарту қажет
subscriptionsPaymentProviderCancelled-title = Кешіріңіз, төлем әдісіңізге қатысты мәселе орын алды
subscriptionsPaymentProviderCancelled-content-detected = Келесі жазылулар үшін төлем әдісіңізге қатысты мәселелер анықтадық.
subscriptionsPaymentProviderCancelled-content-payment-1 = Төлем әдісіңіздің мерзімі өтіп кеткен немесе ағымдағы төлем әдісіңіз ескірген болуы мүмкін.
