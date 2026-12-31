## Non-email strings

# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-body = { $code } ਤੁਹਾਡਾ { -brand-mozilla } ਤਸਦੀਕੀਕਰਨ ਕੋਡ ਹੈ। ਇਸ ਦੀ ਮਿਆਦ 5 ਮਿੰਟਾਂ ਵਿੱਚ ਪੁੱਗ ਜਾਵੇਗੀ।
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-short-body = { -brand-mozilla } ਤਸਦੀਕੀ ਕੋਡ: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-body = { $code } ਤੁਹਾਡਾ { -brand-mozilla } ਰਿਕਵਰੀ ਕੋਡ ਹੈ। ਇਸ ਦੀ ਮਿਆਦ 5 ਮਿੰਟਾਂ ਵਿੱਚ ਪੁੱਗ ਜਾਵੇਗੀ।
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-short-body = { -brand-mozilla } ਕੋਡ: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-sms-body = { $code } ਤੁਹਾਡਾ { -brand-mozilla } ਰਿਕਵਰੀ ਕੋਡ ਹੈ। ਇਸ ਦੀ ਮਿਆਦ 5 ਮਿੰਟਾਂ ਵਿੱਚ ਪੁੱਗ ਜਾਵੇਗੀ।
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-short-body = { -brand-mozilla } ਕੋਡ: { $code }
# Default name given to a newly added passkey, shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a passkey with this name, a number is appended (e.g. “Passkey 2”).
passkey-default-name = ਪਾਸ-ਕੀ
# Default name given to a newly added hardware security key (such as a USB or NFC key used to sign in), shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a key with this name, a number is appended (e.g. “Security key 2”).
passkey-default-name-security-key = ਸੁਰੱਖਿਆ ਕੁੰਜੀ
subplat-header-mozilla-logo-2 = <img data-l10n-name="subplat-mozilla-logo" alt="{ -brand-mozilla } logo">
subplat-footer-mozilla-logo-2 = <img data-l10n-name="mozilla-logo-footer" alt="{ -brand-mozilla } logo">
subplat-automated-email = ਇਹ ਆਟੋਮੈਟਿਕ ਈਮੇਲ ਹੈ, ਜੇ ਤੁਹਾਨੂੰ ਇਹ ਗਲਤੀ ਨਾਲ ਮਿਲੀ ਹੈ ਤਾਂ ਕੋਈ ਵੀ ਕਾਰਵਾਈ ਕਰਨ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।
subplat-privacy-notice = ਪਰਦੇਦਾਰੀ ਸੂਚਨਾ
subplat-privacy-plaintext = ਪਰਦੇਦਾਰੀ ਸੂਚਨਾ:
subplat-update-billing-plaintext = { subplat-update-billing }:
# Variables:
#  $email (String) - A user's primary email address
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subplat-explainer-specific-2 = { $email } ਨਾਲ { -product-mozilla-account } ਹੋਣ ਅਤੇ ਤੁਹਾਡੇ ਵਲੋਂ { $productName } ਲਈ ਸਾਈਨ ਅੱਪ ਕੀਤਾ ਹੋਣ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇਹ ਈਮੇਲ ਆਈ ਹੈ।
# Variables:
#  $email (String) - A user's primary email address
subplat-explainer-reminder-form-2 = { $email } ਨਾਲ { -product-mozilla-account } ਹੋਣ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇਹ ਈਮੇਲ ਮਿਲੀ ਹੈ।
subplat-explainer-multiple-2 = { $email } ਨਾਲ { -product-mozilla-account } ਹੋਣ ਅਤੇ ਤੁਹਾਡੇ ਵਲੋਂ ਕਈ ਉਤਪਾਦਾਂ ਵਾਸਤੇ ਸਾਈਨ ਅੱਪ ਕੀਤਾ ਹੋਣ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇਹ ਈਮੇਲ ਆਈ ਹੈ।
subplat-explainer-was-deleted-2 = { -product-mozilla-account } ਲਈ { $email } ਰਜਿਸਟਰ ਕੀਤਾ ਹੋਣ ਕਰਕੇ ਤੁਹਾਨੂੰ ਇਹ ਈਮੇਲ ਮਿਲੀ ਹੈ।
subplat-manage-account-2 = ਆਪਣੇ <a data-l10n-name="subplat-account-page">ਖਾਤਾ ਸਫ਼ੇ</a> ਨੂੰ ਖੋਲ੍ਹ ਕੇ ਆਪਣੀਆਂ { -product-mozilla-account } ਸੈਟਿੰਗਾਂ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰੋ
# Variables:
#  $accountSettingsUrl (String) - URL to Account Settings
subplat-manage-account-plaintext-2 = ਆਪਣੇ ਖਾਤਾ ਸਫ਼ੇ ਨੂੰ ਖੋਲ੍ਹ ਕੇ ਆਪਣੀਆਂ{ -product-mozilla-account } ਸੈਟਿੰਗਾਂ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰੋ: { $accountSettingsUrl }
subplat-terms-policy = ਸ਼ਰਤਾਂ ਅਤੇ ਰੱਦ ਕਰਨ ਦੀ ਨੀਤੀ
subplat-terms-policy-plaintext = { subplat-terms-policy }:
subplat-cancel = ਮੈਂਬਰੀ ਰੱਦ ਕਰੋ
subplat-cancel-plaintext = { subplat-cancel }:
subplat-reactivate = ਮੈਂਬਰੀ ਫੇਰ ਐਕਟੀਵੇਟ ਕਰੋ
subplat-reactivate-plaintext = { subplat-reactivate }:
subplat-update-billing = ਬਿਲਿੰਗ ਜਾਣਕਾਰੀ ਨੂੰ ਅਪਡੇਟ ਕਰੋ
subplat-privacy-policy = { -brand-mozilla } ਪਰਦੇਦਾਰੀ ਨੀਤੀ
subplat-privacy-policy-2 = { -product-mozilla-accounts(capitalization: "uppercase") } ਪਰਦੇਦਾਰੀ ਸੂਚਨਾ
subplat-privacy-policy-plaintext = { subplat-privacy-policy }:
subplat-privacy-policy-plaintext-2 = { subplat-privacy-policy-2 }:
subplat-moz-terms = { -product-mozilla-accounts(capitalization: "uppercase") } ਸੇਵਾ ਦੀਆਂ ਸ਼ਰਤਾਂ
subplat-moz-terms-plaintext = { subplat-moz-terms }:
subplat-legal = ਕਨੂੰਨੀ
subplat-legal-plaintext = { subplat-legal }:
subplat-privacy = ਪਰਦੇਦਾਰੀ
subplat-privacy-website-plaintext = { subplat-privacy }:
cancellationSurvey = ਇਸ <a data-l10n-name="cancellationSurveyUrl">ਸੰਖੇਪ ਜਿਹੇ ਸਰਵੇਖਣ</a> ਨੂੰ ਪੂਰਾ ਕਰਕੇ ਸਾਨੂੰ ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ ਬੇਹਤਰ ਬਣਾਉਣ ਲਈ ਸਾਡੀ ਮਦਦ ਕਰੋ।
# After the colon, there's a link to https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21
cancellationSurvey-plaintext = ਇਹ ਛੋਟਾ ਜਿਹਾ ਸਰਵੇਖਣ ਭਰ ਕੇ ਸਾਨੂੰ ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ ਸੁਧਾਰਨ ਲਈ ਮਦਦ ਕਰੋ:
payment-details = ਭੁਗਤਾਨ ਢੰਗ:
# Variables:
#  $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
payment-plan-invoice-number = ਇਵਾਇਸ ਨੰਬਰ: { $invoiceNumber }
# Variables:
#  $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
payment-plan-charged = ਵਸੂਲੇ: { $invoiceDateOnly } ਨੂੰ { $invoiceTotal }
# Variables
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
payment-plan-next-invoice = ਅਗਲਾ ਭੁਗਤਾਨ: { $nextInvoiceDateOnly }

## $paymentProviderName (String) - The brand name of the payment method, e.g. PayPal, Apple Pay, Google Pay, Link

payment-method-payment-provider = <b>ਭੁਗਤਾਨ ਦਾ ਢੰਗ:</b> { $paymentProviderName }
payment-method-payment-provider-plaintext = ਭੁਗਤਾਨ ਦਾ ਢੰਗ: { $paymentProviderName }

## This string displays when the type of credit card is known
## https://stripe.com/docs/payments/cards/supported-card-brands
## Variables:
##  $cardName (String) - The brand name of the credit card, e.g. American Express
##  $lastFour (String) - The last four digits of the credit card, e.g. 5309

payment-provider-card-name-ending-in-plaintext = ਭੁਗਤਾਨ ਢੰਗ: { $cardName } ਆਖਰੀ ਅੰਕ { $lastFour }
payment-provider-card-ending-in-plaintext = ਭੁਗਤਾਨ ਢੰਗ: ਕਾਰਡ ਦੇ ਆਖਰੀ ਅੰਕ { $lastFour }
payment-provider-card-ending-in = <b>ਭੁਗਤਾਨ ਢੰਗ:</b> ਕਾਰਡ ਦੇ ਆਖਰੀ ਅੰਕ { $lastFour }
payment-provider-card-ending-in-card-name = <b>ਭੁਗਤਾਨ ਢੰਗ:</b> { $cardName } ਦੇ ਆਖਰੀ ਅੰਕ { $lastFour }
subscription-charges-invoice-summary = ਇਨ-ਵੌਈਸ ਦਾ ਸਾਰ

## $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
## $invoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025

subscription-charges-invoice-number = <b>ਇਨਵਾਇਸ ਨੰਬਰ:</b> { $invoiceNumber }
subscription-charges-invoice-number-plaintext = ਇਨਵਾਇਸ ਨੰਬਰ: { $invoiceNumber }
subscription-charges-invoice-date = <b>ਤਾਰੀਖ:</b> { $invoiceDateOnly }
subscription-charges-invoice-date-plaintext = ਤਾਰੀਖ: { $invoiceDateOnly }
subscription-charges-prorated-price = ਅਨੁਪਾਤ ਮੁਤਾਬਕ ਕੀਮਤ
# $remainingAmountTotal (String) - The prorated amount of the subscription invoice, including currency, e.g. $4.00
subscription-charges-prorated-price-plaintext = ਅਨੁਪਾਤ ਮੁਤਾਬਕ ਕੀਮਤ: { $remainingAmountTotal }
subscription-charges-list-price = ਸੂਚੀ ਕੀਮਤ
# $offeringPrice (String) - The list price of the subscription offering, including currency, e.g. $10.00
subscription-charges-list-price-plaintext = ਸੂਚੀ ਕੀਮਤ: { $offeringPrice }
subscription-charges-credit-from-unused-time = ਅਣਵਰਤੇ ਸਮੇਂ ਲਈ ਕਰੈਡਿਟ
# $unusedAmountTotal (String) - The credit amount from unused time of the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-from-unused-time-plaintext = ਅਣ-ਵਰਤੇ ਸਮੇਂ ਲਈ ਕਰੈਡਿਟ: { $unusedAmountTotal }
subscription-charges-subtotal = <b>ਕੁੱਲ-ਜੋੜ</b>
# $invoiceSubtotal (String) - The amount, before discount, of the subscription invoice, including currency, e.g. $10.00
subscriptionFirstInvoiceDiscount-content-subtotal = ਅਧੀਨ ਜੋੜ: { $invoiceSubtotal }

## $invoiceDiscountAmount (String) - The amount of the discount of the subscription invoice, including currency, e.g. $2.00
## $discountDuration - The duration of the discount in number of months, e.g. "3" if the discount is 3-months

subscription-charges-one-time-discount = ਇੱਕ ਵਾਰ ਦੀ ਰਿਆਇਤ
subscription-charges-one-time-discount-plaintext = ਇੱਕ ਵਾਰ ਲਈ ਛੋਟ: -{ $invoiceDiscountAmount }
subscription-charges-repeating-discount =
    { $discountDuration ->
       *[other] { $discountDuration }-ਮਹੀਨੇਵਾਰ ਛੋਟ
    }
subscription-charges-repeating-discount-plaintext =
    { $discountDuration ->
       *[other] { $discountDuration }-ਮਹੀਨੇਵਾਰ ਛੋਟ: { $invoiceDiscountAmount }
    }
subscription-charges-discount = ਰਿਆਇਤ
subscription-charges-discount-plaintext = ਰਿਆਇਤ: { $invoiceDiscountAmount }
subscription-charges-taxes = ਟੈਕਸ ਅਤੇ ਫੀਸਾਂ
# $invoiceTaxAmount (String) - The amount of the tax of the subscription invoice, including currency, e.g. $2.00
subscriptionCharges-content-tax-plaintext = ਟੈਕਸ ਅਤੇ ਫ਼ੀਸਾਂ: { $invoiceTaxAmount }
subscription-charges-total = <b>ਕੁੱਲ ਜੋੜ</b>
# $invoiceTotal (String) - The total amount of the subscription invoice, including currency, e.g. $10.00
subscription-charges-total-plaintext = ਕੁੱਲ ਜੋੜ: { $invoiceTotal }
subscription-charges-credit-applied = ਕਰੈਡਿਟ ਲਾਗੂ ਕੀਤਾ
# $creditApplied (String) - The amount of credit applied to the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-applied-plaintext = ਕਰੈਡਿਟ ਲਾਗੂ ਕੀਤਾ: { $creditApplied }
subscription-charges-amount-paid = <b>ਭੁਗਤਾਨ ਕੀਤੀ ਰਕਮ</b>
# $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied, including currency, e.g. $8.00
subscription-charges-amount-paid-plaintext = ਭੁਗਤਾਨ ਕੀਤੀ ਰਕਮ: { $invoiceAmountDue }

##

subscriptionSupport = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਬਾਰੇ ਸਵਾਲ ਹਨ? ਸਾਡੀ <a data-l10n-name="subscriptionSupportUrl">ਸਹਾਇਤਾ ਟੀਮ</a> ਤੁਹਾਡੀ ਮਦਦ ਵਾਸਤੇ ਇੱਥੇ ਮੌਜੂਦ ਹੈ।
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupport-plaintext = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਲਈ ਸਵਾਲ ਹਨ? ਸਾਡੀ ਸਹਾਇਤਾ ਟੀਮ ਤੁਹਾਡੀ ਮਦਦ ਵਾਸਤੇ ਇੱਥੇ ਮੌਜੂਦ ਹੈ:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSupportContact = { $productName } ਦੇ ਮੈਂਬਰ ਬਣਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ ਹੈ। ਜੇ ਤੁਹਾਨੂੰ ਆਪਣੀ ਮੈਂਬਰੀ ਲਈ ਕੋਈ ਸਵਾਲ ਹੋਣ ਜਾਂ { $productName } ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ ਤਾਂ <a data-l10n-name="subscriptionSupportUrl">ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ</a>।
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupportContact-plaintext = { $productName } ਦੇ ਮੈਂਬਰ ਬਣਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ ਹੈ। ਜੇ ਤੁਹਾਨੂੰ ਆਪਣੀ ਮੈਂਬਰੀ ਲਈ ਕੋਈ ਸਵਾਲ ਹੋਣ ਜਾਂ { $productName } ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ ਤਾਂ ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ।
subscription-support-get-help = ਆਪਣੀ ਮੈਂਬਰੀ ਲਈ ਮਦਦ ਲਵੋ
subscription-support-manage-your-subscription = <a data-l10n-name="manageSubscriptionUrl">ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰੋ</a>
# After the colon, there's a link to https://payments.firefox.com/subscriptions
subscription-support-manage-your-subscription-plaintext = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਦਾ ਇੰਤਜ਼ਾਮ ਕਰੋ
subscription-support-contact-support = <a data-l10n-name="subscriptionSupportUrl">ਸਹਾਇਤਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ</a>
# After the colon, there's a link to https://support.mozilla.com/products
subscription-support-contact-support-plaintext = ਸਹਿਯੋਗ ਲਈ ਸੰਪਰਕ ਕਰੋ:
subscriptionUpdateBillingEnsure = ਤੁਸੀਂ <a data-l10n-name="updateBillingUrl">ਇੱਥੇ</a> ਯਕੀਨੀ ਬਣਾ ਸਕਦੇ ਹੋ ਕਿ ਤੁਹਾਡਾ ਭੁਗਤਾਨ ਦਾ ਢੰਗ ਅਤੇ ਖਾਤਾ ਜਾਣਕਾਰੀ ਦਰੁਸਤ ਹੈ:
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingEnsure-plaintext = ਤੁਸੀਂ ਇੱਥੇ ਯਕੀਨੀ ਬਣਾ ਸਕਦੇ ਹੋ ਕਿ ਤੁਹਾਡਾ ਭੁਗਤਾਨ ਦਾ ਢੰਗ ਅਤੇ ਖਾਤਾ ਜਾਣਕਾਰੀ ਦਰੁਸਤ ਹੈ:
# Variables:
#  $invoiceLink (String) - The link to the invoice
# After the colon, there's a link to https://pay.stripe.com/
view-invoice-plaintext = ਇਨਵਾਇਸ ਵੇਖੋ: { $invoiceLink }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-subject = { $productName } ਵਲੋਂ ਜੀ ਆਇਆਂ ਨੂੰ
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-title = { $productName } ਵਲੋਂ ਜੀ ਆਇਆਂ ਨੂੰ
downloadSubscription-content-2 = ਆਓ ਤੁਹਾਡੀ ਮੈਂਬਰ ਵਿੱਚ ਸ਼ਾਮਲ ਸਭ ਫੀਚਰਾਂ ਨੂੰ ਵਰਤਣਾ ਸ਼ੁਰੂ ਕਰੀਏ:
downloadSubscription-link-action-2 = ਸ਼ੁਰੂ ਕਰੀਏ
fraudulentAccountDeletion-subject-2 = ਤੁਹਾਡਾ { -product-mozilla-account } ਹਟਾਇਆ ਗਿਆ ਸੀ
fraudulentAccountDeletion-title = ਤੁਹਾਡਾ ਖਾਤਾ ਹਟਾਇਆ ਗਿਆ ਸੀ
fraudulentAccountDeletion-contact = ਜੇ ਤੁਹਾਨੂੰ ਕੋਈ ਵੀ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਸਾਡੀ <a data-l10n-name="mozillaSupportUrl">ਸਹਿਯੋਗੀ ਟੀਮ</a> ਨਾਲ ਸੰਪਰਕ ਕਰੋ।
# Variables:
#  $mozillaSupportUrl (String) - Link to https://support.mozilla.org
fraudulentAccountDeletion-contact-plaintext = ਜੇ ਤੁਹਾਨੂੰ ਕੋਈ ਵੀ ਸਵਾਲ ਹੋਵੇ ਤਾਂ ਸਾਡੀ ਸਹਿਯੋਗੀ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰੋ: { $mozillaSupportUrl }
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-greeting = ਸਤਿਕਾਰਯੋਗ { $productName } ਗਾਹਕ,
freeTrialEndingReminder-content-charge-heading = ਖ਼ਰਚਿਆਂ ਦੇ ਵੇਰਵੇ
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $invoiceSubtotal (String) - The subtotal amount of the subscription, e.g. $12.99
freeTrialEndingReminder-content-charge-subscription = { $productName } ਮੈਂਬਰੀ: { $invoiceSubtotal }
freeTrialEndingReminder-content-charge-subscription-2 = { $productName } ਮੈਂਬਰੀ
# Variables:
#   $invoiceDiscountAmount (String) - The discount amount, as a negative number, e.g. -$3.00
freeTrialEndingReminder-content-charge-discount = ਰਿਆਇਤ: { $invoiceDiscountAmount }
freeTrialEndingReminder-content-charge-discount-2 = ਰਿਆਇਤ
# Variables:
#   $invoiceTaxAmount (String) - The tax amount, e.g. $1.20
freeTrialEndingReminder-content-charge-tax = ਟੈਕਸ: { $invoiceTaxAmount }
freeTrialEndingReminder-content-charge-tax-2 = ਟੈਕਸ
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
#   $invoiceTotal (String) - The total amount due, e.g. $9.99
freeTrialEndingReminder-content-charge-total = { $serviceLastActiveDateOnly } ਨੂੰ ਕੁੱਲ ਦੇਣਦਾਰੀ: { $invoiceTotal }
freeTrialEndingReminder-content-charge-total-2 = { $serviceLastActiveDateOnly } ਨੂੰ ਕੁੱਲ ਦੇਣਦਾਰੀ
freeTrialEndingReminder-content-closing = ਤਹਿ ਦਿਲੋਂ,
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-signature = { $productName } ਟੀਮ
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
freeTrialEndingReminder-content-support-plaintext = ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionAccountDeletion-subject = ਤੁਹਾਡੀ { $productName } ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਕੀਤਾ ਜਾ ਚੁੱਕਾ ਹੈ
subscriptionAccountDeletion-title = ਤੁਹਾਡੇ ਛੱਡਣ ਲਈ ਅਫ਼ਸੋਸ ਹੈ
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $invoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
subscriptionAccountDeletion-content-cancelled-2 = ਤੁਸੀਂ ਆਪਣੇ { -product-mozilla-account } ਨੂੰ ਹੁਣੇ ਹਟਾਇਆ ਹੈ। ਨਤੀਜੇ ਵਜੋਂ ਅਸੀਂ ਤੁਹਾਡੀ { $productName } ਮੈਂਬਰੀ ਰੱਦ ਕਰ ਦਿੱਤੀ ਹੈ। { $invoiceTotal } ਦਾ ਤੁਹਾਡਾ ਆਖਰੀ ਭੁਗਤਾਨ { $invoiceDateOnly } ਨੂੰ ਕੀਤਾ ਗਿਆ ਸੀ।
subscriptionAccountReminderFirst-subject = ਸੂਚਨਾ: ਆਪਣਾ ਖਾਤੇ ਦੇ ਸੈਟਅੱਪ ਨੂੰ ਪੂਰਾ ਕਰੋ
subscriptionAccountReminderFirst-title = ਤੁਸੀਂ ਆਪਣੀ ਮੈਂਬਰੀ ਨੂੰ ਹਾਲੇ ਵਰਤ ਨਹੀਂ ਸਕਦੇ ਹੋ
subscriptionAccountReminderFirst-content-info-3 = ਕੁਝ ਦਿਨ ਪਹਿਲਾਂ ਤੁਸੀਂ { -product-mozilla-account } ਬਣਾਇਆ ਸੀ, ਪਰ ਹਾਲੇ ਤੱਕ ਤਸਦੀਕ ਨਹੀਂ ਕੀਤਾ ਹੈ। ਸਾਨੂੰ ਆਸ ਹੈ ਕਿ ਤੁਸੀਂ ਆਪਣੇ ਖਾਤੇ ਨੂੰ ਸੈਟਅੱਪ ਕਰਨਾ ਪੂਰਾ ਕਰੋਗੇ ਤਾਂ ਕਿ ਤੁਸੀਂ ਆਪਣੀ ਨਵੀਂ ਮੈਂਬਰ ਵਰਤ ਸਕੋ।
subscriptionAccountReminderFirst-content-select-2 = ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਉਣ ਵਾਸਤੇ “ਪਾਸਵਰਡ ਬਣਾਓ” ਨੂੰ ਚੁਣੋ ਅਤੇ ਆਪਣੇ ਖਾਤੇ ਨੂੰ ਤਸਦੀਕ ਕਰਨਾ ਪੂਰਾ ਕਰੋ।ਆਪਣੇ ਬਰਾਊਜ਼ਰ ਵਿਚ
subscriptionAccountReminderFirst-action = ਪਾਸਵਰਡ ਬਣਾਓ
subscriptionAccountReminderFirst-action-plaintext = { subscriptionAccountReminderFirst-action }:
subscriptionAccountReminderSecond-subject = ਆਖਰੀ ਰਿਮਾਈਂਡਰ: ਆਪਣਾ ਖਾਤਾ ਸੈਟਅੱਪ  ਕਰੋ
subscriptionAccountReminderSecond-title-2 = { -brand-mozilla } ਵਲੋਂ ਜੀ ਆਇਆਂ ਨੂੰ!
subscriptionAccountReminderSecond-content-info-3 = ਕੁਝ ਦਿਨ ਪਹਿਲਾਂ ਤੁਸੀਂ { -product-mozilla-account } ਬਣਾਇਆ ਸੀ, ਪਰ ਹਾਲੇ ਤੱਕ ਤਸਦੀਕ ਨਹੀਂ ਕੀਤਾ ਹੈ। ਸਾਨੂੰ ਆਸ ਹੈ ਕਿ ਤੁਸੀਂ ਆਪਣੇ ਖਾਤੇ ਨੂੰ ਸੈਟਅੱਪ ਕਰਨਾ ਪੂਰਾ ਕਰੋਗੇ ਤਾਂ ਕਿ ਤੁਸੀਂ ਆਪਣੀ ਨਵੀਂ ਮੈਂਬਰ ਵਰਤ ਸਕੋ।
subscriptionAccountReminderSecond-content-select-2 = ਨਵਾਂ ਪਾਸਵਰਡ ਬਣਾਉਣ ਵਾਸਤੇ “ਪਾਸਵਰਡ ਬਣਾਓ” ਨੂੰ ਚੁਣੋ ਅਤੇ ਆਪਣੇ ਖਾਤੇ ਨੂੰ ਤਸਦੀਕ ਕਰਨਾ ਪੂਰਾ ਕਰੋ।
subscriptionAccountReminderSecond-action = ਪਾਸਵਰਡ ਬਣਾਓ
subscriptionAccountReminderSecond-action-plaintext = { subscriptionAccountReminderSecond-action }:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-subject = ਤੁਹਾਡੀ { $productName } ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਕੀਤਾ ਜਾ ਚੁੱਕਾ ਹੈ
subscriptionCancellation-title = ਤੁਹਾਡੇ ਛੱਡਣ ਲਈ ਅਫ਼ਸੋਸ ਹੈ

## Variables
##   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
##   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
##   $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016

# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-subject = ਤੁਸੀਂ { $productName } ਲਈ ਤਬਦੀਲ ਕਰ ਚੁੱਕੇ ਹੋ
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-switch = ਤੁਸੀਂ ਕਾਮਯਾਬੀ ਨਾਲ { $productNameOld } ਤੋਂ { $productName } ਲਈ ਬਦਲ ਚੁੱਕੇ ਹੋ।
subscriptionDowngrade-content-auto-renew = ਜਦ ਤੱਕ ਤੁਸੀਂ ਆਪਣੀ ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕਰਦੇ ਹੋ, ਤਦ ਤੱਕ ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਹਰ ਬਿੱਲਿੰਗ ਸਮੇਂ ਉੱਤੇ ਆਪਣੇ-ਆਪ ਨਵਿਆਈ ਜਾਵੇਗੀ।
subscriptionEndingReminder-content-closing = ਕੀਮਤੀ ਮੈਂਬਰ ਬਣਨ ਲਈ ਧੰਨਵਾਦ ਹੈ!
subscriptionEndingReminder-churn-title = ਕੀ ਪਹੁੰਚ ਰੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-subject = ਤੁਹਾਡੀ { $productName } ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਕੀਤਾ ਜਾ ਚੁੱਕਾ ਹੈ
subscriptionFailedPaymentsCancellation-title = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਕੀਤਾ ਜਾ ਚੁੱਕਾ ਹੈ
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-subject = { $productName } ਭੁਗਤਾਨ ਦੀ ਤਸਦੀਕ ਕੀਤੀ
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-title = { $productName } ਲਈ ਮੈਂਬਰ ਬਣਨ ਵਾਸਤੇ ਤੁਹਾਡਾ ਧੰਨਵਾਦ ਹੈ
subscriptionFirstInvoice-content-auto-renew = ਜਦ ਤੱਕ ਤੁਸੀਂ ਆਪਣੀ ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕਰਦੇ ਹੋ, ਤਦ ਤੱਕ ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਹਰ ਬਿੱਲਿੰਗ ਸਮੇਂ ਉੱਤੇ ਆਪਣੇ-ਆਪ ਨਵਿਆਈ ਜਾਵੇਗੀ।
subscriptionPaymentExpired-title-2 = ਤੁਹਾਡੇ ਭੁਗਤਾਨ ਢੰਗ ਦੀ ਮਿਆਦ ਪੁੱਗੀ ਜਾਂ ਛੇਤੀ ਹੀ ਪੁੱਗਣ ਵਾਲੀ ਹੈ
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-subject = { $productName } ਭੁਗਤਾਨ ਅਸਫ਼ਲ ਹੋਇਆ
subscriptionPaymentFailed-title = ਅਫ਼ਸੋਸ ਹੈ ਕਿ ਸਾਨੂੰ ਤੁਹਾਡੇ ਭੁਗਤਾਨ ਨਾਲ ਸਮੱਸਿਆ ਆ ਰਹੀ ਹੈ
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-content-problem = ਸਾਨੂੰ { $productName } ਲਈ ਤੁਹਾਡੇ ਨਵੇਂ ਭੁਗਤਾਨ ਨਾਲ ਸਮੱਸਿਆ ਆਈ ਸੀ।
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-subject = { $productName } ਲਈ ਭੁਗਤਾਨ ਜਾਣਕਾਰੀ ਅੱਪਡੇਟ ਕਰਨ ਦੀ ਲੋੜ ਹੈ
subscriptionPaymentProviderCancelled-title = ਅਫ਼ਸੋਸ ਹੈ ਕਿ ਸਾਨੂੰ ਤੁਹਾਡੇ ਭੁਗਤਾਨ ਢੰਗ ਨਾਲ ਸਮੱਸਿਆ ਆ ਰਹੀ ਹੈ
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-title = ਤੁਹਾਡੀ { $productName } ਮੈਂਬਰ ਮੁੜ-ਸਰਗਰਮ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ!
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-subject = { $productName } ਆਪਣੇ-ਆਪ ਨਵਿਆਉਣ ਨੋਟਿਸ
subscriptionRenewalReminder-title = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਨੂੰ ਛੇਤੀ ਹੀ ਨਵਿਆਇਆ ਜਾਵੇਗਾ
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-greeting = ਸਤਿਕਾਰਯੋਗ { $productName } ਗਾਹਕ,
subscriptionRenewalReminder-content-closing = ਤਹਿ ਦਿਲੋਂ,
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-signature = { $productName } ਟੀਮ
subscriptionReplaced-title = ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਨੂੰ ਅੱਪਡੇਟ ਕੀਤਾ ਜਾ ਚੁੱਕਿਆ ਹੈ
subscriptionReplaced-content-no-action = ਤੁਹਾਡੇ ਵਲੋਂ ਕਿਸੇ ਵੀ ਕਾਰਵਾਈ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-subject = { $productName } ਭੁਗਤਾਨ ਮਿਲਿਆ
subscriptionSubsequentInvoice-title = ਮੈਂਬਰ ਬਣਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ ਹੈ!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-content-received = ਅਸੀਂ { $productName } ਲਈ ਤੁਹਾਡਾ ਨਵਾਂ ਭੁਗਤਾਨ ਪ੍ਰਾਪਤ ਕਰ ਲਿਆ ਹੈ।
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-subject = ਤੁਸੀਂ { $productName } ਲਈ ਅੱਪਗਰੇਡ ਕਰ ਲਿਆ ਹੈ
subscriptionUpgrade-title = ਅੱਪਗਰੇਡ ਕਰਨ ਲਈ ਤੁਹਾਡਾ ਧੰਨਵਾਦ ਹੈ!

## Variables:
## $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
## $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
## $paymentTaxOld (String) - The tax amount of the previous subscription payment, including currency, e.g. $1.00
## $paymentTaxNew (String) - The tax amount of the new subscription payment, including currency, e.g. $1.00
## $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
## $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
## $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied
## $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00

subscriptionUpgrade-auto-renew = ਜਦ ਤੱਕ ਤੁਸੀਂ ਆਪਣੀ ਮੈਂਬਰੀ ਨੂੰ ਰੱਦ ਨਹੀਂ ਕਰਦੇ ਹੋ, ਤਦ ਤੱਕ ਤੁਹਾਡੀ ਮੈਂਬਰੀ ਹਰ ਬਿੱਲਿੰਗ ਸਮੇਂ ਉੱਤੇ ਆਪਣੇ-ਆਪ ਨਵਿਆਈ ਜਾਵੇਗੀ।
subscriptionsPaymentProviderCancelled-subject = { -brand-mozilla } ਮੈਂਬਰੀਆਂ ਲਈ ਭੁਗਤਾਨ ਜਾਣਕਾਰੀ ਅੱਪਡੇਟ ਕਰਨ ਦੀ ਲੋੜ ਹੈ
subscriptionsPaymentProviderCancelled-title = ਅਫ਼ਸੋਸ ਹੈ ਕਿ ਸਾਨੂੰ ਤੁਹਾਡੇ ਭੁਗਤਾਨ ਢੰਗ ਨਾਲ ਸਮੱਸਿਆ ਆ ਰਹੀ ਹੈ
