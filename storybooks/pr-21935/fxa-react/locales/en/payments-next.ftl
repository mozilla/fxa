loyalty-discount-terms-heading = Terms and restrictions
loyalty-discount-terms-support = Contact Support
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
loyalty-discount-terms-contact-support-product-aria = Contact Support for { $productName }
not-found-page-title-terms = Page not found
not-found-page-description-terms = The page you’re looking for does not exist.
not-found-page-button-terms-manage-subscriptions = Manage subscriptions

## Page
checkout-signin-or-create = 1. Sign in or create a { -product-mozilla-account }
# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = or
continue-signin-with-google-button = Continue with { -brand-google }
continue-signin-with-apple-button = Continue with { -brand-apple }

next-payment-method-header = Choose your payment method
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }
next-payment-method-first-approve = First you’ll need to approve your subscription

## Error page

error-page-account-not-found-heading = Account not found
error-page-account-not-found-message = The account associated with your session does not exist. Please use a different account or create a new one to subscribe.
error-page-account-not-found-continue-button = Continue

# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
location-header = Select your country and enter your postal code <p>to continue to checkout for { $productName }</p>
location-banner-info = We weren’t able to detect your location automatically
location-required-disclaimer = We only use this information to calculate taxes and currency.
location-banner-currency-change = Currency change not supported. To continue, select a country that matches your current billing currency.

## Page - Upgrade page

upgrade-page-payment-information = Payment Information

# $nextInvoiceDate (number) - The date of the next invoice
upgrade-page-acknowledgment =  Your plan will change immediately, and you’ll be charged a prorated amount today for the rest of this billing cycle. Starting { $nextInvoiceDate } you’ll be charged the full amount.

upgrade-page-acknowledgment-from-trial = By upgrading, your active free trial will end immediately and you will be charged for your new plan today.

## Authentication Error page

auth-error-page-title = We Couldn’t Sign You In

checkout-error-boundary-retry-button = Try again
checkout-error-boundary-basic-error-message = Something went wrong. Please try again or <contactSupportLink>contact support.</contactSupportLink>
amex-logo-alt-text = { -brand-amex } logo
diners-logo-alt-text2 = { -brand-diners } logo
discover-logo-alt-text = { -brand-discover } logo
jcb-logo-alt-text = { -brand-jcb } logo
mastercard-logo-alt-text = { -brand-mastercard } logo
paypal-logo-alt-text = { -brand-paypal } logo
unionpay-logo-alt-text = { -brand-unionpay } logo
visa-logo-alt-text = { -brand-visa } logo
# Alt text for generic payment card logo
unbranded-logo-alt-text = Unbranded logo
link-logo-alt-text = { -brand-link } logo
apple-pay-logo-alt-text = { -brand-apple-pay } logo
google-pay-logo-alt-text = { -brand-google-pay } logo

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages
next-payment-error-manage-subscription-button = Manage my subscription
next-iap-blocked-contact-support = You have a mobile in-app subscription that conflicts with this product — please contact support so we can help you.
next-payment-error-retry-button = Try again
next-basic-error-message = Something went wrong. Please try again later.
checkout-error-contact-support-button = Contact Support
checkout-error-not-eligible = You are not eligible to subscribe to this product - please contact support so we can help you.
checkout-error-already-subscribed = You’re already subscribed to this product.
checkout-error-contact-support = Please contact support so we can help you.
cart-error-currency-not-determined = We were unable to determine the currency for this purchase, please try again.
checkout-processing-general-error = An unexpected error has occurred while processing your payment, please try again.
cart-total-mismatch-error = The invoice amount has changed. Please try again.
cart-free-trial-mismatch-error = Your free trial eligibility has changed. Please try again.

## Error pages - Payment method failure messages
intent-card-error = Your transaction could not be processed. Please verify your credit card information and try again.
intent-expired-card-error = It looks like your credit card has expired. Try another card.
intent-payment-error-try-again = Hmm. There was a problem authorizing your payment. Try again or get in touch with your card issuer.
intent-payment-error-get-in-touch = Hmm. There was a problem authorizing your payment. Get in touch with your card issuer.
intent-payment-error-generic = An unexpected error has occurred while processing your payment, please try again.
intent-payment-error-insufficient-funds = It looks like your card has insufficient funds. Try another card.
general-paypal-error = An unexpected error has occurred while processing your payment, please try again.
paypal-active-subscription-no-billing-agreement-error = It looks like there was a problem billing your { -brand-paypal } account. Please re-enable automatic payments for your subscription.
new-account-prepaid-card-free-trial-not-allowed = Prepaid cards cannot be used to start a free trial on new accounts. Please try a different payment method.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages
next-payment-processing-message = Please wait while we process your payment…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages
next-payment-confirmation-thanks-heading-account-exists = Thanks, now check your email!
# $email (String) - The user's email.
payment-confirmation-thanks-subheading-account-exists-2 = You’ll receive an email at { $email } with instructions about your subscription, as well as your payment details.
next-payment-confirmation-order-heading = Order details
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Invoice #{ $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Payment information

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages
next-payment-confirmation-download-button = Continue to download

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages
# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Card ending in { $last4 }

## Not found page

not-found-title-subscriptions = Subscription not found
not-found-description-subscriptions = We couldn’t find your subscription. Please try again or contact support.
not-found-button-back-to-subscriptions = Back to subscriptions

##

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-title = This offer has expired
churn-cancel-flow-error-offer-expired-message = There are currently no discounts available for this subscription. You can continue with cancellation if you’d like.
churn-cancel-flow-error-button-continue-to-cancel = Continue to cancel
churn-cancel-flow-error-page-button-back-to-subscriptions = Back to subscriptions

##

## Loyalty discount - Not found page

not-found-loyalty-discount-title = Page not found
not-found-loyalty-discount-description = The page you are looking for does not exist.
not-found-loyalty-discount-button-back-to-subscriptions = Back to subscriptions

##

## Error page
interstitial-offer-error-subscription-not-found-heading = We couldn’t find an active subscription
interstitial-offer-error-subscription-not-found-message = It looks like this subscription may no longer be active.

interstitial-offer-error-customer-mismatch-heading = This subscription is not associated with your account
interstitial-offer-error-customer-mismatch-message = Make sure you are signed in with the correct account, or contact Support if you need help.

interstitial-offer-error-general-heading = Offer isn’t available
interstitial-offer-error-general-message = It looks like this offer is not available at this time.

interstitial-offer-error-button-back-to-subscriptions = Back to subscriptions
interstitial-offer-error-button-cancel-subscription = Continue to cancel
interstitial-offer-error-button-sign-in = Sign in
interstitial-offer-error-button-contact-support = Contact Support

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = No payment method added
subscription-management-page-banner-warning-link-no-payment-method = Add a payment method
subscription-management-subscriptions-heading = Subscriptions
subscription-management-free-trial-heading = Free trials
subscription-management-your-free-trials-aria = Your free trials

# Heading for mobile only quick links menu
subscription-management-jump-to-heading = Jump to
subscription-management-nav-free-trials = Free trials
subscription-management-nav-payment-details = Payment details
subscription-management-nav-active-subscriptions = Active subscriptions
subscription-management-nav-explore-products = Explore { -brand-mozilla } products
subscription-management-payment-details-heading = Payment details
subscription-management-email-label = Email
subscription-management-credit-balance-label = Credit balance
subscription-management-credit-balance-message = Credit will automatically be applied to future invoices
subscription-management-payment-method-label = Payment method
subscription-management-button-add-payment-method-aria = Add payment method
subscription-management-button-add-payment-method = Add
subscription-management-page-warning-message-no-payment-method = Please add a payment method to avoid interruption to your subscriptions.
subscription-management-button-manage-payment-method-aria = Manage payment method
subscription-management-button-manage-payment-method = Manage
# $last4 (String) - Last four numbers of credit card
subscription-management-card-ending-in = Card ending in { $last4 }
# $expirationDate (Date) - Payment card's expiration date
subscription-management-card-expires-date = Expires { $expirationDate }
subscription-management-active-subscriptions-heading = Active subscriptions
subscription-management-you-have-no-active-subscriptions = You have no active subscriptions
subscription-management-new-subs-will-appear-here = New subscriptions will appear here.
subscription-management-your-active-subscriptions-aria = Your active subscriptions
subscription-management-button-support = Get help
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-support-aria = Get help for { $productName }
subscription-management-your-apple-iap-subscriptions-aria = Your { -brand-apple } In-App Subscriptions
subscription-management-apple-in-app-purchase-2 = { -brand-apple } in-app purchase
subscription-management-your-google-iap-subscriptions-aria = Your { -brand-google } In-App Subscriptions
subscription-management-google-in-app-purchase-2 = { -brand-google } in-app purchase
# $date (String) - Date of next bill
subscription-management-iap-sub-expires-on-expiry-date = Expires on { $date }
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-manage-subscription-aria = Manage subscription for { $productName }
subscription-management-button-manage-subscription-1 = Manage subscription
# Heading for a section that lists other Mozilla products the customer can explore
subscription-management-explore-products-heading = Explore { -brand-mozilla } products
# Accessible label for the list of Mozilla products the customer can explore
subscription-management-explore-products-aria = { -brand-mozilla } products to explore
subscription-management-explore-vpn-name = { -product-mozilla-vpn }
subscription-management-explore-vpn-description = Surf, stream and get work done on servers in over 30 countries for a secure internet connection with a new perspective.
subscription-management-explore-vpn-button = Explore { -product-mozilla-vpn }
subscription-management-explore-relay-name = { -product-firefox-relay }
subscription-management-explore-relay-description = Protect your real email address to help control your inbox.
subscription-management-explore-relay-button = Explore { -product-firefox-relay }
subscription-management-explore-mdn-plus-name = { -product-mdn-plus }
subscription-management-explore-mdn-plus-description = Resources for developers, by developers. Support { -product-mdn } and make it your own with collections, notifications, and playgrounds.
# Button that links to the MDN Plus page, where people can support MDN
subscription-management-explore-mdn-plus-button = Support { -product-mdn }
error-payment-method-banner-title-expired-card = Expired card
error-payment-method-banner-message-add-new-card = Add a new card or payment method to avoid interruption to your subscriptions.
error-payment-method-banner-label-update-payment-method = Update payment method
error-payment-method-expired-card = Your card has expired. Please add a new card or payment method to avoid interruption to your subscriptions.
error-payment-method-banner-title-invalid-payment-information = Invalid payment information
error-payment-method-banner-message-account-issue = There is an issue with your account.
subscription-management-button-manage-payment-method-1 = Manage payment method
subscription-management-error-apple-pay = There is an issue with your { -brand-apple-pay } account. Please resolve the issue to maintain your active subscriptions.
subscription-management-error-google-pay = There is an issue with your { -brand-google-pay } account. Please resolve the issue to maintain your active subscriptions.
subscription-management-error-link = There is an issue with your { -brand-link } account. Please resolve the issue to maintain your active subscriptions.
subscription-management-error-paypal-billing-agreement = There is an issue with your { -brand-paypal } account. Please resolve the issue to maintain your active subscriptions.
subscription-management-error-payment-method = There is an issue with your payment method. Please resolve the issue to maintain your active subscriptions.

manage-payment-methods-heading = Manage payment methods
paypal-payment-management-page-invalid-header = Invalid billing information
paypal-payment-management-page-invalid-description = There seems to be an error with your { -brand-paypal } account. We need you to take the necessary steps to resolve this payment issue.

# Page - Not Found
page-not-found-title = Page not found
page-not-found-description = The page you requested was not found. We’ve been notified and will fix any links that may be broken.
page-not-found-back-button = Go Back

alert-dialog-title = Alert dialog

## Already Canceling

already-canceling-title = Your subscription is set to end
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
already-canceling-message = You’ll continue to have access to { $productName } until { $date }.
already-canceling-turn-back-on = You can turn your subscription back on anytime before it ends.
already-canceling-button-back-to-subscriptions = Back to subscriptions

##

## Navigation breadcrumbs
# Link title - Account settings
subscription-management-breadcrumb-account-home = Account Home
# Link title - Subscriptions management
subscription-management-breadcrumb-subscriptions = Subscriptions
# Link title - Payment method management
subscription-management-breadcrumb-payment-2 = Manage Payment Methods

# $page refers to page titles used in the breadcrumb menu (e.g. Account Home, Subscriptions, Payment Methods)
subscription-management-breadcrumb-back-aria = Go back to { $page }

## CancelSubscription

subscription-cancellation-dialog-title = We’re sorry to see you go
# $name (String) - The name of the subscribed product.
# $date (Date) - Last day of product access
subscription-cancellation-dialog-msg = Your { $name } subscription has been cancelled. You will still have access to { $name } until { $date }.
subscription-cancellation-dialog-aside = Have questions? Visit <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-heading = Cancel { $productName } subscription
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-content-no-longer-use-message = You will no longer be able to use { $productName } after { $currentPeriodEnd }, the last day of your billing cycle.
subscription-content-cancel-access-message = Cancel my access and my saved information within { $productName } on { $currentPeriodEnd }
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-button-cancel-subscription = Cancel subscription
  .aria-label = Cancel your subscription to { $productName }
cancel-subscription-button-keep-subscription = Keep subscription

##

## Component - Payment Consent Checkbox

next-payment-confirm-with-legal-links-static-3 = I authorize { -brand-mozilla } to charge my payment method for the amount shown, according to <termsOfServiceLink>Terms of Service</termsOfServiceLink> and <privacyNoticeLink>Privacy Notice</privacyNoticeLink>, until I cancel my subscription.
## $endDate (Date) - The end date of the free trial
checkbox-payment-required-no-charge = A payment method is required to start your free trial. You will not be charged until { $endDate }.
checkbox-confirm-free-trial-with-legal-links = I authorize { -brand-mozilla } to charge my payment method for the amount shown after the free trial ends on { $endDate }, according to the <termsOfServiceLink>Terms of Service</termsOfServiceLink> and <privacyNoticeLink>Privacy Notice</privacyNoticeLink>, until I cancel my subscription.
next-payment-confirm-checkbox-error = You need to complete this before moving forward

## Checkout Form

next-new-user-submit = Subscribe Now

next-pay-with-heading-paypal = Pay with { -brand-paypal }

free-trial-ineligible-notice = Your account is not eligible for a free trial. You may continue with a paid subscription.

## Churn flow - cancel

churn-cancel-flow-success-title = You’re still subscribed
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'you’ll save 10% on your next bill', discountPercent = 10)
churn-cancel-flow-success-message = Your subscription will continue, and you’ll save { $discountPercent }% on your next bill.
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-thanks-valued-subscriber = Thanks for using { $productName }!
churn-cancel-flow-button-back-to-subscriptions = Back to subscriptions
churn-cancel-flow-action-error = An unexpected error occurred. Please try again.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-cancel-flow-button-stay-subscribed-and-save-discount = Stay subscribed and save { $discountPercent }%
churn-cancel-flow-button-stay-subscribed-and-save = Stay subscribed and save
churn-cancel-flow-button-cancel-subscription = Cancel subscription
churn-cancel-flow-link-terms-and-restrictions = Limited terms and restrictions apply
churn-cancel-flow-discount-already-applied-title = Discount code already applied
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-discount-already-applied-message = This discount was applied to a { $productName } subscription for your account. If you still need help, contact our Support team.
churn-cancel-flow-button-manage-subscriptions = Manage subscriptions
churn-cancel-flow-button-contact-support = Contact Support
## $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-subscription-active-title = Your { $productName } subscription is active
churn-cancel-flow-button-go-to-product-page = Go to { $productName }
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-cancel-flow-after = After that, your subscription will automatically renew at the standard fee, unless you cancel.
churn-cancel-flow-cancel-success-title =  We’re sorry to see you go
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
churn-cancel-flow-cancel-success-dialog-msg = Your { $productName } subscription has been cancelled. You will still have access to { $productName } until { $date }.
churn-cancel-flow-cancel-turn-back-on = You can turn your subscription back on anytime before it ends.
churn-cancel-flow-cancel-success-dialog-aside = Have questions? Visit <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.

##

## Churn flow - stay subscribed

churn-stay-subscribed-action-error = An unexpected error occurred. Please try again.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-stay-subscribed-button-stay-subscribed-and-save-discount = Stay subscribed and save { $discountPercent }%
churn-stay-subscribed-button-stay-subscribed-and-save = Stay subscribed and save
churn-stay-subscribed-button-no-thanks = No thanks
  .aria-label = Back to Subscriptions page
churn-stay-subscribed-link-terms-and-restrictions = Limited terms and restrictions apply
churn-stay-subscribed-title-offer-expired = This offer has expired
## $productName (String) - The name of the product associated with the subscription.
churn-stay-subscribed-subtitle-offer-expired = Want to keep using { $productName }?
churn-stay-subscribed-message-access-will-continue = Your access to { $productName } will continue, and your billing cycle and payment will stay the same.
churn-stay-subscribed-title-subscription-renewed = Subscription renewed
churn-stay-subscribed-title-subscription-active = Your { $productName } subscription is active
churn-stay-subscribed-thanks-valued-subscriber = Thanks for being a valued subscriber!
churn-stay-subscribed-button-go-to-product-page = Go to { $productName }
churn-stay-subscribed-button-go-to-subscriptions = Go to Subscriptions
churn-stay-subscribed-button-stay-subscribed = Stay subscribed
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-stay-subscribed-after = After that, your subscription will automatically renew at the standard fee, unless you cancel.

##

## Component - CouponForm

next-coupon-enter-code =
  .placeholder = Enter Code

# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Promo Code

# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Promo Code Applied

next-coupon-remove = Remove
next-coupon-submit = Apply

## FreeTrialContent

## $amount (Number) - The charge amount excluding tax. It will be formatted as currency.
## $date (Date) - The date the free trial ends or expires (e.g., September 8, 2026)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $tax (Number) - The tax amount. It will be formatted as currency.

free-trial-content-trial-expires = Your free trial expires on { $date }.
free-trial-content-trial-cancelled = Your free trial has been cancelled.

# Charge info strings - with tax, per interval

free-trial-content-charge-info-with-tax-day = You will be charged { $amount } + { $tax } tax per day after the free trial ends on { $date }.
free-trial-content-charge-info-with-tax-week = You will be charged { $amount } + { $tax } tax per week after the free trial ends on { $date }.
free-trial-content-charge-info-with-tax-month = You will be charged { $amount } + { $tax } tax per month after the free trial ends on { $date }.
free-trial-content-charge-info-with-tax-halfyear = You will be charged { $amount } + { $tax } tax every six months after the free trial ends on { $date }.
free-trial-content-charge-info-with-tax-year = You will be charged { $amount } + { $tax } tax per year after the free trial ends on { $date }.
free-trial-content-charge-info-with-tax-default = You will be charged { $amount } + { $tax } tax after the free trial ends on { $date }.

# Charge info strings - no tax, per interval

free-trial-content-charge-info-no-tax-day = You will be charged { $amount } per day after the free trial ends on { $date }.
free-trial-content-charge-info-no-tax-week = You will be charged { $amount } per week after the free trial ends on { $date }.
free-trial-content-charge-info-no-tax-month = You will be charged { $amount } per month after the free trial ends on { $date }.
free-trial-content-charge-info-no-tax-halfyear = You will be charged { $amount } every six months after the free trial ends on { $date }.
free-trial-content-charge-info-no-tax-year = You will be charged { $amount } per year after the free trial ends on { $date }.
free-trial-content-charge-info-no-tax-default = You will be charged { $amount } after the free trial ends on { $date }.

free-trial-content-trial-ends = Your free trial ends on { $date }. Update your payment method to keep access after your free trial.
free-trial-content-trial-active = Your free trial is active.
free-trial-content-action-error = An unexpected error occurred. Please try again.

free-trial-content-button-resume-trial = Resume trial
free-trial-content-button-resume-trial-aria = Resume trial for { $productName }
free-trial-content-button-cancel-trial = Cancel trial
free-trial-content-button-cancel-trial-aria = Cancel trial for { $productName }
free-trial-content-button-cancel-subscription = Cancel subscription
free-trial-content-button-cancel-subscription-aria = Cancel subscription for { $productName }

## $billedOnDate (Date) - The date of the last bill (e.g., July 20, 2025)
## $invoiceTotal (Number) - The invoice total amount excluding tax. It will be formatted as currency.
## $taxDue (Number) - The tax amount. It will be formatted as currency.

free-trial-content-last-bill = Last bill • { $billedOnDate }
free-trial-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } tax
free-trial-content-last-bill-no-tax = { $invoiceTotal }

##

free-trial-content-link-view-invoice = View invoice
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
free-trial-content-link-view-invoice-aria = View invoice for { $productName }
# $date (Date) - The date the free trial ended (e.g., January 16, 2026)
free-trial-content-trial-ended = Your free trial ended on <bold>{ $date }</bold>.
free-trial-content-could-not-process-payment = We couldn’t process your payment. Update your payment method to restore access. Processing can take up to 24 hours and may vary by bank or payment method.
free-trial-content-button-update-payment = Update payment method

# Component - Header

payments-header-help =
  .title = Help
  .aria-label = Help
  .alt = Help

payments-header-bento =
  .title = { -brand-mozilla } products
  .aria-label = { -brand-mozilla } products
  .alt = { -brand-mozilla } Logo


payments-header-bento-close =
  .alt = Close
payments-header-bento-tagline = More products from { -brand-mozilla } that protect your privacy

payments-header-bento-firefox-desktop = { -brand-firefox } Browser for Desktop
payments-header-bento-firefox-mobile = { -brand-firefox } Browser for Mobile
payments-header-bento-monitor = { -product-mozilla-monitor }
payments-header-bento-firefox-relay = { -product-firefox-relay }
payments-header-bento-vpn = { -product-mozilla-vpn }
payments-header-bento-made-by-mozilla = Made by { -brand-mozilla }

payments-header-avatar =
  .title = { -product-mozilla-account } menu

payments-header-avatar-icon =
  .alt = Account profile picture

payments-header-avatar-expanded-signed-in-as = Signed in as
payments-header-avatar-expanded-sign-out = Sign out

## Interstitial Offer

interstitial-offer-success-cancel-title = We’re sorry to see you go
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
interstitial-offer-cancel-success-dialog-msg = Your { $productName } subscription has been cancelled. You will still have access to { $productName } until { $date }.
interstitial-offer-turn-back-on = You can turn your subscription back on anytime before it ends.
interstitial-offer-cancel-success-dialog-aside = Have questions? Visit <LinkExternal>{ -brand-mozilla } Support</LinkExternal>.
interstitial-offer-button-back-to-subscriptions = Back to subscriptions
interstitial-offer-action-error = An unexpected error occurred. Please try again.
interstitial-offer-cancel-subscription-button = Cancel subscription

## Daily/Weekly/Monthly refers to the user's current subscription interval

interstitial-offer-button-keep-current-interval-daily = Keep daily subscription
interstitial-offer-button-keep-current-interval-weekly = Keep weekly subscription
interstitial-offer-button-keep-current-interval-halfyearly = Keep six-month subscription
interstitial-offer-button-keep-current-interval-monthly = Keep monthly subscription
interstitial-offer-button-keep-subscription = Keep subscription

##

payments-client-loading-spinner =
    .aria-label = Loading…
    .alt = Loading…

## Payment method management page - Stripe

# Save button for changing which payment method will be used
payment-method-management-save-default = Set as default payment method
# Save button for saving a new payment method
payment-method-management-save-method = Save payment method

manage-stripe-payments-title = Manage payment methods

##

## Component - PurchaseDetails

next-plan-details-header = Product details
next-plan-details-list-price = List Price
# $productName (String) - The name of the product, e.g. Mozilla VPN
plan-details-product-prorated-price = Prorated price for { $productName }
next-plan-details-tax = Taxes and Fees
next-plan-details-total-label = Total
# "Unused time" refers to the remaining value of the current subscription that hasn't been used yet
purchase-details-unused-time-label = Credit from unused time
purchase-details-subtotal-label = Subtotal
# "Credit applied" refers to account credit used to reduce the amount due on the invoice
purchase-details-credit-applied-label = Credit applied
# "Total due" is the total that the customer owes after all credits, discounts, and taxes have been applied
purchase-details-total-due-label = Total due
next-plan-details-hide-button = Hide details
next-plan-details-show-button = Show details

## $trialDayLength (Number) - The number of days in the free trial

free-trial-start-title =  { $trialDayLength ->
  *[other] Start your { $trialDayLength }-day free trial
}
free-trial-success-title = { $trialDayLength ->
  *[other] Your { $trialDayLength }-day free trial has started
}

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date the free trial ends

free-trial-start-message-daily = No payment required today. You will be charged { $firstPrice }/day after the free trial ends on { $endDate }.
free-trial-start-message-weekly = No payment required today. You will be charged { $firstPrice }/week after the free trial ends on { $endDate }.
free-trial-start-message-monthly = No payment required today. You will be charged { $firstPrice }/month after the free trial ends on { $endDate }.
free-trial-start-message-halfyearly = No payment required today. You will be charged { $firstPrice }/6 months after the free trial ends on { $endDate }.
free-trial-start-message-yearly = No payment required today. You will be charged { $firstPrice }/year after the free trial ends on { $endDate }.

##

# $endDate (String) - The date of the first charge after the free trial ends
free-trial-first-charge-title = First charge: { $endDate }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date of the first charge after the free trial ends

free-trial-first-charge-message-daily = You will be billed { $firstPrice } on { $endDate }, then daily thereafter until you cancel.
free-trial-first-charge-message-weekly = You will be billed { $firstPrice } on { $endDate }, then weekly thereafter until you cancel.
free-trial-first-charge-message-monthly = You will be billed { $firstPrice } on { $endDate }, then monthly thereafter until you cancel.
free-trial-first-charge-message-halfyearly = You will be billed { $firstPrice } on { $endDate }, then every 6 months thereafter until you cancel.
free-trial-first-charge-message-yearly = You will be billed { $firstPrice } on { $endDate }, then yearly thereafter until you cancel.

##

next-coupon-success = Your plan will automatically renew at the list price.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Your plan will automatically renew after { $couponDurationDate } at the list price.

## Select Tax Location

select-tax-location-title = Location

select-tax-location-edit-button = Edit
select-tax-location-save-button = Save
select-tax-location-continue-to-checkout-button = Continue to checkout

select-tax-location-country-code-label = Country
select-tax-location-country-code-placeholder = Select your country
select-tax-location-error-missing-country-code = Please select your country

#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN
select-tax-location-product-not-available = { $productName } is not available in this location.

select-tax-location-postal-code-label = Postal Code
select-tax-location-postal-code =
  .placeholder = Enter your postal code
select-tax-location-error-missing-postal-code = Please enter your postal code
select-tax-location-error-invalid-postal-code = Please enter a valid postal code

select-tax-location-successfully-updated = Your location has been updated.
select-tax-location-error-location-not-updated = Your location could not be updated. Please try again.
#  $currencyDisplayName (String) - The display name of a currency code, e.g. US Dollar
select-tax-location-invalid-currency-change = Your account is billed in { $currencyDisplayName }. Select a country that uses the { $currencyDisplayName }.
select-tax-location-invalid-currency-change-default = Select a country that matches the currency of your active subscriptions.

select-tax-location-new-tax-rate-info = Updating your location will apply the new tax rate to all active subscriptions on your account, starting with your next billing cycle.

signin-form-continue-button = Continue
signin-form-email-input = Enter your email
signin-form-email-input-missing = Please enter your email
signin-form-email-input-invalid = Please provide a valid email

next-new-user-subscribe-product-updates-mdnplus = I’d like to receive product news and updates from { -product-mdn-plus } and { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = I’d like to receive product news and updates from { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = I’d like to receive security and privacy news and updates from { -brand-mozilla }
next-new-user-subscribe-product-assurance = We only use your email to create your account. We will never sell it to a third party.

## StaySubscribed

## $productName (String) - The name of the subscribed product.
resubscribe-dialog-title = Want to keep using { $productName }?
stay-subscribed-access-will-continue = Your access to { $productName } will continue, and your billing cycle and payment will stay the same.
subscription-content-button-resubscribe = Resubscribe
  .aria-label = Resubscribe to { $productName }
resubscribe-success-dialog-title = Thanks! You’re all set.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.
## $last4 (String) - The last four digits of the default payment method card.
## $currentPeriodEnd (Date) - The date of the next charge.
stay-subscribed-next-charge-with-tax = Your next charge will be { $nextInvoiceTotal } + { $taxDue } tax on { $currentPeriodEnd }.
stay-subscribed-next-charge-no-tax = Your next charge will be { $nextInvoiceTotal } on { $currentPeriodEnd }.

##

## SubscriptionContent

## $billOnDate (Date) - The billing date of the current invoice (e.g., September 8, 2025)
## $creditApplied (Number) - The amount from account credit balance used to reduce the amount due on the invoice
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $invoiceTotal (Number) - The amount billed (excluding tax if tax does not exist). It will be formatted as currency.
## $nextBillDate (Date) - The date for the next time a charge will occur (e.g., September 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $promotionName (String) - The name of the promotion.
## $taxDue (Number) - The tax added on, not included in amount. It will be formatted as currency.

subscription-content-coupon-will-be-applied = { $promotionName } discount will be applied
# • is acting as a separator between "Last bill" and the billing date.
subscription-content-last-bill = Last bill • { $billedOnDate }
subscription-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } tax
subscription-content-last-bill-no-tax = { $invoiceTotal }
subscription-content-view-invoice = View invoice
subscription-management-link-view-invoice-aria = View invoice for { $productName }
subscription-content-expires-on-expiry-date = Expires on { $date }
# • is acting as a separator between "Next bill" and the next billing date.
subscription-content-next-bill = Next bill • { $billedOnDate }
subscription-content-next-bill-with-tax-1 = { $nextInvoiceTotal } + { $taxDue } tax
subscription-content-next-bill-no-tax-1 = { $nextInvoiceTotal }
subscription-content-button-stay-subscribed =
  Stay Subscribed
  .aria-label = Stay subscribed to { $productName }
subscription-content-button-cancel-subscription =
  Cancel subscription
  .aria-label = Cancel your subscription to { $productName }
# Link to the terms and restrictions for a coupon offer.
subscription-content-link-churn-intervention-terms-apply = Terms apply
subscription-content-link-churn-intervention-terms-aria = View coupon terms and restrictions

##

dialog-close = Close dialog

button-back-to-subscriptions = Back to subscriptions
subscription-content-cancel-action-error = An unexpected error occurred. Please try again.

paypal-unavailable-error = { -brand-paypal } is currently unavailable. Please use another payment option or try again later.

## Churn flow - Error page

churn-error-page-title-discount-already-applied = Discount code already applied
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-message-discount-already-applied = This discount was applied to a { $productName } subscription for your account. If you still need help, contact our Support team.
churn-error-page-button-manage-subscriptions = Manage subscriptions
churn-error-page-button-contact-support = Contact Support
churn-error-page-button-try-again = Try again
churn-error-page-title-customer-mismatch = Coupon can’t be redeemed
churn-error-page-message-customer-mismatch = This coupon was issued for a different subscription and can only be redeemed by the original recipient.
churn-error-page-button-sign-in = Sign in
churn-error-page-title-general-error = There was an issue with renewing your subscription
churn-error-page-message-general-error = Contact support or try again.
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-button-go-to-product-page = Go to { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-not-active = This discount is only available to current { $productName } subscribers
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-still-active = Your { $productName } subscription is still active

##

## Component - PriceInterval

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } daily
plan-price-interval-weekly = { $amount } weekly
plan-price-interval-monthly = { $amount } monthly
plan-price-interval-halfyearly = { $amount } every 6 months
plan-price-interval-yearly = { $amount } yearly

## Component - SubscriptionTitle

next-subscription-create-title = Set up your subscription
next-subscription-success-title = Subscription confirmation
next-subscription-processing-title = Confirming subscription…
next-subscription-error-title = Error confirming subscription…
subscription-title-sub-exists = You’ve already subscribed
subscription-title-plan-change-heading = Review your change
subscription-title-not-supported = This subscription plan change is not supported

next-sub-guarantee = 30-day money-back guarantee

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(capitalization:"uppercase") }

next-terms = Terms of Service
next-privacy = Privacy Notice

terms-and-privacy-stripe-label = { -brand-mozilla } uses { -brand-name-stripe } for secure payment processing.
terms-and-privacy-stripe-link = { -brand-name-stripe } privacy policy

terms-and-privacy-paypal-label= { -brand-mozilla } uses { -brand-paypal } for secure payment processing.
terms-and-privacy-paypal-link = { -brand-paypal } privacy policy

terms-and-privacy-stripe-and-paypal-label = { -brand-mozilla } uses { -brand-name-stripe } and { -brand-paypal } for secure payment processing.

## Component - UpdatedPurchaseDetails

upgrade-purchase-details-current-plan-label = Current plan
upgrade-purchase-details-new-plan-label = New plan
upgrade-purchase-details-promo-code = Promo Code
upgrade-purchase-details-tax-label = Taxes and Fees
# "Credit issued to account" refers to credit that will be added to the account balance that will be used toward future invoices
upgrade-purchase-details-credit-to-account = Credit issued to account
upgrade-purchase-details-credit-will-be-applied = Credit will be applied to your account and used towards future invoices.
## $productName (String) - Name of the upgraded product (e.g. Mozilla VPN)
## Daily/Weekly/Monthly/Yearly refers to the subscription interval/amount of time between billing occurrences
upgrade-purchase-details-new-plan-daily = { $productName } (Daily)
upgrade-purchase-details-new-plan-weekly = { $productName } (Weekly)
upgrade-purchase-details-new-plan-monthly = { $productName } (Monthly)
upgrade-purchase-details-new-plan-halfyearly = { $productName } (6-month)
upgrade-purchase-details-new-plan-yearly = { $productName } (Yearly)

## Page Metadata Information
## $productTitle (String) - The name of the product to create subscription, e.g. Mozilla VPN

# Checkout start
metadata-title-checkout-start = Checkout | { $productTitle }
metadata-description-checkout-start = Enter your payment details to complete your purchase.
# Checkout processing
metadata-title-checkout-processing = Processing | { $productTitle }
metadata-description-checkout-processing = Please wait while we finish processing your payment.
# Checkout error
metadata-title-checkout-error = Error | { $productTitle }
metadata-description-checkout-error = There was an error processing your subscription. If this problem persists, please contact support.
# Checkout success
metadata-title-checkout-success = Success | { $productTitle }
metadata-description-checkout-success = Congratulations! You have successfully completed your purchase.
# Checkout needs_input
metadata-title-checkout-needs-input = Action required | { $productTitle }
metadata-description-checkout-needs-input = Please complete the required action to proceed with your payment.
# Upgrade start
metadata-title-upgrade-start = Upgrade | { $productTitle }
metadata-description-upgrade-start = Enter your payment details to complete your upgrade.
# Upgrade processing
metadata-title-upgrade-processing = Processing | { $productTitle }
metadata-description-upgrade-processing = Please wait while we finish processing your payment.
# Upgrade error
metadata-title-upgrade-error = Error | { $productTitle }
metadata-description-upgrade-error = There was an error processing your upgrade. If this problem persists, please contact support.
# Upgrade success
metadata-title-upgrade-success = Success | { $productTitle }
metadata-description-upgrade-success = Congratulations! You have successfully completed your upgrade.
# Upgrade needs_input
metadata-title-upgrade-needs-input = Action required | { $productTitle }
metadata-description-upgrade-needs-input = Please complete the required action to proceed with your payment.
# Default
metadata-title-default = Page not found | { $productTitle }
metadata-description-default = The page you requested was not found.

## Coupon Error Messages

next-coupon-error-cannot-redeem = The code you entered cannot be redeemed — your account has a previous subscription to one of our services.
next-coupon-error-expired = The code you entered has expired.
next-coupon-error-generic = An error occurred processing the code. Please try again.
next-coupon-error-invalid = The code you entered is invalid.
# "Limit" refers to the maximum number of times a coupon can be redeemed.
next-coupon-error-limit-reached = The code you entered has reached its limit.

## Stay Subscribed Error Messages

stay-subscribed-error-expired = This offer has expired.
stay-subscribed-error-discount-used = Discount code already applied.
# $productTitle (String) - The name of the product
stay-subscribed-error-not-current-subscriber = This discount is only available to current { $productTitle } subscribers.
stay-subscribed-error-still-active = Your { $productTitle } subscription is still active.
stay-subscribed-error-general = There was an issue with renewing your subscription.

## Manage Payment Method Error Messages

manage-payment-method-intent-error-card-declined = Your transaction could not be processed. Please verify your credit card information and try again.
manage-payment-method-intent-error-expired-card-error = It looks like your credit card has expired. Try another card.
manage-payment-method-intent-error-try-again = Hmm. There was a problem authorizing your payment. Try again or get in touch with your card issuer.
manage-payment-method-intent-error-get-in-touch = Hmm. There was a problem authorizing your payment. Get in touch with your card issuer.
manage-payment-method-intent-error-insufficient-funds = It looks like your card has insufficient funds. Try another card.
manage-payment-method-intent-error-generic = An unexpected error has occurred while processing your payment, please try again.
manage-payment-method-tax-address-required = We could not determine your billing location. Please verify your payment method information and try again.

## Next Charge

## $currentPeriodEnd (Date) - The date of the next charge.
## $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g. "You will save 10% on your next charge of $12.00 on December 25, 2025.", discountPercent = 10)
## $last4 (String) - The last four digits of the default payment method card.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $paymentMethod (String) - The name of the default payment method - "Google Pay", "Apple Pay", "PayPal", "Link".
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.

next-charge-with-discount-and-tax-card = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } + { $taxDue } tax to the card ending in { $last4 } on { $currentPeriodEnd }.
next-charge-with-discount-and-tax-payment-method = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } + { $taxDue } tax to your { $paymentMethod } payment method on { $currentPeriodEnd }.
next-charge-next-charge-with-discount-and-tax = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } + { $taxDue } tax on { $currentPeriodEnd }.
next-charge-with-discount-no-tax-card = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } to the card ending in { $last4 } on { $currentPeriodEnd }.
next-charge-with-discount-no-tax-payment-method = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } to your { $paymentMethod } payment method on { $currentPeriodEnd }.
next-charge-with-discount-no-tax = You will save { $discountPercent }% on your next charge of { $nextInvoiceTotal } on { $currentPeriodEnd }.
next-charge-with-tax-card = Your next charge will be { $nextInvoiceTotal } + { $taxDue } tax to the card ending in { $last4 } on { $currentPeriodEnd }.
next-charge-with-tax-payment-method = Your next charge will be { $nextInvoiceTotal } + { $taxDue } tax to your { $paymentMethod } payment method on { $currentPeriodEnd }.
next-charge-with-tax = Your next charge will be { $nextInvoiceTotal } + { $taxDue } tax on { $currentPeriodEnd }.
next-charge-no-tax-card = Your next charge will be { $nextInvoiceTotal } to the card ending in { $last4 } on { $currentPeriodEnd }.
next-charge-no-tax-payment-method = Your next charge will be { $nextInvoiceTotal } to your { $paymentMethod } payment method on { $currentPeriodEnd }.
next-charge-no-tax = Your next charge will be { $nextInvoiceTotal } on { $currentPeriodEnd }.

##
