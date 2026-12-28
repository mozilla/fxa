## Non-email strings

# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-body = Κωδικός επαλήθευσης για τη { -brand-mozilla }: { $code }. Λήγει σε 5 λεπτά.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-short-body = Κωδικός επαλήθευσης από τη { -brand-mozilla }: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-body = Κωδικός ανάκτησης για τη { -brand-mozilla }: { $code }. Λήγει σε 5 λεπτά.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-short-body = Κωδικός από τη { -brand-mozilla }: { $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-sms-body = Κωδικός ανάκτησης από τη { -brand-mozilla }: { $code }. Λήγει σε 5 λεπτά.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-short-body = Κωδικός από τη { -brand-mozilla }: { $code }
# Default name given to a newly added passkey, shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a passkey with this name, a number is appended (e.g. “Passkey 2”).
passkey-default-name = Κλειδί πρόσβασης
# Default name given to a newly added hardware security key (such as a USB or NFC key used to sign in), shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a key with this name, a number is appended (e.g. “Security key 2”).
passkey-default-name-security-key = Κλειδί ασφαλείας
subplat-header-mozilla-logo-2 = <img data-l10n-name="subplat-mozilla-logo" alt="Λογότυπο { -brand-mozilla }">
subplat-footer-mozilla-logo-2 = <img data-l10n-name="mozilla-logo-footer" alt="Λογότυπο { -brand-mozilla }">
subplat-automated-email = Αυτό είναι ένα αυτοματοποιημένο email· αν το λάβατε κατά λάθος, δεν απαιτείται καμία περαιτέρω ενέργεια.
subplat-privacy-notice = Δήλωση απορρήτου
subplat-privacy-plaintext = Δήλωση απορρήτου:
subplat-update-billing-plaintext = { subplat-update-billing }:
# Variables:
#  $email (String) - A user's primary email address
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subplat-explainer-specific-2 = Λαμβάνετε αυτό το email επειδή το { $email } διαθέτει { -product-mozilla-account(capitalization: "lower", case: "acc") } και έχετε εγγραφεί στο { $productName }.
# Variables:
#  $email (String) - A user's primary email address
subplat-explainer-reminder-form-2 = Λαμβάνετε αυτό το email επειδή το { $email } διαθέτει { -product-mozilla-account(capitalization: "lower", case: "acc") }.
subplat-explainer-multiple-2 = Λαμβάνετε αυτό το email επειδή το { $email } διαθέτει { -product-mozilla-account(capitalization: "lower", case: "acc") } και έχετε εγγραφεί σε πολλαπλά προϊόντα.
subplat-explainer-was-deleted-2 = Λαμβάνετε αυτό το email επειδή έχει δημιουργηθεί { -product-mozilla-account(capitalization: "lower", case: "nom") } με το { $email }.
subplat-manage-account-2 = Διαχειριστείτε τις ρυθμίσεις του { -product-mozilla-account(capitalization: "lower", case: "gen") } σας μεταβαίνοντας στη <a data-l10n-name="subplat-account-page">σελίδα λογαριασμού</a>.
# Variables:
#  $accountSettingsUrl (String) - URL to Account Settings
subplat-manage-account-plaintext-2 = Διαχειριστείτε τις ρυθμίσεις του { -product-mozilla-account(capitalization: "lower", case: "gen") } σας στη σελίδα: { $accountSettingsUrl }
subplat-terms-policy = Όροι και πολιτική ακύρωσης
subplat-terms-policy-plaintext = { subplat-terms-policy }:
subplat-cancel = Ακύρωση συνδρομής
subplat-cancel-plaintext = { subplat-cancel }:
subplat-reactivate = Επανενεργοποίηση συνδρομής
subplat-reactivate-plaintext = { subplat-reactivate }:
subplat-update-billing = Ενημέρωση στοιχείων χρέωσης
subplat-privacy-policy = Πολιτική απορρήτου { -brand-mozilla }
subplat-privacy-policy-2 = Δήλωση απορρήτου { -product-mozilla-accounts(capitalization: "lower", case: "gen") }
subplat-privacy-policy-plaintext = { subplat-privacy-policy }:
subplat-privacy-policy-plaintext-2 = { subplat-privacy-policy-2 }:
subplat-moz-terms = Όροι υπηρεσίας { -product-mozilla-accounts(capitalization: "upper", case: "gen") }
subplat-moz-terms-plaintext = { subplat-moz-terms }:
subplat-legal = Νομικά
subplat-legal-plaintext = { subplat-legal }:
subplat-privacy = Απόρρητο
subplat-privacy-website-plaintext = { subplat-privacy }:
cancellationSurvey = Βοηθήστε μας να βελτιώσουμε τις υπηρεσίες μας λαμβάνοντας μέρος σε αυτήν τη <a data-l10n-name="cancellationSurveyUrl">σύντομη έρευνα</a>.
# After the colon, there's a link to https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21
cancellationSurvey-plaintext = Βοηθήστε μας να βελτιώσουμε τις υπηρεσίες μας λαμβάνοντας μέρος σε αυτήν τη σύντομη έρευνα:
payment-details = Στοιχεία πληρωμής:
# Variables:
#  $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
payment-plan-invoice-number = Αριθμός παραστατικού: { $invoiceNumber }
# Variables:
#  $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
payment-plan-charged = Χρέωση: { $invoiceTotal } στις { $invoiceDateOnly }
# Variables
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
payment-plan-next-invoice = Επόμενο παραστατικό: { $nextInvoiceDateOnly }

## $paymentProviderName (String) - The brand name of the payment method, e.g. PayPal, Apple Pay, Google Pay, Link

payment-method-payment-provider = <b>Μέθοδος πληρωμής:</b> { $paymentProviderName }
payment-method-payment-provider-plaintext = Μέθοδος πληρωμής: { $paymentProviderName }

## This string displays when the type of credit card is known
## https://stripe.com/docs/payments/cards/supported-card-brands
## Variables:
##  $cardName (String) - The brand name of the credit card, e.g. American Express
##  $lastFour (String) - The last four digits of the credit card, e.g. 5309

payment-provider-card-name-ending-in-plaintext = Μέθοδος πληρωμής: { $cardName } με κατάληξη { $lastFour }
payment-provider-card-ending-in-plaintext = Μέθοδος πληρωμής: Κάρτα με κατάληξη { $lastFour }
payment-provider-card-ending-in = <b>Μέθοδος πληρωμής:</b> Κάρτα με κατάληξη { $lastFour }
payment-provider-card-ending-in-card-name = <b>Μέθοδος πληρωμής:</b> { $cardName } με κατάληξη { $lastFour }
subscription-charges-invoice-summary = Σύνοψη παραστατικού

## $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
## $invoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025

subscription-charges-invoice-number = <b>Αριθμός παραστατικού:</b> { $invoiceNumber }
subscription-charges-invoice-number-plaintext = Αριθμός παραστατικού: { $invoiceNumber }
subscription-charges-invoice-date = <b>Ημερομηνία:</b> { $invoiceDateOnly }
subscription-charges-invoice-date-plaintext = Ημερομηνία: { $invoiceDateOnly }
subscription-charges-prorated-price = Αναλογική τιμή
# $remainingAmountTotal (String) - The prorated amount of the subscription invoice, including currency, e.g. $4.00
subscription-charges-prorated-price-plaintext = Αναλογική τιμή: { $remainingAmountTotal }
subscription-charges-list-price = Τιμή καταλόγου
# $offeringPrice (String) - The list price of the subscription offering, including currency, e.g. $10.00
subscription-charges-list-price-plaintext = Τιμή καταλόγου: { $offeringPrice }
subscription-charges-credit-from-unused-time = Πίστωση από μη χρησιμοποιημένο χρόνο
# $unusedAmountTotal (String) - The credit amount from unused time of the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-from-unused-time-plaintext = Πίστωση από αχρησιμοποίητο χρόνο: { $unusedAmountTotal }
subscription-charges-subtotal = <b>Υποσύνολο</b>
# $invoiceSubtotal (String) - The amount, before discount, of the subscription invoice, including currency, e.g. $10.00
subscriptionFirstInvoiceDiscount-content-subtotal = Υποσύνολο: { $invoiceSubtotal }

## $invoiceDiscountAmount (String) - The amount of the discount of the subscription invoice, including currency, e.g. $2.00
## $discountDuration - The duration of the discount in number of months, e.g. "3" if the discount is 3-months

subscription-charges-one-time-discount = Εφάπαξ έκπτωση
subscription-charges-one-time-discount-plaintext = Εφάπαξ έκπτωση: { $invoiceDiscountAmount }
subscription-charges-repeating-discount =
    { $discountDuration ->
        [one] Έκπτωση { $discountDuration } μήνα
       *[other] Έκπτωση { $discountDuration } μηνών
    }
subscription-charges-repeating-discount-plaintext =
    { $discountDuration ->
        [one] Έκπτωση { $discountDuration } μήνα: { $invoiceDiscountAmount }
       *[other] Έκπτωση { $discountDuration } μηνών: { $invoiceDiscountAmount }
    }
subscription-charges-discount = Έκπτωση
subscription-charges-discount-plaintext = Έκπτωση: { $invoiceDiscountAmount }
subscription-charges-taxes = Φόροι και τέλη
# $invoiceTaxAmount (String) - The amount of the tax of the subscription invoice, including currency, e.g. $2.00
subscriptionCharges-content-tax-plaintext = Φόροι και τέλη: { $invoiceTaxAmount }
subscription-charges-total = <b>Σύνολο</b>
# $invoiceTotal (String) - The total amount of the subscription invoice, including currency, e.g. $10.00
subscription-charges-total-plaintext = Σύνολο: { $invoiceTotal }
subscription-charges-credit-applied = Εφαρμοσμένη πίστωση
# $creditApplied (String) - The amount of credit applied to the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-applied-plaintext = Εφαρμοσμένη πίστωση: { $creditApplied }
subscription-charges-amount-paid = <b>Πληρωτέο ποσό</b>
# $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied, including currency, e.g. $8.00
subscription-charges-amount-paid-plaintext = Πληρωτέο ποσό: { $invoiceAmountDue }
# $creditReceived (String) - The amount, after discount, of the subscription invoice, including currency, e.g. $8.00
subscription-charges-credit-received = Έχετε λάβει μια πίστωση λογαριασμού των { $creditReceived }, η οποία θα εφαρμοστεί στα μελλοντικά σας παραστατικά.

##

subscriptionSupport = Έχετε απορίες σχετικά με τη συνδρομή σας; Η <a data-l10n-name="subscriptionSupportUrl">ομάδα υποστήριξής</a> μας είναι εδώ για να σας βοηθήσει.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupport-plaintext = Έχετε απορίες για τη συνδρομή σας; Η ομάδα υποστήριξής μας είναι εδώ για να σας βοηθήσει:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSupportContact = Σας ευχαριστούμε για την εγγραφή σας στο { $productName }. Αν έχετε οποιαδήποτε απορία σχετικά με τη συνδρομή σας ή αν χρειάζεστε περισσότερες πληροφορίες σχετικά με το { $productName }, <a data-l10n-name="subscriptionSupportUrl">επικοινωνήστε μαζί μας</a>.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupportContact-plaintext = Σας ευχαριστούμε για την εγγραφή σας στο { $productName }. Αν έχετε οποιαδήποτε απορία σχετικά με τη συνδρομή σας ή αν χρειάζεστε περισσότερες πληροφορίες σχετικά με το { $productName }, επικοινωνήστε μαζί μας:
subscription-support-get-help = Λάβετε βοήθεια με τη συνδρομή σας
subscription-support-manage-your-subscription = <a data-l10n-name="manageSubscriptionUrl">Διαχειριστείτε τη συνδρομή σας</a>
# After the colon, there's a link to https://payments.firefox.com/subscriptions
subscription-support-manage-your-subscription-plaintext = Διαχειριστείτε τη συνδρομή σας:
subscription-support-contact-support = <a data-l10n-name="subscriptionSupportUrl">Επικοινωνία με την υποστήριξη</a>
# After the colon, there's a link to https://support.mozilla.com/products
subscription-support-contact-support-plaintext = Επικοινωνία με την υποστήριξη:
subscriptionUpdateBillingEnsure = Μπορείτε να εξασφαλίσετε ότι η μέθοδος πληρωμής και τα στοιχεία του λογαριασμού σας είναι ενημερωμένα <a data-l10n-name="updateBillingUrl">εδώ</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingEnsure-plaintext = Μπορείτε να εξασφαλίσετε ότι η μέθοδος πληρωμής και τα στοιχεία του λογαριασμού σας είναι ενημερωμένα εδώ:
subscriptionUpdateBillingTry = Θα δοκιμάσουμε την πληρωμή σας ξανά τις επόμενες ημέρες, αλλά ίσως χρειαστεί να μας βοηθήσετε να διορθώσουμε το πρόβλημα <a data-l10n-name="updateBillingUrl">ενημερώνοντας τα στοιχεία πληρωμής σας</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingTry-plaintext = Θα δοκιμάσουμε την πληρωμή σας ξανά τις επόμενες ημέρες, αλλά ίσως χρειαστεί να μας βοηθήσετε να διορθώσουμε το πρόβλημα ενημερώνοντας τα στοιχεία πληρωμής σας:
subscriptionUpdatePayment = Για την αποφυγή τυχόν διακοπών στην υπηρεσία σας, <a data-l10n-name="updateBillingUrl">ενημερώστε τα στοιχεία πληρωμής σας</a> το συντομότερο δυνατό.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdatePayment-plaintext = Για την αποφυγή τυχόν διακοπών στην υπηρεσία σας, ενημερώστε τα στοιχεία πληρωμής σας το συντομότερο δυνατό:
view-invoice-link-action = Προβολή παραστατικού
# Variables:
#  $invoiceLink (String) - The link to the invoice
# After the colon, there's a link to https://pay.stripe.com/
view-invoice-plaintext = Προβολή παραστατικού: { $invoiceLink }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-subject = Καλώς ορίσατε στο { $productName }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-title = Καλώς ορίσατε στο { $productName }
downloadSubscription-content-2 = Ας ξεκινήσουμε με τη χρήση όλων των δυνατοτήτων που περιλαμβάνονται στη συνδρομή σας:
downloadSubscription-link-action-2 = Έναρξη
fraudulentAccountDeletion-subject-2 = Ο { -product-mozilla-account(capitalization: "lower", case: "nom") } σας διαγράφηκε
fraudulentAccountDeletion-title = Ο λογαριασμός σας διαγράφηκε
fraudulentAccountDeletion-content-part1-v2 = Πρόσφατα, δημιουργήθηκε ένας { -product-mozilla-account(capitalization: "lower", case: "nom") } και χρεωθήκατε για μια συνδρομή με αυτήν τη διεύθυνση email. Όπως κάνουμε με όλους τους νέους λογαριασμούς, ζητήσαμε να επιβεβαιώσετε τον λογαριασμό σας επικυρώνοντας πρώτα αυτήν τη διεύθυνση email.
fraudulentAccountDeletion-content-part2-v2 = Προς το παρόν, βλέπουμε ότι ο λογαριασμός δεν επιβεβαιώθηκε ποτέ. Δεδομένου ότι αυτό το βήμα δεν ολοκληρώθηκε, δεν είμαστε σίγουροι εάν πρόκειται για εξουσιοδοτημένη συνδρομή. Συνεπώς, ο { -product-mozilla-account(capitalization: "lower", case: "nom") } που δημιουργήθηκε με αυτήν τη διεύθυνση email διαγράφηκε και η συνδρομή σας ακυρώθηκε με επιστροφή όλου του ποσού.
fraudulentAccountDeletion-contact = Εάν έχετε ερωτήσεις, επικοινωνήστε με την <a data-l10n-name="mozillaSupportUrl">ομάδα υποστήριξης</a>.
# Variables:
#  $mozillaSupportUrl (String) - Link to https://support.mozilla.org
fraudulentAccountDeletion-contact-plaintext = Εάν έχετε ερωτήσεις, επικοινωνήστε με την ομάδα υποστήριξης: { $mozillaSupportUrl }
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-subject = Η δωρεάν δοκιμαστική περίοδος για το { $productName } λήγει σύντομα
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-greeting = Αγαπητέ πελάτη του { $productName },
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the free trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-trial-ending = Η δωρεάν δοκιμαστική περίοδος έχει προγραμματιστεί να λήξει στις <strong>{ $serviceLastActiveDateOnly }</strong>.
freeTrialEndingReminder-content-trial-ending-plaintext = Η δωρεάν δοκιμαστική περίοδος έχει προγραμματιστεί να λήξει στις { $serviceLastActiveDateOnly }.
# Variables:
#   $invoiceTotal (String) - The total amount that will be charged, e.g. $9.99
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
freeTrialEndingReminder-content-auto-charge = Αν δεν κάνετε ακύρωση πριν από τότε, η συνδρομή σας θα ξεκινήσει αυτόματα και θα χρεώσουμε <strong>{ $invoiceTotal }</strong> στη μέθοδο πληρωμής του λογαριασμού σας στις <strong>{ $serviceLastActiveDateOnly }</strong>.
freeTrialEndingReminder-content-auto-charge-plaintext = Αν δεν κάνετε ακύρωση πριν από τότε, η συνδρομή σας θα ξεκινήσει αυτόματα και θα χρεώσουμε { $invoiceTotal } στη μέθοδο πληρωμής του λογαριασμού σας στις { $serviceLastActiveDateOnly }.
freeTrialEndingReminder-content-charge-heading = Λεπτομέρειες χρέωσης
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $invoiceSubtotal (String) - The subtotal amount of the subscription, e.g. $12.99
freeTrialEndingReminder-content-charge-subscription = Συνδρομή { $productName }: { $invoiceSubtotal }
freeTrialEndingReminder-content-charge-subscription-2 = Συνδρομή { $productName }
# Variables:
#   $invoiceDiscountAmount (String) - The discount amount, as a negative number, e.g. -$3.00
freeTrialEndingReminder-content-charge-discount = Έκπτωση: { $invoiceDiscountAmount }
freeTrialEndingReminder-content-charge-discount-2 = Έκπτωση
# Variables:
#   $invoiceTaxAmount (String) - The tax amount, e.g. $1.20
freeTrialEndingReminder-content-charge-tax = Φόρος: { $invoiceTaxAmount }
freeTrialEndingReminder-content-charge-tax-2 = Φόρος
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
#   $invoiceTotal (String) - The total amount due, e.g. $9.99
freeTrialEndingReminder-content-charge-total = Συνολική χρέωση στις { $serviceLastActiveDateOnly }: { $invoiceTotal }
freeTrialEndingReminder-content-charge-total-2 = Συνολική χρέωση στις { $serviceLastActiveDateOnly }
freeTrialEndingReminder-content-account-link = Μπορείτε να ελέγξετε ή να ενημερώσετε τη μέθοδο πληρωμής και τα στοιχεία του λογαριασμού σας <a data-l10n-name="freeTrialEndingReminder-update-billing">εδώ</a>.
freeTrialEndingReminder-content-account-link-plaintext = Μπορείτε να ελέγξετε ή να ενημερώσετε τη μέθοδο πληρωμής και τα στοιχεία του λογαριασμού σας εδώ:
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-cancel-link = Για να αποφύγετε τη χρέωση, κάντε ακύρωση πριν από τις <strong>{ $serviceLastActiveDateOnly }</strong>: <a data-l10n-name="freeTrialEndingReminder-cancel-subscription">Ακύρωση συνδρομής</a>
freeTrialEndingReminder-content-cancel-link-plaintext = Για να αποφύγετε τη χρέωση, κάντε ακύρωση πριν από τις { $serviceLastActiveDateOnly }:
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-thanks = Ευχαριστούμε που δοκιμάσατε το { $productName }. Εάν έχετε απορίες σχετικά με τη δοκιμαστική περίοδο ή τη συνδρομή, <a data-l10n-name="freeTrialEndingReminder-contact-support">επικοινωνήστε μαζί μας</a>.
freeTrialEndingReminder-content-thanks-plaintext = Ευχαριστούμε που δοκιμάσατε το { $productName }. Εάν έχετε απορίες σχετικά με τη δοκιμαστική περίοδο ή τη συνδρομή, επικοινωνήστε μαζί μας.
freeTrialEndingReminder-content-closing = Με εκτίμηση,
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-signature = Η ομάδα του { $productName }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
freeTrialEndingReminder-content-support-plaintext = Επικοινωνία: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionAccountDeletion-subject = Η συνδρομή σας στο { $productName } έχει ακυρωθεί
subscriptionAccountDeletion-title = Λυπούμαστε που φεύγετε
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $invoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
subscriptionAccountDeletion-content-cancelled-2 = Διαγράψατε πρόσφατα τον { -product-mozilla-account(capitalization: "lower", case: "acc") } σας. Συνεπώς, έχουμε ακυρώσει τη συνδρομή σας στο { $productName }. Η τελευταία πληρωμή των { $invoiceTotal } έγινε στις { $invoiceDateOnly }.
subscriptionAccountReminderFirst-subject = Υπενθύμιση: Ολοκληρώστε τη ρύθμιση του λογαριασμού σας
subscriptionAccountReminderFirst-title = Δεν έχετε ακόμα πρόσβαση στη συνδρομή σας
subscriptionAccountReminderFirst-content-info-3 = Πριν από λίγες ημέρες, δημιουργήσατε έναν { -product-mozilla-account(capitalization: "lower", case: "acc") } αλλά δεν τον επιβεβαιώσατε. Ελπίζουμε να ολοκληρώσετε τη ρύθμιση του λογαριασμού σας, ώστε να μπορέσετε να χρησιμοποιήσετε τη νέα σας συνδρομή.
subscriptionAccountReminderFirst-content-select-2 = Επιλέξτε «Δημιουργία κωδικού πρόσβασης» για να ορίσετε έναν νέο κωδικό πρόσβασης και να ολοκληρώσετε την επιβεβαίωση του λογαριασμού σας.
subscriptionAccountReminderFirst-action = Δημιουργία κωδικού πρόσβασης
subscriptionAccountReminderFirst-action-plaintext = { subscriptionAccountReminderFirst-action }:
subscriptionAccountReminderSecond-subject = Τελική υπενθύμιση: Ρυθμίστε τον λογαριασμό σας
subscriptionAccountReminderSecond-title-2 = Καλώς ορίσατε στη { -brand-mozilla }!
subscriptionAccountReminderSecond-content-info-3 = Πριν από λίγες ημέρες, δημιουργήσατε έναν { -product-mozilla-account(capitalization: "lower", case: "acc") } αλλά δεν τον επιβεβαιώσατε. Ελπίζουμε να ολοκληρώσετε τη ρύθμιση του λογαριασμού σας, ώστε να μπορέσετε να χρησιμοποιήσετε τη νέα σας συνδρομή.
subscriptionAccountReminderSecond-content-select-2 = Επιλέξτε «Δημιουργία κωδικού πρόσβασης» για να ορίσετε έναν νέο κωδικό πρόσβασης και να ολοκληρώσετε την επιβεβαίωση του λογαριασμού σας.
subscriptionAccountReminderSecond-action = Δημιουργία κωδικού πρόσβασης
subscriptionAccountReminderSecond-action-plaintext = { subscriptionAccountReminderSecond-action }:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-subject = Η συνδρομή σας στο { $productName } έχει ακυρωθεί
subscriptionCancellation-title = Λυπούμαστε που φεύγετε

## Variables
##   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
##   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
##   $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016

subscriptionCancellation-content-2 = Ακυρώσαμε τη συνδρομή σας στο { $productName }. Η τελευταία σας πληρωμή των { $invoiceTotal } έγινε στις { $invoiceDateOnly }.
subscriptionCancellation-outstanding-content-2 = Ακυρώσαμε τη συνδρομή σας στο { $productName }. Η τελευταία σας πληρωμή των { $invoiceTotal } θα γίνει στις { $invoiceDateOnly }.
# Variables
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionCancellation-content-continue = Η υπηρεσία σας θα συνεχιστεί μέχρι το τέλος της τρέχουσας περιόδου χρέωσης, που είναι στις { $serviceLastActiveDateOnly }.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-freeTrial-subject = Η δωρεάν δοκιμαστική περίοδος για το { $productName } έχει ακυρωθεί
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $trialEndDateOnly (String) - The date when the free trial ends, e.g. 01/20/2016
subscriptionCancellation-freeTrial-content = Η δωρεάν δοκιμαστική περίοδος του { $productName } έχει ακυρωθεί. Η πρόσβασή σας θα λήξει στις { $trialEndDateOnly }. Δεν θα χρεωθείτε.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-subject = Έχετε κάνει εναλλαγή στο { $productName }
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-switch = Κάνατε επιτυχή εναλλαγή από το { $productNameOld } στο { $productName }.
# Variables:
# $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
# $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
# $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
# $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
# $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00
subscriptionDowngrade-content-charge-info = Ξεκινώντας με τον επόμενο λογαριασμό σας, η χρέωσή σας θα αλλάξει από { $paymentAmountOld } ανά { $productPaymentCycleOld } σε { $paymentAmountNew } ανά { $productPaymentCycleNew }. Θα λάβετε επίσης μια εφάπαξ πίστωση των { $paymentProrated } λόγω της χαμηλότερης χρέωσης για τον υπολειπόμενο χρόνο: { $productPaymentCycleOld }.
# Variables:
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-install = Αν υπάρχει νέο λογισμικό που θα πρέπει να εγκαταστήσετε για να χρησιμοποιήσετε το { $productName }, θα λάβετε ξεχωριστό email με οδηγίες λήψης.
subscriptionDowngrade-content-auto-renew = Η συνδρομή σας θα ανανεώνεται αυτόματα σε κάθε περίοδο χρέωσης, εκτός αν κάνετε ακύρωση.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionEndingReminder-subject = Η συνδρομή σας στο { $productName } θα λήξει σύντομα
subscriptionEndingReminder-title = Η συνδρομή σας στο { $productName } θα λήξει σύντομα
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionEndingReminder-content-line1 = Η πρόσβασή σας στο { $productName } θα λήξει στις <strong>{ $serviceLastActiveDateOnly }</strong>.
subscriptionEndingReminder-content-line2-v2 = Εάν επιθυμείτε να συνεχίσετε να χρησιμοποιείτε το { $productName }, μπορείτε να διατηρήσετε τη συνδρομή σας στη <a data-l10n-name="subscriptionEndingReminder-subscription-management">Διαχείριση συνδρομών</a> πριν από τις <strong>{ $serviceLastActiveDateOnly }</strong>. Εάν χρειάζεστε βοήθεια, <a data-l10n-name="subscriptionEndingReminder-contact-support">επικοινωνήστε με την ομάδα υποστήριξης</a>.
subscriptionEndingReminder-content-line1-plaintext = Η πρόσβασή σας στο { $productName } θα λήξει στις { $serviceLastActiveDateOnly }.
subscriptionEndingReminder-content-line2-plaintext-v2 = Εάν επιθυμείτε να συνεχίσετε να χρησιμοποιείτε το { $productName }, μπορείτε να διατηρήσετε τη συνδρομή σας στη Διαχείριση συνδρομών πριν από τις { $serviceLastActiveDateOnly }. Εάν χρειάζεστε βοήθεια, επικοινωνήστε με την ομάδα υποστήριξης.
subscriptionEndingReminder-content-closing = Ευχαριστούμε για την πολύτιμη συνδρομή σας!
subscriptionEndingReminder-churn-title = Θέλετε να διατηρήσετε την πρόσβαση;
subscriptionEndingReminder-churn-terms = <a data-l10n-name="subscriptionEndingReminder-churn-terms">Ισχύουν ειδικοί όροι και περιορισμοί</a>
# Variables:
#  $churnTermsUrlWithUtm (String) - URL to the terms and restrictions page applied to this promotion
subscriptionEndingReminder-churn-terms-plaintext = Ισχύουν ειδικοί όροι και περιορισμοί: { $churnTermsUrlWithUtm }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
subscriptionEndingReminder-content-support-plaintext = Επικοινωνήστε με την ομάδα υποστήριξης: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-subject = Η συνδρομή σας στο { $productName } έχει ακυρωθεί
subscriptionFailedPaymentsCancellation-title = Η συνδρομή σας ακυρώθηκε
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-content = Ακυρώσαμε τη συνδρομή σας στο { $productName } επειδή απέτυχαν πολλαπλές απόπειρες πληρωμής. Για να αποκτήσετε ξανά πρόσβαση, ξεκινήστε μια νέα συνδρομή με μια ενημερωμένη μέθοδο πληρωμής.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-subject = Η πληρωμή του { $productName } επιβεβαιώθηκε
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-title = Ευχαριστούμε για τη συνδρομή σας στο { $productName }
subscriptionFirstInvoice-content-processing = Η πληρωμής σας βρίσκεται υπό επεξεργασία και ενδέχεται να χρειαστούν έως και τέσσερις εργάσιμες ημέρες για να ολοκληρωθεί.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-content-install-2 = Θα λάβετε ένα ξεχωριστό email σχετικά με το πώς να ξεκινήσετε τη χρήση του { $productName }.
subscriptionFirstInvoice-content-auto-renew = Η συνδρομή σας θα ανανεώνεται αυτόματα σε κάθε περίοδο χρέωσης, εκτός αν κάνετε ακύρωση.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionFirstInvoice-content-your-next-invoice = Το επόμενο παραστατικό σας θα εκδοθεί στις { $nextInvoiceDateOnly }.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-subject-2 = Η μέθοδος πληρωμής για το { $productName } έληξε ή λήγει σύντομα
subscriptionPaymentExpired-title-2 = Η μέθοδος πληρωμής σας έχει ή πρόκειται να λήξει
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-content-2 = Η μέθοδος πληρωμής που χρησιμοποιείτε για το { $productName } έχει ή πρόκειται να λήξει.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-subject = Η πληρωμή του { $productName } απέτυχε
subscriptionPaymentFailed-title = Δυστυχώς, αντιμετωπίζουμε πρόβλημα με την πληρωμή σας
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-content-problem = Αντιμετωπίζουμε πρόβλημα με την τελευταία σας πληρωμή για το { $productName }.
subscriptionPaymentFailed-content-outdated-1 = Η μέθοδος πληρωμής σας ενδέχεται να έχει λήξει ή η τρέχουσα μέθοδος πληρωμής σας δεν είναι ενημερωμένη.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-subject = Απαιτείται ενημέρωση των στοιχείων πληρωμής για το { $productName }
subscriptionPaymentProviderCancelled-title = Δυστυχώς, αντιμετωπίζουμε πρόβλημα με τη μέθοδο πληρωμή σας
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-content-detect = Εντοπίσαμε πρόβλημα με τη μέθοδο πληρωμής σας για το { $productName }.
subscriptionPaymentProviderCancelled-content-reason-1 = Η μέθοδος πληρωμής σας ενδέχεται να έχει λήξει ή η τρέχουσα μέθοδος πληρωμής σας δεν είναι ενημερωμένη.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-subject-2 = Η συνδρομή σας στο { $productName } έχει ενεργοποιηθεί εκ νέου
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-subject = Η δωρεάν δοκιμαστική περίοδος του { $productName } έχει ενεργοποιηθεί εκ νέου
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-title = Ευχαριστούμε για την εκ νέου ενεργοποίηση της συνδρομής σας στο { $productName }!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-title = Ευχαριστούμε για την εκ νέου ενεργοποίηση της δωρεάν δοκιμαστικής περιόδου του { $productName }!
# Variables:
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 2016/01/20
subscriptionReactivation-content = Ο κύκλος χρέωσης και η πληρωμή σας θα παραμείνουν ως έχουν. Η επόμενη χρέωση θα είναι { $invoiceTotal } στις { $nextInvoiceDateOnly }. Η συνδρομή σας θα ανανεώνεται αυτόματα σε κάθε περίοδο χρέωσης, εκτός αν κάνετε ακύρωση.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-subject = Ειδοποίηση αυτόματης ανανέωσης του { $productName }
subscriptionRenewalReminder-title = Η συνδρομή σας θα ανανεωθεί σύντομα
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-greeting = Αγαπητέ πελάτη του { $productName },
# Variables
#   $reminderLength (String) - The number of days until the current subscription is set to automatically renew, e.g. 14
subscriptionRenewalReminder-content-intro = Η τρέχουσα συνδρομή σας έχει ρυθμιστεί ώστε να ανανεωθεί αυτόματα σε { $reminderLength } ημέρες.
subscriptionRenewalReminder-content-discount-change = Το επόμενο παραστατικό σας αντικατοπτρίζει μια αλλαγή στην τιμολόγηση, καθώς μια προηγούμενη έκπτωση έληξε και εφαρμόστηκε μια νέα.
subscriptionRenewalReminder-content-discount-ending = Επειδή μια προηγούμενη έκπτωση έχει λήξει, η συνδρομή σας θα ανανεωθεί στην κανονική τιμή.
# Variables
#   $invoiceTotalExcludingTax (String) - The amount of the subscription invoice before tax, including currency, e.g. $10.00
#   $invoiceTax (String) - The tax amount of the subscription invoice, including currency, e.g. $1.29
subscriptionRenewalReminder-content-charge-with-tax-day = Τότε, η { -brand-mozilla } θα ανανεώσει την ημερήσια συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
subscriptionRenewalReminder-content-charge-with-tax-week = Τότε, η { -brand-mozilla } θα ανανεώσει την εβδομαδιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
subscriptionRenewalReminder-content-charge-with-tax-month = Τότε, η { -brand-mozilla } θα ανανεώσει τη μηνιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
subscriptionRenewalReminder-content-charge-with-tax-halfyear = Τότε, η { -brand-mozilla } θα ανανεώσει την εξαμηνιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
subscriptionRenewalReminder-content-charge-with-tax-year = Τότε, η { -brand-mozilla } θα ανανεώσει την ετήσια συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
subscriptionRenewalReminder-content-charge-with-tax-default = Τότε, η { -brand-mozilla } θα ανανεώσει τη συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotalExcludingTax } (+ { $invoiceTax } φόρος).
# Variables
#   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
subscriptionRenewalReminder-content-charge-invoice-total-day = Τότε, η { -brand-mozilla } θα ανανεώσει την ημερήσια συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-charge-invoice-total-week = Τότε, η { -brand-mozilla } θα ανανεώσει την εβδομαδιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-charge-invoice-total-month = Τότε, η { -brand-mozilla } θα ανανεώσει τη μηνιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-charge-invoice-total-halfyear = Τότε, η { -brand-mozilla } θα ανανεώσει την εξαμηνιαία συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-charge-invoice-total-year = Τότε, η { -brand-mozilla } θα ανανεώσει την ετήσια συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-charge-invoice-total-default = Τότε, η { -brand-mozilla } θα ανανεώσει τη συνδρομή σας και η μέθοδος πληρωμής του λογαριασμού σας θα χρεωθεί { $invoiceTotal }.
subscriptionRenewalReminder-content-closing = Με εκτίμηση,
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-signature = Η ομάδα του { $productName }
subscriptionReplaced-subject = Η συνδρομή σας έχει ενημερωθεί στο πλαίσιο της αναβάθμισής σας
subscriptionReplaced-title = Η συνδρομή σας έχει ενημερωθεί
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReplaced-content-replaced = Η μεμονωμένη συνδρομή σας στο { $productName } έχει αντικατασταθεί και περιλαμβάνεται στο νέο πακέτο σας.
subscriptionReplaced-content-credit = Θα λάβετε πίστωση για τυχόν αχρησιμοποίητο χρόνο από την προηγούμενη συνδρομή σας. Αυτή η πίστωση θα προστεθεί αυτόματα στον λογαριασμό σας και θα χρησιμοποιηθεί στις μελλοντικές χρεώσεις.
subscriptionReplaced-content-no-action = Δεν απαιτείται καμία ενέργεια από την πλευρά σας.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-subject = Η πληρωμή για το { $productName } ελήφθη
subscriptionSubsequentInvoice-title = Ευχαριστούμε για τη συνδρομή σας!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-content-received = Λάβαμε την τελευταία σας πληρωμή για το { $productName }.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionSubsequentInvoice-content-your-next-invoice = Το επόμενο παραστατικό σας θα εκδοθεί στις { $nextInvoiceDateOnly }.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-subject = Έχετε αναβαθμίσει στο { $productName }
subscriptionUpgrade-title = Ευχαριστούμε για την αναβάθμιση!
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-upgrade-info-2 = Κάνατε επιτυχώς αναβάθμιση στο { $productName }.

## Variables:
## $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
## $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
## $paymentTaxOld (String) - The tax amount of the previous subscription payment, including currency, e.g. $1.00
## $paymentTaxNew (String) - The tax amount of the new subscription payment, including currency, e.g. $1.00
## $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
## $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
## $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied
## $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00

subscriptionUpgrade-content-charge-prorated-1 = Έχετε χρεωθεί εφάπαξ το ποσό των { $invoiceAmountDue }, που αντικατοπτρίζει την υψηλότερη τιμή της συνδρομής σας για το υπόλοιπο αυτής της περιόδου χρέωσης ({ $productPaymentCycleOld }).
subscriptionUpgrade-content-charge-credit = Έχετε λάβει ως πίστωση λογαριασμού το ποσό των { $paymentProrated }.
subscriptionUpgrade-content-subscription-next-bill-change = Ξεκινώντας από τον επόμενο λογαριασμό σας, η τιμή της συνδρομής σας θα τροποποιηθεί.
subscriptionUpgrade-content-old-price-day = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά ημέρα.
subscriptionUpgrade-content-old-price-week = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά εβδομάδα.
subscriptionUpgrade-content-old-price-month = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά μήνα.
subscriptionUpgrade-content-old-price-halfyear = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά εξάμηνο.
subscriptionUpgrade-content-old-price-year = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά έτος.
subscriptionUpgrade-content-old-price-default = Η προηγούμενη τιμή ήταν { $paymentAmountOld } ανά διάστημα χρέωσης.
subscriptionUpgrade-content-old-price-day-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά ημέρα.
subscriptionUpgrade-content-old-price-week-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά εβδομάδα.
subscriptionUpgrade-content-old-price-month-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά μήνα.
subscriptionUpgrade-content-old-price-halfyear-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά εξάμηνο.
subscriptionUpgrade-content-old-price-year-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά έτος.
subscriptionUpgrade-content-old-price-default-tax = Η προηγούμενη τιμή ήταν { $paymentAmountOld } + { $paymentTaxOld } (φόρος) ανά διάστημα χρέωσης.
subscriptionUpgrade-content-new-price-day = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά ημέρα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-week = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά εβδομάδα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-month = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά μήνα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-halfyear = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά εξάμηνο, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-year = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά έτος, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-default = Στο εξής, θα χρεώνεστε { $paymentAmountNew } ανά διάστημα χρέωσης, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-day-dtax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά ημέρα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-week-tax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά εβδομάδα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-month-tax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά μήνα, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-halfyear-tax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά εξάμηνο, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-year-tax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά έτος, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-content-new-price-default-tax = Στο εξής, θα χρεώνεστε { $paymentAmountNew } + { $paymentTaxNew } (φόρος) ανά διάστημα χρέωσης, εξαιρουμένων των εκπτώσεων.
subscriptionUpgrade-existing = Αν κάποια από τις υπάρχουσες συνδρομές σας συμπίπτει με αυτήν την αναβάθμιση, θα τη διαχειριστούμε και θα σας στείλουμε ξεχωριστό email με τις λεπτομέρειες. Αν το νέο σας πακέτο περιλαμβάνει προϊόντα που απαιτούν εγκατάσταση, θα σας στείλουμε ξεχωριστό email με τις οδηγίες.
subscriptionUpgrade-auto-renew = Η συνδρομή σας θα ανανεώνεται αυτόματα σε κάθε περίοδο χρέωσης, εκτός αν κάνετε ακύρωση.
subscriptionsPaymentExpired-subject-2 = Η μέθοδος πληρωμής της συνδρομής σας έχει ή πρόκειται να λήξει σύντομα
subscriptionsPaymentExpired-title-2 = Η μέθοδος πληρωμής σας έχει ή πρόκειται να λήξει
subscriptionsPaymentExpired-content-2 = Η μέθοδος πληρωμής που χρησιμοποιείτε για τις πληρωμές των ακόλουθων συνδρομών έχει ή πρόκειται να λήξει.
subscriptionsPaymentProviderCancelled-subject = Απαιτείται ενημέρωση των στοιχείων πληρωμής για τις συνδρομές { -brand-mozilla }
subscriptionsPaymentProviderCancelled-title = Δυστυχώς, αντιμετωπίζουμε πρόβλημα με τη μέθοδο πληρωμής σας
subscriptionsPaymentProviderCancelled-content-detected = Εντοπίσαμε πρόβλημα με τη μέθοδο πληρωμής σας για τις ακόλουθες συνδρομές.
subscriptionsPaymentProviderCancelled-content-payment-1 = Η μέθοδος πληρωμής σας ενδέχεται να έχει λήξει ή η τρέχουσα μέθοδος πληρωμής σας δεν είναι ενημερωμένη.
