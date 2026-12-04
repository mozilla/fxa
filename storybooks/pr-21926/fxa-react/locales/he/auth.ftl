## Non-email strings

# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-body = ‏{ $code } הוא קוד האימות שלך מ־{ -brand-mozilla }. יפוג תוך 5 דקות.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to verify phone ownership when registering a recovery phone
recovery-phone-setup-sms-short-body = קוד אימות מ־{ -brand-mozilla }: ‏{ $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-body = ‏{ $code } הוא קוד השחזור שלך מ־{ -brand-mozilla }. יפוג תוך 5 דקות.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for two-step authentication
recovery-phone-signin-sms-short-body = קוד מ־{ -brand-mozilla }: ‏{ $code }
# Message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-sms-body = ‏{ $code } הוא קוד השחזור שלך מ־{ -brand-mozilla }. יפוג תוך 5 דקות.
# Shorter message sent by SMS with limited character length, please test translation with the messaging segment calculator
# https://twiliodeved.github.io/message-segment-calculator/
# Messages should be limited to one segment
# $code  - 6 digit code used to sign in with a recovery phone as backup for account password reset
recovery-phone-reset-password-short-body = קוד מ־{ -brand-mozilla }: ‏{ $code }
# Default name given to a newly added passkey, shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a passkey with this name, a number is appended (e.g. “Passkey 2”).
passkey-default-name = מפתח גישה
# Default name given to a newly added hardware security key (such as a USB or NFC key used to sign in), shown in the user's list of passkeys in account settings. Users can rename it.
# If the user already has a key with this name, a number is appended (e.g. “Security key 2”).
passkey-default-name-security-key = מפתח אבטחה
subplat-header-mozilla-logo-2 = <img data-l10n-name="subplat-mozilla-logo" alt="הסמל של { -brand-mozilla }">
subplat-footer-mozilla-logo-2 = <img data-l10n-name="mozilla-logo-footer" alt="הסמל של { -brand-mozilla }">
subplat-automated-email = אם הודעה זו הגיעה אליך בטעות, אין צורך בשום פעולה מצידך.
subplat-privacy-notice = הצהרת פרטיות
subplat-privacy-plaintext = הצהרת פרטיות:
subplat-update-billing-plaintext = { subplat-update-billing }:
# Variables:
#  $email (String) - A user's primary email address
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subplat-explainer-specific-2 = קיבלת הודעת דוא״ל זו מכיוון שלכתובת { $email } יש { -product-mozilla-account(case: "a") } ונרשמת אל { $productName }.
# Variables:
#  $email (String) - A user's primary email address
subplat-explainer-reminder-form-2 = קיבלת את הודעת הדוא״ל הזו מכיוון שלכתובת { $email } יש { -product-mozilla-account(case: "a") }.
subplat-explainer-multiple-2 = קיבלת הודעת דוא״ל זו מכיוון שלכתובת { $email } יש { -product-mozilla-account(case: "a") } ונרשמת כמינוי למספר מוצרים.
subplat-explainer-was-deleted-2 = קיבלת את הודעת הדוא״ל הזו מכיוון שהכתובת { $email } נרשמה עבור { -product-mozilla-account(case: "a") }.
subplat-manage-account-2 = ניתן לנהל את הגדרות { -product-mozilla-account(case: "the") } על־ידי ביקור ב<a data-l10n-name="subplat-account-page">דף החשבון</a> שלך.
# Variables:
#  $accountSettingsUrl (String) - URL to Account Settings
subplat-manage-account-plaintext-2 = ניתן לנהל את הגדרות { -product-mozilla-account(case: "the") } שלך על־ידי כניסה לדף החשבון שלך: { $accountSettingsUrl }
subplat-terms-policy = תנאים ומדיניות ביטול
subplat-terms-policy-plaintext = { subplat-terms-policy }:
subplat-cancel = ביטול מינוי
subplat-cancel-plaintext = { subplat-cancel }:
subplat-reactivate = הפעלת המינוי מחדש
subplat-reactivate-plaintext = { subplat-reactivate }:
subplat-update-billing = עדכון פרטי החיוב
subplat-privacy-policy = מדיניות הפרטיות של { -brand-mozilla }
subplat-privacy-policy-2 = הצהרת הפרטיות של { -product-mozilla-accounts }
subplat-privacy-policy-plaintext = { subplat-privacy-policy }:
subplat-privacy-policy-plaintext-2 = { subplat-privacy-policy-2 }:
subplat-moz-terms = תנאי השימוש של { -product-mozilla-accounts }
subplat-moz-terms-plaintext = { subplat-moz-terms }:
subplat-legal = מידע משפטי
subplat-legal-plaintext = { subplat-legal }:
subplat-privacy = פרטיות
subplat-privacy-website-plaintext = { subplat-privacy }:
cancellationSurvey = באפשרותך לעזור לנו לשפר את השירותים שלך על־ידי מילוי <a data-l10n-name="cancellationSurveyUrl">סקר קצר</a> זה.
# After the colon, there's a link to https://survey.alchemer.com/s3/6534408/Privacy-Security-Product-Cancellation-of-Service-Q4-21
cancellationSurvey-plaintext = באפשרותך לעזור לנו לשפר את השירותים שלך על־ידי מילוי סקר קצר זה:
payment-details = פרטי תשלום:
# Variables:
#  $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
payment-plan-invoice-number = מספר חשבונית: { $invoiceNumber }
# Variables:
#  $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
payment-plan-charged = חיוב של { $invoiceTotal } בתאריך { $invoiceDateOnly }
# Variables
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
payment-plan-next-invoice = החשבונית הבאה: { $nextInvoiceDateOnly }

## $paymentProviderName (String) - The brand name of the payment method, e.g. PayPal, Apple Pay, Google Pay, Link

payment-method-payment-provider = <b>אמצעי תשלום:</b> { $paymentProviderName }
payment-method-payment-provider-plaintext = אמצעי תשלום: { $paymentProviderName }

## This string displays when the type of credit card is known
## https://stripe.com/docs/payments/cards/supported-card-brands
## Variables:
##  $cardName (String) - The brand name of the credit card, e.g. American Express
##  $lastFour (String) - The last four digits of the credit card, e.g. 5309

payment-provider-card-name-ending-in-plaintext = אמצעי תשלום: { $cardName } המסתיים ב־{ $lastFour }
payment-provider-card-ending-in-plaintext = אמצעי תשלום: כרטיס המסתיים ב־{ $lastFour }
payment-provider-card-ending-in = <b>אמצעי תשלום:</b> כרטיס המסתיים ב־{ $lastFour }
payment-provider-card-ending-in-card-name = <b>אמצעי תשלום:</b> { $cardName } המסתיים ב־{ $lastFour }
subscription-charges-invoice-summary = סיכום חשבונית

## $invoiceNumber (String) - The invoice number of the subscription invoice, e.g. 8675309
## $invoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025

subscription-charges-invoice-number = <b>מספר חשבונית:</b> { $invoiceNumber }
subscription-charges-invoice-number-plaintext = מספר חשבונית: { $invoiceNumber }
subscription-charges-invoice-date = <b>תאריך:</b> { $invoiceDateOnly }
subscription-charges-invoice-date-plaintext = תאריך: { $invoiceDateOnly }
subscription-charges-prorated-price = מחיר יחסי
# $remainingAmountTotal (String) - The prorated amount of the subscription invoice, including currency, e.g. $4.00
subscription-charges-prorated-price-plaintext = מחיר יחסי: { $remainingAmountTotal }
subscription-charges-list-price = מחיר מחירון
# $offeringPrice (String) - The list price of the subscription offering, including currency, e.g. $10.00
subscription-charges-list-price-plaintext = מחיר מחירון: { $offeringPrice }
subscription-charges-credit-from-unused-time = זיכוי על זמן לא מנוצל
# $unusedAmountTotal (String) - The credit amount from unused time of the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-from-unused-time-plaintext = זיכוי על זמן לא מנוצל: { $unusedAmountTotal }
subscription-charges-subtotal = <b>סכום ביניים</b>

## $invoiceDiscountAmount (String) - The amount of the discount of the subscription invoice, including currency, e.g. $2.00
## $discountDuration - The duration of the discount in number of months, e.g. "3" if the discount is 3-months

subscription-charges-one-time-discount = הנחה חד פעמית
subscription-charges-one-time-discount-plaintext = הנחה חד פעמית: { $invoiceDiscountAmount }
subscription-charges-repeating-discount =
    { $discountDuration ->
        [one] הנחה לחודש אחד
        [two] הנחה לחודשיים
       *[other] הנחה ל־{ $discountDuration } חודשים
    }
subscription-charges-repeating-discount-plaintext =
    { $discountDuration ->
        [one] הנחה לחודש אחד: { $invoiceDiscountAmount }
        [two] הנחה לחודשיים: { $invoiceDiscountAmount }
       *[other] הנחה ל־{ $discountDuration } חודשים: { $invoiceDiscountAmount }
    }
subscription-charges-discount = הנחה
subscription-charges-discount-plaintext = הנחה: { $invoiceDiscountAmount }
subscription-charges-taxes = מיסים ועמלות
# $invoiceTaxAmount (String) - The amount of the tax of the subscription invoice, including currency, e.g. $2.00
subscriptionCharges-content-tax-plaintext = מיסים ועמלות: { $invoiceTaxAmount }
subscription-charges-total = <b>סה״כ</b>
# $invoiceTotal (String) - The total amount of the subscription invoice, including currency, e.g. $10.00
subscription-charges-total-plaintext = סה״כ: { $invoiceTotal }
subscription-charges-credit-applied = זיכוי שהוחל
# $creditApplied (String) - The amount of credit applied to the subscription invoice, including currency, e.g. $2.00
subscription-charges-credit-applied-plaintext = זיכוי שהוחל: { $creditApplied }
subscription-charges-amount-paid = <b>הסכום ששולם</b>
# $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied, including currency, e.g. $8.00
subscription-charges-amount-paid-plaintext = הסכום ששולם: { $invoiceAmountDue }
# $creditReceived (String) - The amount, after discount, of the subscription invoice, including currency, e.g. $8.00
subscription-charges-credit-received = קיבלת זיכוי בחשבון שלך בסך { $creditReceived }, אשר יחול על החשבוניות העתידיות שלך.

##

subscriptionSupport = שאלות לגבי המינוי שלך? <a data-l10n-name="subscriptionSupportUrl">צוות התמיכה</a> שלנו כאן כדי לעזור לך.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupport-plaintext = שאלות לגבי המנוי שלך? צוות התמיכה שלנו כאן כדי לעזור לך:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSupportContact = תודה שנרשמת ל־{ $productName }. אם יש לך שאלות כלשהן לגבי המינוי שלך או שיש לך צורך במידע נוסף על { $productName }, באפשרותך <a data-l10n-name="subscriptionSupportUrl">ליצור איתנו קשר</a>.
# After the colon, there's a link to https://accounts.firefox.com/support
subscriptionSupportContact-plaintext = תודה שנרשמת ל־{ $productName }. אם יש לך שאלות כלשהן לגבי המינוי שלך או שיש לך צורך במידע נוסף על { $productName }, באפשרותך ליצור איתנו קשר:
subscription-support-get-help = קבלת עזרה עם המינוי שלך
subscription-support-manage-your-subscription = <a data-l10n-name="manageSubscriptionUrl">ניהול המינוי שלך</a>
# After the colon, there's a link to https://payments.firefox.com/subscriptions
subscription-support-manage-your-subscription-plaintext = ניהול המינוי שלך:
subscription-support-contact-support = <a data-l10n-name="subscriptionSupportUrl">יצירת קשר עם התמיכה</a>
# After the colon, there's a link to https://support.mozilla.com/products
subscription-support-contact-support-plaintext = יצירת קשר עם התמיכה:
subscriptionUpdateBillingEnsure = באפשרותך לוודא שאמצעי התשלום ופרטי החשבון שלך מעודכנים <a data-l10n-name="updateBillingUrl">כאן</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingEnsure-plaintext = באפשרותך לוודא שאמצעי התשלום ופרטי החשבון שלך מעודכנים כאן:
subscriptionUpdateBillingTry = אנו ננסה את התשלום שלך שוב במהלך הימים הקרובים אך יתכן שיהיה עליך לסייע לנו לתקן זאת על־ידי <a data-l10n-name="updateBillingUrl">עדכון פרטי התשלום שלך</a>.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdateBillingTry-plaintext = אנו ננסה את התשלום שלך שוב במהלך הימים הקרובים אך יתכן שיהיה עליך לסייע לנו לתקן זאת על־ידי עדכון פרטי התשלום שלך.
subscriptionUpdatePayment = כדי למנוע הפרעה כלשהי לשירות שלך, נא <a data-l10n-name="updateBillingUrl">לעדכן את פרטי התשלום שלך</a> בהקדם האפשרי.
# After the colon, there's a link to https://accounts.firefox.com/subscriptions
subscriptionUpdatePayment-plaintext = כדי למנוע הפרעה כלשהי לשירות שלך, נא לעדכן את פרטי התשלום שלך בהקדם האפשרי:
view-invoice-link-action = הצגת חשבונית
# Variables:
#  $invoiceLink (String) - The link to the invoice
# After the colon, there's a link to https://pay.stripe.com/
view-invoice-plaintext = הצגת חשבונית: { $invoiceLink }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-subject = ברוכים הבאים אל { $productName }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
downloadSubscription-title = ברוכים הבאים אל { $productName }
downloadSubscription-content-2 = אפשר להתחיל עם כל היכולות שכלולות במינוי שלך:
downloadSubscription-link-action-2 = תחילת עבודה
fraudulentAccountDeletion-subject-2 = { -product-mozilla-account(case: "the") } שלך נמחק
fraudulentAccountDeletion-title = החשבון שלך נמחק
fraudulentAccountDeletion-content-part1-v2 = לאחרונה נוצר { -product-mozilla-account(case: "a") }, ומינוי חוייב באמצעות כתובת דוא״ל זו. כפי שאנו עושים בעת פתיחת חשבונות חדשים, ביקשנו שתאשר את החשבון שלך תחילה על־ידי אימות כתובת דוא״ל זו.
fraudulentAccountDeletion-content-part2-v2 = נכון להיום, אנחנו רואים שהחשבון מעולם לא אומת. מכיוון ששלב זה לא הושלם, איננו בטוחים אם המינוי היה מורשה. כתוצאה מכך, { -product-mozilla-account(case: "the") } המשוייך לכתובת דוא״ל זו נמחק, המינוי שלך בוטל וכל החיובים הוחזרו.
fraudulentAccountDeletion-contact = אם יש לך שאלות כלשהן, נא ליצור קשר עם <a data-l10n-name="mozillaSupportUrl">צוות התמיכה</a> שלנו.
# Variables:
#  $mozillaSupportUrl (String) - Link to https://support.mozilla.org
fraudulentAccountDeletion-contact-plaintext = אם יש לך שאלות כלשהן, נא ליצור קשר עם צוות התמיכה שלנו: { $mozillaSupportUrl }
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-subject = תקופת הניסיון החינמית שלך עבור { $productName } מסתיימת בקרוב
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-greeting = לקוח { $productName } יקר,
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the free trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-trial-ending = תקופת הניסיון החינמית שלך מתוכננת להסתיים בתאריך <strong>{ $serviceLastActiveDateOnly }</strong>.
freeTrialEndingReminder-content-trial-ending-plaintext = תקופת הניסיון החינמית שלך מתוכננת להסתיים בתאריך { $serviceLastActiveDateOnly }.
# Variables:
#   $invoiceTotal (String) - The total amount that will be charged, e.g. $9.99
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
freeTrialEndingReminder-content-auto-charge = אלא אם תבטל לפני כן, המינוי שלך יתחיל אוטומטית ונחייב <strong>{ $invoiceTotal }</strong> מאמצעי התשלום שבחשבון שלך, בתאריך <strong>{ $serviceLastActiveDateOnly }</strong>.
freeTrialEndingReminder-content-auto-charge-plaintext = אלא אם תבטל לפני כן, המינוי שלך יתחיל אוטומטית ונחייב { $invoiceTotal } מאמצעי התשלום שבחשבון שלך, בתאריך { $serviceLastActiveDateOnly }.
freeTrialEndingReminder-content-charge-heading = פרטי חיוב
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $invoiceSubtotal (String) - The subtotal amount of the subscription, e.g. $12.99
freeTrialEndingReminder-content-charge-subscription = מינוי עבור { $productName }: ‏{ $invoiceSubtotal }
freeTrialEndingReminder-content-charge-subscription-2 = מינוי עבור { $productName }
# Variables:
#   $invoiceDiscountAmount (String) - The discount amount, as a negative number, e.g. -$3.00
freeTrialEndingReminder-content-charge-discount = הנחה: { $invoiceDiscountAmount }
freeTrialEndingReminder-content-charge-discount-2 = הנחה
# Variables:
#   $invoiceTaxAmount (String) - The tax amount, e.g. $1.20
freeTrialEndingReminder-content-charge-tax = מיסים: { $invoiceTaxAmount }
freeTrialEndingReminder-content-charge-tax-2 = מיסים
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the charge will occur, e.g. January 20, 2016
#   $invoiceTotal (String) - The total amount due, e.g. $9.99
freeTrialEndingReminder-content-charge-total = סכום לתשלום בתאריך { $serviceLastActiveDateOnly }: ‏{ $invoiceTotal }
freeTrialEndingReminder-content-charge-total-2 = סכום לתשלום בתאריך { $serviceLastActiveDateOnly }
freeTrialEndingReminder-content-account-link = באפשרותך לסקור או לעדכן את אמצעי התשלום ופרטי החשבון שלך <a data-l10n-name="freeTrialEndingReminder-update-billing">כאן</a>.
freeTrialEndingReminder-content-account-link-plaintext = באפשרותך לסקור או לעדכן את אמצעי התשלום ופרטי החשבון שלך כאן:
# Variables:
#   $serviceLastActiveDateOnly (String) - The date the trial ends, e.g. January 20, 2016
freeTrialEndingReminder-content-cancel-link = כדי להימנע מחיוב, יש לבטל לפני <strong>{ $serviceLastActiveDateOnly }</strong>: <a data-l10n-name="freeTrialEndingReminder-cancel-subscription">ביטול מינוי</a>
freeTrialEndingReminder-content-cancel-link-plaintext = כדי להימנע מחיוב, יש לבטל לפני { $serviceLastActiveDateOnly }:
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-thanks = תודה שניסית את { $productName }. אם יש לך שאלות לגבי תקופת הניסיון או המינוי שלך, נא <a data-l10n-name="freeTrialEndingReminder-contact-support">ליצור איתנו קשר</a>.
freeTrialEndingReminder-content-thanks-plaintext = תודה שניסית את { $productName }. אם יש לך שאלות לגבי תקופת הניסיון או המינוי שלך, נא ליצור איתנו קשר.
freeTrialEndingReminder-content-closing = בברכה,
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
freeTrialEndingReminder-content-signature = צוות { $productName }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
freeTrialEndingReminder-content-support-plaintext = יצירת קשר איתנו: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionAccountDeletion-subject = המינוי שלך ל־{ $productName } בוטל
subscriptionAccountDeletion-title = עצוב לנו שבחרת לעזוב
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $invoiceDateOnly (String) - The date of the next invoice, e.g. 01/20/2016
subscriptionAccountDeletion-content-cancelled-2 = לאחרונה מחקת את { -product-mozilla-account(case: "the") } שלך. כתוצאה מכך, ביטלנו את מינוי ה־{ $productName } שלך. התשלום הסופי שלך בסך { $invoiceTotal } שולם בתאריך { $invoiceDateOnly }.
subscriptionAccountReminderFirst-subject = תזכורת: סיום הגדרת החשבון שלך
subscriptionAccountReminderFirst-title = אין לך עדיין אפשרות לגשת למינוי שלך
subscriptionAccountReminderFirst-content-info-3 = לפני מספר ימים יצרת { -product-mozilla-account(case: "a") } אך מעולם לא אימתת אותו. אנו מקווים שתסיים להגדיר את החשבון שלך, כדי שתהיה לך אפשרות להשתמש במינוי החדש שלך.
subscriptionAccountReminderFirst-content-select-2 = יש לבחור ב״יצירת ססמה״ כדי להגדיר ססמה חדשה ולסיים את אימות החשבון שלך.
subscriptionAccountReminderFirst-action = יצירת ססמה
subscriptionAccountReminderFirst-action-plaintext = { subscriptionAccountReminderFirst-action }:
subscriptionAccountReminderSecond-subject = תזכורת אחרונה: הגדרת החשבון שלך
subscriptionAccountReminderSecond-title-2 = ברוכים הבאים אל { -brand-mozilla }!
subscriptionAccountReminderSecond-content-info-3 = לפני מספר ימים יצרת { -product-mozilla-account(case: "a") } אך מעולם לא אימתת אותו. אנו מקווים שתסיים להגדיר את החשבון שלך, כדי שתהיה לך אפשרות להשתמש במינוי החדש שלך.
subscriptionAccountReminderSecond-content-select-2 = יש לבחור ב״יצירת ססמה״ כדי להגדיר ססמה חדשה ולסיים את אימות החשבון שלך.
subscriptionAccountReminderSecond-action = יצירת ססמה
subscriptionAccountReminderSecond-action-plaintext = { subscriptionAccountReminderSecond-action }:
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-subject = המינוי שלך ל־{ $productName } בוטל
subscriptionCancellation-title = עצוב לנו שבחרת לעזוב

## Variables
##   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
##   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
##   $invoiceDateOnly (String) - The date of the invoice, e.g. 01/20/2016

subscriptionCancellation-content-2 = ביטלנו את המינוי שלך ל־{ $productName }. התשלום הסופי שלך בסך { $invoiceTotal } שולם בתאריך { $invoiceDateOnly }.
subscriptionCancellation-outstanding-content-2 = ביטלנו את המינוי שלך ל־{ $productName }. התשלום הסופי שלך בסך { $invoiceTotal } ישולם בתאריך { $invoiceDateOnly }.
# Variables
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionCancellation-content-continue = השירות שלך ימשיך עד תום תקופת החיוב הנוכחית שלך, שהיא בתאריך { $serviceLastActiveDateOnly }.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionCancellation-freeTrial-subject = תקופת הניסיון החינמית שלך עבור { $productName } בוטלה
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $trialEndDateOnly (String) - The date when the free trial ends, e.g. 01/20/2016
subscriptionCancellation-freeTrial-content = תקופת הניסיון החינמית שלך עבור { $productName } בוטלה. הגישה שלך תסתיים בתאריך { $trialEndDateOnly }. לא יבוצע חיוב.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-subject = עברת אל { $productName }
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-switch = עברת בהצלחה מ־{ $productNameOld } ל־{ $productName }.
# Variables:
# $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
# $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
# $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
# $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
# $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00
subscriptionDowngrade-content-charge-info = החל מהחשבונית הבאה שלך, החיוב שלך ישתנה מ־{ $paymentAmountOld } ל{ $productPaymentCycleOld } ל־{ $paymentAmountNew } ל{ $productPaymentCycleNew }. באותו הזמן יבוצע זיכוי חד פעמי בסך { $paymentProrated } כדי לשקף את החיוב הנמוך ביותר עבור היתרה של ה{ $productPaymentCycleOld } הזה.
# Variables:
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionDowngrade-content-install = אם ישנה תוכנה חדשה שעליך להתקין כדי להשתמש ב־{ $productName }, תתקבל הודעת דוא״ל נפרדת עם הוראות להורדה.
subscriptionDowngrade-content-auto-renew = המינוי שלך יתחדש באופן אוטומטי בכל תקופת חיוב אלא אם בחרת לבטל.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionEndingReminder-subject = המינוי שלך ל־{ $productName } יפוג בקרוב
subscriptionEndingReminder-title = המינוי שלך ל־{ $productName } יפוג בקרוב
# Variables:
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
#   $serviceLastActiveDateOnly (String) - The date of last active service, e.g. 01/20/2016
subscriptionEndingReminder-content-line1 = הגישה שלך ל־{ $productName } תסתיים בתאריך <strong>{ $serviceLastActiveDateOnly }</strong>.
subscriptionEndingReminder-content-line2-v2 = אם ברצונך להמשיך להשתמש ב־{ $productName }, ניתן להישאר רשום כמינוי ב<a data-l10n-name="subscriptionEndingReminder-subscription-management">ניהול מינוי</a> לפני <strong>{ $serviceLastActiveDateOnly }</strong>. אם יש לך צורך בעזרה, ניתן <a data-l10n-name="subscriptionEndingReminder-contact-support">ליצור קשר עם צוות התמיכה שלנו</a>.
subscriptionEndingReminder-content-line1-plaintext = הגישה שלך ל־{ $productName } תסתיים בתאריך { $serviceLastActiveDateOnly }.
subscriptionEndingReminder-content-line2-plaintext-v2 = אם ברצונך להמשיך להשתמש ב־{ $productName }, ניתן להישאר רשום כמינוי בניהול מינוי בהגדרות החשבון לפני { $serviceLastActiveDateOnly }. אם יש לך צורך בעזרה, ניתן ליצור קשר עם צוות התמיכה שלנו.
subscriptionEndingReminder-content-closing = תודה לך על היותך מנוי מוערך!
subscriptionEndingReminder-churn-title = רוצה לשמור על הגישה?
subscriptionEndingReminder-churn-terms = <a data-l10n-name="subscriptionEndingReminder-churn-terms">כפוף לתנאים ולהגבלות</a>
# Variables:
#  $churnTermsUrlWithUtm (String) - URL to the terms and restrictions page applied to this promotion
subscriptionEndingReminder-churn-terms-plaintext = כפוף לתנאים ולהגבלות: { $churnTermsUrlWithUtm }
# Variables:
#  $subscriptionSupportUrlWithUtm (String) - URL to the subscription products support page
subscriptionEndingReminder-content-support-plaintext = יצירת קשר עם צוות התמיכה שלנו: { $subscriptionSupportUrlWithUtm }
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-subject = המינוי שלך ל־{ $productName } בוטל
subscriptionFailedPaymentsCancellation-title = המינוי שלך בוטל
#  Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFailedPaymentsCancellation-content = ביטלנו את המינוי שלך ל־{ $productName } עקב ריבוי ניסיונות תשלום כושלים. כדי לקבל שוב גישה, יש להפעיל מינוי חדש עם אמצעי תשלום מעודכן.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-subject = התשלום עבור { $productName } אומת
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-title = תודה שנרשמת ל־{ $productName }
subscriptionFirstInvoice-content-processing = התשלום שלך מעובד כעת ועשוי לארוך עד ארבעה ימי עסקים.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionFirstInvoice-content-install-2 = תישלח אליך הודעה נפרדת איך להתחיל לתפעל את { $productName }.
subscriptionFirstInvoice-content-auto-renew = המינוי שלך יתחדש באופן אוטומטי בכל תקופת חיוב אלא אם בחרת לבטל.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionFirstInvoice-content-your-next-invoice = החשבונית הבאה שלך תונפק בתאריך { $nextInvoiceDateOnly }.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-subject-2 = פג תוקף אמצעי התשלום עבור { $productName }, או שהוא יפוג בקרוב
subscriptionPaymentExpired-title-2 = פג תוקף אמצעי התשלום שלך, או שהוא יפוג בקרוב
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentExpired-content-2 = פג תוקף אמצעי התשלום המשמש אותך עבור { $productName }, או שהוא יפוג בקרוב.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-subject = התשלום עבור { $productName } נכשל
subscriptionPaymentFailed-title = נתקלנו בבעיה עם התשלום שלך, עמך הסליחה
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentFailed-content-problem = הייתה לנו בעיה עם התשלום האחרון שלך עבור { $productName }.
subscriptionPaymentFailed-content-outdated-1 = יכול להיות שפג תוקף אמצעי התשלום שלך, או שאמצעי התשלום הנוכחי שלך אינו עדכני.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-subject = נדרש עדכון פרטי תשלום עבור { $productName }
subscriptionPaymentProviderCancelled-title = נתקלנו בבעיה עם שיטת התשלום שלך, עמך הסליחה
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionPaymentProviderCancelled-content-detect = איתרנו בעיה באמצעי התשלום שלך עבור { $productName }.
subscriptionPaymentProviderCancelled-content-reason-1 = יכול להיות שפג תוקף אמצעי התשלום שלך, או שאמצעי התשלום הנוכחי שלך אינו עדכני.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-subject-2 = המינוי שלך ל־{ $productName } הופעל מחדש
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-subject = תקופת הניסיון החינמית שלך ל־{ $productName } הופעלה מחדש
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-title = תודה שהפעלת מחדש את המינוי שלך ל־{ $productName }!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReactivation-free-trial-title = תודה שהפעלת מחדש את תקופת הניסיון החינמית שלך ל־{ $productName }!
# Variables:
#  $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. 2016/01/20
subscriptionReactivation-content = מחזור החיוב והתשלום שלך יישארו זהים. החיוב הבא שלך יהיה { $invoiceTotal } בתאריך { $nextInvoiceDateOnly }. המינוי שלך יתחדש באופן אוטומטי כל תקופת חיוב אלא אם בחרת לבטל.
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-subject = הודעת חידוש אוטומטי של { $productName }
subscriptionRenewalReminder-title = המינוי שלך יחודש בקרוב
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-greeting = לקוח { $productName } יקר,
# Variables
#   $reminderLength (String) - The number of days until the current subscription is set to automatically renew, e.g. 14
subscriptionRenewalReminder-content-intro =
    { $reminderLength ->
        [one] המינוי הנוכחי שלך יתחדש באופן אוטומטי מחר.
        [two] המינוי הנוכחי שלך יתחדש באופן אוטומטי בעוד יומיים.
       *[other] המינוי הנוכחי שלך יתחדש באופן אוטומטי בעוד { $reminderLength } ימים.
    }
subscriptionRenewalReminder-content-discount-change = החשבונית הבאה שלך משקפת שינוי במחיר, מכיוון שהנחה קודמת הסתיימה והנחה חדשה הוחלה.
subscriptionRenewalReminder-content-discount-ending = מכיוון שהנחה קודמת הסתיימה, המינוי שלך יתחדש בתעריף הרגיל.
# Variables
#   $invoiceTotalExcludingTax (String) - The amount of the subscription invoice before tax, including currency, e.g. $10.00
#   $invoiceTax (String) - The tax amount of the subscription invoice, including currency, e.g. $1.29
subscriptionRenewalReminder-content-charge-with-tax-day = באותו המועד, { -brand-mozilla } יחדש את המינוי היומי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-with-tax-week = באותו המועד, { -brand-mozilla } יחדש את המינוי השבועי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-with-tax-month = באותו המועד, { -brand-mozilla } יחדש את המינוי החודשי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-with-tax-halfyear = באותו המועד, { -brand-mozilla } יחדש את המינוי החצי שנתי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-with-tax-year = באותו המועד, { -brand-mozilla } יחדש את המינוי השנתי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-with-tax-default = באותו המועד, { -brand-mozilla } יחדש את המינוי שלך וחיוב של { $invoiceTotalExcludingTax } + מס בסך { $invoiceTax } יחול על אמצעי התשלום בחשבון שלך.
# Variables
#   $invoiceTotal (String) - The amount of the subscription invoice, including currency, e.g. $10.00
subscriptionRenewalReminder-content-charge-invoice-total-day = באותו המועד, { -brand-mozilla } יחדש את המינוי היומי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-invoice-total-week = באותו המועד, { -brand-mozilla } יחדש את המינוי השבועי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-invoice-total-month = באותו המועד, { -brand-mozilla } יחדש את המינוי החודשי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-invoice-total-halfyear = באותו המועד, { -brand-mozilla } יחדש את המינוי החצי שנתי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-invoice-total-year = באותו המועד, { -brand-mozilla } יחדש את המינוי השנתי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-charge-invoice-total-default = באותו המועד, { -brand-mozilla } יחדש את המינוי שלך וחיוב של { $invoiceTotal } יחול על אמצעי התשלום בחשבון שלך.
subscriptionRenewalReminder-content-closing = בברכה,
# Variables
#   $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionRenewalReminder-content-signature = צוות { $productName }
subscriptionReplaced-subject = המינוי שלך עודכן כחלק מהשדרוג שלך
subscriptionReplaced-title = המינוי שלך עודכן
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionReplaced-content-replaced = המינוי האישי שלך ל־{ $productName } הוחלף וכעת כלול בחבילה החדשה שלך.
subscriptionReplaced-content-credit = יתקבל זיכוי עבור כל זמן שלא נוצל מהמינוי הקודם שלך. זיכוי זה יוחל באופן אוטומטי על החשבון שלך וישמש לחיובים עתידיים.
subscriptionReplaced-content-no-action = לא נדרשת כל פעולה מצידך.
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-subject = התשלום עבור { $productName } התקבל
subscriptionSubsequentInvoice-title = תודה שבחרת להיות מנוי!
# Variables:
#  $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionSubsequentInvoice-content-received = קיבלנו את התשלום האחרון שלך עבור { $productName }.
# Variables:
#  $nextInvoiceDateOnly (String) - The date of the next invoice, e.g. August 28, 2025
subscriptionSubsequentInvoice-content-your-next-invoice = החשבונית הבאה שלך תונפק בתאריך { $nextInvoiceDateOnly }.
# Variables:
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-subject = שידרגת ל־{ $productName }
subscriptionUpgrade-title = תודה ששידרגת!
# Variables:
# $productNameOld (String) - The name of the previously subscribed product, e.g. Mozilla VPN
# $productName (String) - The name of the new subscribed product, e.g. Mozilla VPN
subscriptionUpgrade-upgrade-info-2 = שודרגת בהצלחה ל־{ $productName }.

## Variables:
## $paymentAmountOld (String) - The amount of the previous subscription payment, including currency, e.g. $10.00
## $paymentAmountNew (String) - The amount of the new subscription payment, including currency, e.g. $10.00
## $paymentTaxOld (String) - The tax amount of the previous subscription payment, including currency, e.g. $1.00
## $paymentTaxNew (String) - The tax amount of the new subscription payment, including currency, e.g. $1.00
## $productPaymentCycleNew (String) - The interval of time from the end of one payment statement date to the next payment statement date of the new subscription, e.g. month
## $productPaymentCycleOld (String) - The interval of time from the end of one payment statement date to the next payment statement date of the old subscription, e.g. month
## $invoiceAmountDue (String) - The total that the customer owes after all credits, discounts, and taxes have been applied
## $paymentProrated (String) - The one time fee to reflect the higher charge for the remainder of the payment cycle, including currency, e.g. $10.00

subscriptionUpgrade-content-charge-prorated-1 = חויבת בתשלום חד פעמי בסך { $invoiceAmountDue } כדי לשקף את המחיר הגבוה יותר של המינוי שלך למשך שארית תקופת החיוב הזו ({ $productPaymentCycleOld }).
subscriptionUpgrade-content-charge-credit = קיבלת זיכוי בחשבון שלך בסכום של { $paymentProrated }.
subscriptionUpgrade-content-subscription-next-bill-change = החל מהחשבונית הבאה שלך, מחיר המינוי שלך ישתנה.
subscriptionUpgrade-content-old-price-day = התעריף הקודם היה { $paymentAmountOld } ליום.
subscriptionUpgrade-content-old-price-week = התעריף הקודם היה { $paymentAmountOld } לשבוע.
subscriptionUpgrade-content-old-price-month = התעריף הקודם היה { $paymentAmountOld } לחודש.
subscriptionUpgrade-content-old-price-halfyear = התעריף הקודם היה { $paymentAmountOld } ל־6 חודשים.
subscriptionUpgrade-content-old-price-year = התעריף הקודם היה { $paymentAmountOld } לשנה.
subscriptionUpgrade-content-old-price-default = התעריף הקודם היה { $paymentAmountOld } לכל מרווח חיוב.
subscriptionUpgrade-content-old-price-day-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } ליום.
subscriptionUpgrade-content-old-price-week-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } לשבוע.
subscriptionUpgrade-content-old-price-month-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } לחודש.
subscriptionUpgrade-content-old-price-halfyear-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } ל־6 חודשים.
subscriptionUpgrade-content-old-price-year-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } לשנה.
subscriptionUpgrade-content-old-price-default-tax = התעריף הקודם היה { $paymentAmountOld } + מס בסך { $paymentTaxOld } לכל מרווח חיוב.
subscriptionUpgrade-content-new-price-day = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } ליום, לא כולל הנחות.
subscriptionUpgrade-content-new-price-week = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } לשבוע, לא כולל הנחות.
subscriptionUpgrade-content-new-price-month = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } לחודש, לא כולל הנחות.
subscriptionUpgrade-content-new-price-halfyear = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } ל־6 חודשים, לא כולל הנחות.
subscriptionUpgrade-content-new-price-year = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } לשנה, לא כולל הנחות.
subscriptionUpgrade-content-new-price-default = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } לכל מרווח חיוב, לא כולל הנחות.
subscriptionUpgrade-content-new-price-day-dtax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } ליום, לא כולל הנחות.
subscriptionUpgrade-content-new-price-week-tax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } לשבוע, לא כולל הנחות.
subscriptionUpgrade-content-new-price-month-tax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } לחודש, לא כולל הנחות.
subscriptionUpgrade-content-new-price-halfyear-tax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } ל־6 חודשים, לא כולל הנחות.
subscriptionUpgrade-content-new-price-year-tax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } לשנה, לא כולל הנחות.
subscriptionUpgrade-content-new-price-default-tax = מעתה והלאה, יבוצע חיוב של { $paymentAmountNew } + מס בסך { $paymentTaxNew } לכל מרווח חיוב, לא כולל הנחות.
subscriptionUpgrade-existing = אם יש לך מינויים קיימים החופפים לשדרוג זה, נטפל בהם ונשלח לך הודעת דוא״ל נפרדת עם הפרטים. אם התוכנית החדשה שלך כוללת מוצרים הדורשים התקנה, נשלח לך דוא״ל נפרד עם הוראות התקנה.
subscriptionUpgrade-auto-renew = המינוי שלך יתחדש באופן אוטומטי בכל תקופת חיוב אלא אם בחרת לבטל.
subscriptionsPaymentExpired-subject-2 = פג תוקף אמצעי התשלום עבור המינויים שלך, או שהוא יפוג בקרוב
subscriptionsPaymentExpired-title-2 = פג תוקף אמצעי התשלום שלך, או שהוא יפוג בקרוב
subscriptionsPaymentExpired-content-2 = פג תוקף אמצעי התשלום המשמש אותך לביצוע תשלומים עבור המינויים הבאים, או שהוא יפוג בקרוב.
subscriptionsPaymentProviderCancelled-subject = נדרש עדכון פרטי תשלום עבור מינויים של { -brand-mozilla }
subscriptionsPaymentProviderCancelled-title = נתקלנו בבעיה עם שיטת התשלום שלך, עמך הסליחה
subscriptionsPaymentProviderCancelled-content-detected = איתרנו בעיה באמצעי התשלום שלך עבור המינויים הבאים.
subscriptionsPaymentProviderCancelled-content-payment-1 = יכול להיות שפג תוקף אמצעי התשלום שלך, או שאמצעי התשלום הנוכחי שלך אינו עדכני.
