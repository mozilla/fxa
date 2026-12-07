



-brand-mozilla = Mozilla
-brand-firefox = Firefox
-product-firefox-accounts =
    { $case ->
        [dat] Firefox-ანგარიშებს
        [gen] Firefox-ანგარიშების
        [ben] Firefox-ანგარიშებისთვის
        [loc] Firefox-ანგარიშებზე
        [ins] Firefox-ანგარიშებით
        [add] Firefox-ანგარიშებთან
       *[nom] Firefox-ანგარიშები
    }
-product-mozilla-account =
    { $case ->
        [dat] Mozilla-ანგარიშს
        [gen] Mozilla-ანგარიშის
        [ben] Mozilla-ანგარიშისთვის
        [loc] Mozilla-ანგარიშზე
        [ins] Mozilla-ანგარიშით
        [add] Mozilla-ანგარიშთან
       *[nom] Mozilla-ანგარიში
    }
-product-mozilla-accounts =
    { $case ->
        [dat] Mozilla-ანგარიშებს
        [gen] Mozilla-ანგარიშების
        [ben] Mozilla-ანგარიშებისთვის
        [loc] Mozilla-ანგარიშებზე
        [ins] Mozilla-ანგარიშებით
        [add] Mozilla-ანგარიშებთან
       *[nom] Mozilla-ანგარიშები
    }
-product-firefox-account =
    { $case ->
        [dat] Firefox-ანგარიშს
        [gen] Firefox-ანგარიშის
        [ben] Firefox-ანგარიშისთვის
        [loc] Firefox-ანგარიშზე
        [ins] Firefox-ანგარიშით
        [add] Firefox-ანგარიშთან
       *[nom] Firefox-ანგარიში
    }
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

app-something-went-wrong-heading = რაღაც ხარვეზი წარმოიქმნა
app-something-went-wrong-message = უკვე გვაცნობეს ამ ხარვეზის შესახებ. განაახლეთ გვერდი, რომ ხელახლა სცადოთ.
app-error-id = შეცდომის ID: { $errorId }
app-error-details-summary = შეცდომის შესახებ
app-query-parameter-err-heading = არასწორი მოთხოვნა: გამოძახების უმართებულო პარამეტრები


app-footer-mozilla-logo-label = { -brand-mozilla }-ლოგო
app-footer-privacy-notice = საიტის პირადი მონაცემების დაცვის განაცხადი
app-footer-terms-of-service = გამოყენების პირობები


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = გახსნა ახალ ფანჯარაში


app-loading-spinner-aria-label-loading = იტვირთება…


app-logo-alt-3 =
    .alt = { -brand-mozilla }-m-ლოგო



resend-code-success-banner-heading = ახალი კოდი გამოიგზავნა თქვენს ელფოსტაზე.
resend-link-success-banner-heading = ახალი ბმული გამოიგზავნა თქვენს ელფოსტაზე.
resend-success-banner-description = დაამატეთ { $accountsEmail } ნაცნობ მისამართებში შეტყობინებების შეუფერხებლად მიღებისთვის.


button-back-aria-label = უკან
button-back-title = უკან


recovery-key-download-button-v4 = ჩამოტვირთეთ და განაგრძეთ
recovery-key-pdf-download-error = სამწუხაროდ, ხარვეზი წარმოიშვა ანგარიშის აღდგენის გასაღების ჩამოტვირთვისას.


button-passkey-signin = შესვლა საშვით
button-passkey-signin-loading = უსაფრთხო შესვლა…


dark-mode-toggle-light = ნათელი
dark-mode-toggle-dark = მუქი
dark-mode-toggle-system = სისტემის
dark-mode-toggle-label = იერსახის გადართვა


datablock-download =
    .message = ჩამოიტვირთა
datablock-copy =
    .message = ასლი აღებულია
datablock-print =
    .message = ამოიბეჭდა


datablock-copy-success =
    { $count ->
        [one] კოდის ასლი აღებულია
       *[other] კოდების ასლი აღებულია
    }
datablock-download-success =
    { $count ->
        [one] კოდი ჩამოტვირთულია
       *[other] კოდები ჩამოტვირთულია
    }
datablock-print-success =
    { $count ->
        [one] კოდი ამობეჭდილია
       *[other] კოდები ამობეჭდილია
    }


datablock-inline-copy =
    .message = ასლი აღებულია


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (მიახლოებით)
device-info-block-location-region-country = { $region }, { $country } (მიახლოებით)
device-info-block-location-city-country = { $city }, { $country } (მიახლოებით)
device-info-block-location-country = { $country } (მიახლოებით)
device-info-block-location-unknown = მდებარეობა უცნობია
device-info-browser-os = { $browserName } სისტემაზე { $genericOSName }
device-info-browser-device = { $browserName } მოწყობ. { $deviceName }
device-info-ip-address = IP-მისამართი: { $ipAddress }


firefox-promo-banner-mobile-heading = გადმოწერეთ { -brand-firefox } სადაც არ უნდა იყოთ
firefox-promo-banner-mobile-description = დაასინქრონეთ ჩანართები, სანიშნები და პაროლები თქვენს მოწყობილობებზე. ამასთანავე, ყველაფერი უსაფრთხოდ დარჩება დაშიფრული.
firefox-promo-banner-mobile-cta = მოწყობილობის დაკავშირება
firefox-promo-banner-switch-heading = სწრაფი გადართვა. იოლი გამართვა.
firefox-promo-banner-switch-description = როცა { -brand-firefox }-ზე გადახვალთ, შეგეძლებათ თან წაიყოლოთ თქვენი სანიშნები, პაროლები, ისტორია და სხვ., რომ შეუფერხებლად დაიწყოთ გვერდების მონახულება.
firefox-promo-banner-switch-cta = გადასვლა { -brand-firefox }-ზე


footer-nav-label = ბოლოსართი
footer-help-link = დახმარება
footer-preferences-button = ენა და იერსახე
footer-preferences-button-language = ენა
footer-preferences-button-theme = იერსახე
footer-theme-legend = იერსახე


form-password-with-inline-criteria-signup-new-password-label =
    .label = პაროლი
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = გაიმეორეთ პაროლი
form-password-with-inline-criteria-signup-submit-button = ანგარიშის შექმნა
form-password-with-inline-criteria-reset-new-password =
    .label = ახალი პაროლი
form-password-with-inline-criteria-confirm-password =
    .label = დაადასტურეთ პაროლი
form-password-with-inline-criteria-reset-submit-button = შეიყვანეთ ახალი პაროლი
form-password-with-inline-criteria-old-password-label =
    .label = ძველი პაროლი
form-password-with-inline-criteria-change-password-submit-button = პაროლის შეცვლა
form-password-with-inline-criteria-set-password-new-password-label =
    .label = პაროლი
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = გაიმეორეთ პაროლი
form-password-with-inline-criteria-set-password-submit-button = დასინქ. დაწყება
form-password-with-inline-criteria-match-error = პაროლები არ ემთხვევა
form-password-with-inline-criteria-sr-too-short-message = პაროლი არანაკლებ 8 სიმბოლოსგან უნდა შედგებოდეს.
form-password-with-inline-criteria-sr-not-email-message = პაროლი არ უნდა შეიცავდეს თქვენს ელფოსტას.
form-password-with-inline-criteria-sr-not-common-message = პაროლი არ ემთხვეოდეს ხშირად გამოყენებულს.
form-password-with-inline-criteria-sr-requirements-met = შეყვანილი პაროლი აკმაყოფილებს ყველა მოთხოვნას.
form-password-with-inline-criteria-sr-passwords-match = შეყვანილი პაროლები ემთხვევა.


form-verify-code-default-error = ველის შევსება აუცილებელია


form-verify-totp-disabled-button-title-numeric = შეიყვანეთ { $codeLength }-ნიშნა კოდი, რომ განაგრძოთ
form-verify-totp-disabled-button-title-alphanumeric = შეიყვანეთ { $codeLength }-სიმბოლოიანი კოდი, რომ განაგრძოთ
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = { -brand-firefox }-ანგარიშის აღდგენის გასაღები
get-data-trio-title-backup-verification-codes = შესვლის სამარქაფო კოდები
get-data-trio-download-2 =
    .aria-label = ჩამოტვირთვა
    .title = ჩამოტვირთვა
get-data-trio-copy-2 =
    .aria-label = ასლი
    .title = ასლი
get-data-trio-print-2 =
    .aria-label = ამობეჭდვა
    .title = ამობეჭდვა


alert-icon-aria-label =
    .aria-label = ცნობა
icon-attention-aria-label =
    .aria-label = ყურადღება
icon-warning-aria-label =
    .aria-label = გაფრთხილება
authenticator-app-aria-label =
    .aria-label = დამმოწმებელი პროგრამა
backup-codes-icon-aria-label-v2 =
    .aria-label = შესვლის სამარქაფო კოდები ამოქმედებულია
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = შესვლის სამარქაფო კოდები გათიშულია
backup-recovery-sms-icon-aria-label =
    .aria-label = აღდგენის SMS ჩართულია
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = აღდგენის SMS გათიშულია
canadian-flag-icon-aria-label =
    .aria-label = კანადის დროშა
checkmark-icon-aria-label =
    .aria-label = მონიშვნა
checkmark-success-icon-aria-label =
    .aria-label = შესრულდა
checkmark-enabled-icon-aria-label =
    .aria-label = ჩართულია
chevron-right-icon-aria-label =
    .aria-label = ისარი მარჯვნივ
close-icon-aria-label =
    .aria-label = შეტყობინების დახურვა
code-icon-aria-label =
    .aria-label = კოდი
edit-icon-aria-label =
    .aria-label = ჩასწორება
error-icon-aria-label =
    .aria-label = შეცდომა
info-icon-aria-label =
    .aria-label = ცნობა
usa-flag-icon-aria-label =
    .aria-label = შეერთებული შტატების დროშა
icon-loading-arrow-aria-label =
    .aria-label = იტვირთება
icon-passkey-aria-label =
    .aria-label = საშვი
hearts-broken-image-aria-label =
    .aria-label = კომპიუტერი, მობილური ტელეფონი და თითოეულ მათგანზე გამოსახული გატეხილი გული
hearts-verified-image-aria-label =
    .aria-label = კომპიუტერი, მობილური ტელეფონი, პლანშეტი და თითოეულ მათგანზე გამოსახული მფეთქავი გული
signin-recovery-code-image-description =
    .aria-label = დოკუმენტი დაფარული ტექსტით
signin-totp-code-image-label =
    .aria-label = მოწყობილობა დაფარული 6-ციფრიანი კოდით.
security-shield-aria-label =
    .aria-label = გამოსახულებაზე წარმოდგენილი ანგარიშის აღდგენის გასაღები.
recovery-key-image-aria-label =
    .aria-label = გამოსახულებაზე წარმოდგენილი ანგარიშის აღდგენის გასაღები.
password-image-aria-label =
    .aria-label = პაროლის აკრეფის გამოსახულება.
lightbulb-aria-label =
    .aria-label = გამოსახულებაზე წარმოდგენილია მინიშნების შექმნა საცავისთვის
email-code-image-aria-label =
    .aria-label = კოდის შემცველი ელფოსტის გამოსახულება.
recovery-phone-image-description =
    .aria-label = მობილური მოწყობილობა, რომელიც კოდს იღებს ტექსტური შეტყობინებით.
recovery-phone-code-image-description =
    .aria-label = მობილურ მოწყობილობაზე მიღებული კოდი.
backup-recovery-phone-image-aria-label =
    .aria-label = მობილური მოწყობილობა SMS-შეტყობინების მიღების შესაძლებლობით
backup-authentication-codes-image-aria-label =
    .aria-label = მოწყობილობის ეკრანი კოდებით
sync-clouds-image-aria-label =
    .aria-label = ღრუბლები სინქრონიზაციის ხატულით
confetti-falling-image-aria-label =
    .aria-label = მოძრავი ტკბილეულობის ცვენა
vpn-welcome-image-aria-label =
    .aria-label = { -brand-firefox } ფანჯარა წრიული სამკერდით, რომელზეც ჩანს მწვანე მონიშვნა და „VPN“, მიუთითებს, რომ VPN მოქმედია.
sync-devices-image-aria-label =
    .aria-label = კომპიუტერის ბრაუზერის ფანჯარა და მობილური ტელეფონი, ორივე დასინქრონებულია და თილისმა { -brand-firefox } მათ გვერდითაა
firefox-wordmark-image-aria-label =
    .aria-label = { -brand-firefox }-ლოგო
password-success-image-aria-label =
    .aria-label = გამოსახულება, რომლითაც ნაჩვენებია პაროლის წარმატებით შეცვლა.


inline-recovery-key-setup-signed-in-firefox-2 = შესული ხართ, მოგესალმებათ { -brand-firefox }.
inline-recovery-key-setup-create-header = დაიცავით თქვენი ანგარიში
inline-recovery-key-setup-create-subheader = გცალიათ ორი წამი თქვენი მონაცემების დასაცავად?
inline-recovery-key-setup-info = შექმენით ანგარიშის აღდგენის გასაღები, რომ შეძლოთ ბრაუზერის დასინქრონებული მონაცემების აღდგენა, თუ დაგავიწყდებათ პაროლი.
inline-recovery-key-setup-start-button = ანგარიშის აღდგენის გასაღების შექმნა
inline-recovery-key-setup-later-button = შეხსენება მოგვიანებით


input-password-hide = პაროლის დამალვა
input-password-show = პაროლის ჩვენება
input-password-hide-aria-2 = თქვენი პაროლი ამჟამად ხილულია ეკრანზე.
input-password-show-aria-2 = თქვენი პაროლი ამჟამად დაფარულია.
input-password-sr-only-now-visible = თქვენი პაროლი ახლა ხილულია ეკრანზე.
input-password-sr-only-now-hidden = თქვენი პაროლი ახლა დაფარულია.


input-phone-number-country-list-aria-label = ქვეყნის არჩევა
input-phone-number-enter-number = მიუთითეთ ტელეფონის ნომერი
input-phone-number-country-united-states = შეერთებული შტატები
input-phone-number-country-canada = კანადა


reset-pwd-link-damaged-header = პაროლის გასანულებელი ბმული დაზიანებულია
signin-link-damaged-header = დასადასტურებელი ბმული დაზიანებულია
report-signin-link-damaged-header = ბმული დაზიანებულია
report-signin-link-damaged-page-title = დაზიანებული ბმულის მოხსენება
reset-pwd-link-damaged-message = ბმულს, რომელზეც გადახვედით, აკლია სიმბოლოები ან დაზიანდა თქვენი ელფოსტის პროგრამიდან აღებისას. ყურადღებით გადმოიტანეთ მისამართი და კვლავ სცადეთ.


link-expired-new-link-button = ახალი ბმულის მიღება


remember-password-text = გაგახსენდათ პაროლი?
remember-password-passkey-text = გაქვთ საშვი, თუ გაგახსენდათ თქვენი პაროლი?
remember-password-signin-link = შესვლა


locale-toggle-select-label = ენის არჩევა
locale-toggle-browser-default = ბრაუზერის ნაგულისხმევი
error-bad-request = გაუმართავი მოთხოვნა
error-bad-request-page-title = უმართებულო მოთხოვნა


pair-unsupported-hint-heading = მიერთების დასრულება პროგრამაში
pair-unsupported-hint-step-close-page = გვერდის დახურვა
pair-unsupported-hint-step-app-menu = შეეხეთ <b>აპის მენიუს</b>
pair-unsupported-hint-step-sign-in = <b>შედით</b>, შემდეგ კი წააკითხეთ კოდი
pair-unsupported-hint-learn-more-link = ვრცლად


password-strength-long-instruction = აირჩიეთ ძლიერი პაროლი, რომელიც არ გამოგიყენებიათ სხვა საიტებზე. დარწმუნდით, რომ აკმაყოფილებს უსაფრთხოების მოთხოვნებს:
password-strength-short-instruction = აირჩიეთ მძლავრი პაროლი:
password-strength-inline-min-length = სულ მცირე 8 სიმბოლო
password-strength-inline-not-email = თქვენი ელფოსტის გარდა
password-strength-inline-not-common = ხშირად გამოყენებული პაროლის გარდა
password-strength-inline-confirmed-must-match = დამადასტურებელი ემთხვევა ახალ პაროლს
password-strength-inline-passwords-match = პაროლები ემთხვევა


promo-qr-mobile-heading = თქვენი ტელეფონი. თქვენი წესები.
promo-qr-mobile-heading-treatment-a = განაგრძეთ იქიდან, სადაც შეჩერდით, საითკენაც არ უნდა მიემართებოდეთ
promo-qr-mobile-heading-treatment-b = თქვენი ჩანართები და სხვა მონაცემები გელოდებათ თქვენს ტელეფონზე
promo-qr-mobile-heading-treatment-c = ბრაუზერი, რომელსაც ენდობით, თქვენს ტელეფონზე
promo-qr-mobile-heading-treatment-d = იგივე { -brand-firefox }. განსხვავებულ ეკრანზე.
promo-qr-mobile-heading-treatment-e = თქვენი პირადულობა აქ არ უნდა შეწყდეს
promo-qr-mobile-heading-treatment-f = გახადეთ გვერდების მონახულება მეტად პირადი
promo-qr-mobile-heading-treatment-g = ტელეფონზე უწესრიგობის მეტად შემცირებაც შეიძლება
promo-qr-mobile-heading-treatment-h = გვერდების უფრო მშვიდად მონახულება, გზაში ყოფნისას
promo-qr-mobile-description-v2 = წააკითხეთ მობილურზე ჩამოსატვირთად
promo-qr-mobile-qr-alt =
    .alt = QR-კოდი, რომლითაც ჩამოიტვირთება მობილური { -brand-firefox }. მიუშვირეთ ტელეფონის კამერა ეკრანის ქვემოთა მარჯვენა მხარეს.


account-recovery-notification-cta = შექმნა
account-recovery-notification-header-value = ნუ დაკარგავთ მონაცემებს პაროლის დავიწყებისას
account-recovery-notification-header-description = შექმენით ანგარიშის აღდგენის გასაღები და შეგეძლებათ ბრაუზერის დასინქრონებული მონაცემების აღდგენა, თუ დაგავიწყდებათ პაროლი.
recovery-phone-promo-cta = აღდგენის ტელეფონის დამატება
recovery-phone-promo-heading = გამოიყენეთ დაცვის დამატებითი დონე თქვენს ანგარიშზე აღდგენის ტელეფონით
recovery-phone-promo-description = ახლა უკვე შეგიძლიათ ანგარიშზე შესვლისთვის მიიღოთ ერთჯერადი პაროლი SMS-ის საშუალებით, თუ ვერ ახერხებთ ორბიჯიანი შესვლის დამმოწმებელი პროგრამით სარგებლობას.
recovery-phone-promo-info-link = იხილეთ ვრცლად აღდგენისა და SIM-ბარათის შენაცვლების საფრთხეების შესახებ
promo-banner-dismiss-button =
    .aria-label = ამ ცნობის აცილება


ready-complete-set-up-instruction = დაასრულეთ გამართვა ახალი პაროლის შეყვანით სხვა მოწყობილობაზე, რომელზეც აყენია { -brand-firefox }.
manage-your-account-button = ანგარიშის მართვა
ready-use-service = ყველაფერი მზადაა, რომ გამოიყენოთ { $serviceName }
ready-use-service-default = ყველაფერი მზადაა ანგარიშის პარამეტრების გასამართად
ready-account-ready = თქვენი ანგარიში მზადაა!
ready-continue = განაგრძეთ
sign-in-complete-header = შესვლა დადასტურებულია
sign-up-complete-header = ანგარიში დადასტურებულია
primary-email-verified-header = მთავარი ელფოსტა დამოწმებულია
sign-in-complete-page-title = შესვლა დადასტურებულია
sign-up-complete-page-title = ანგარიში დამოწმებულია
primary-email-verified-page-title = მთავარი ელფოსტა დამოწმებულია


flow-recovery-key-download-storage-ideas-heading-v2 = ადგილები გასაღების შესანახად:
flow-recovery-key-download-storage-ideas-folder-v2 = საქაღალდე დაცულ მოწყობილობაზე
flow-recovery-key-download-storage-ideas-cloud = სანდო ღრუბლოვანი საცავი
flow-recovery-key-download-storage-ideas-print-v2 = ფიზიკურად ამობეჭდილი ასლი
flow-recovery-key-download-storage-ideas-pwd-manager = პაროლების მმართველი


flow-recovery-key-hint-header-v2 = დაამატეთ მინიშნება გასაღების ადვილად საპოვნელად
flow-recovery-key-hint-message-v3 = ეს მინიშნება დაგეხმარებათ, გაიხსენოთ, სად შეინახეთ თქვენი ანგარიშის აღდგენის გასაღები. იხილავთ, პაროლის განულებისას მონაცემების აღსადგენად.
flow-recovery-key-hint-input-v2 =
    .label = შეიყვანეთ მინიშნება (არასავალდებულო)
flow-recovery-key-hint-cta-text = დასრულება
flow-recovery-key-hint-char-limit-error = მინიშნება უნდა შეიცავდეს არაუმეტეს 255 სიმბოლოს.
flow-recovery-key-hint-unsafe-char-error = მინიშნება არ უნდა შეიცავდეს საფრთხის შემცველ უნიკოდ-სიმბოლოებს. მისაღებია მხოლოდ ასოები, ციფრები და სასვენი ნიშნები.


password-reset-warning-icon = გაფრთხილება
password-reset-chevron-expanded = გაფრთხილების აკეცვა
password-reset-chevron-collapsed = გაფრთხილების გაშლა
password-reset-warning-review-sign-in-options = გადახედეთ შესვლის გზებს ბრაუზერის მონაცემთა შესანარჩუნებლად
password-reset-warning-have-key = გაქვთ ანგარიშის აღდგენის გასაღების?
password-reset-warning-use-key-link-v2 = გამოიყენეთ პაროლის გასანულებლად მონაცემების დაკარგვის გარეშე
password-reset-warning-signed-in-device = ჯერ კიდევ შესულია სხვა მოწყობილობიდან?
password-reset-warning-signed-in-device-description = თქვენი ბრაუზერის მონაცემები შესაძლოა ჯერ კიდევ იყოს ხელმისაწვდომი. გაანულეთ პაროლი, შემდეგ შედით იმ მოწყობილობაზე მონაცემების აღდგენისა და დასინქრონებისთვის.
password-reset-warning-restore-data-link = იხილეთ, როგორ უნდა აღდგეს ბრაუზერის მონაცემები შესული მოწყობილობიდან
password-reset-warning-new-device = ახალ მოწყობილობას იყენებთ, მაგრამ ძველთან წვდომა ვერ ხერხდება?
password-reset-warning-new-device-description = პაროლის განულების შემდგომ, თქვენი დაშიფრული მონაცემები, რომელსაც { -brand-firefox } ინახავს სერვერებზე, ვეღარ აღდგება.


alert-bar-close-message = შეტყობინების დახურვა


avatar-your-avatar =
    .alt = თქვენი ავატარი
avatar-default-avatar =
    .alt = ნაგულისხმევი ავატარი


bento-menu-title-3 = { -brand-mozilla }-ს ნაწარმი
bento-menu-tagline = { -brand-mozilla }-ს მეტი ნაწარმი თქვენი პირადულობის დასაცავად
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = { -brand-firefox }-ბრაუზერი კომპიუტერისთვის
bento-menu-firefox-mobile = { -brand-firefox }-ბრაუზერი მობილურისთვის
bento-menu-made-by-mozilla = ქმნის { -brand-mozilla }


connect-another-fx-mobile = მიიღეთ { -brand-firefox } მობილურზე ან ტაბლეტზე
connect-another-find-fx-mobile-2 = მონახეთ { -brand-firefox }, გახსენით { -google-play } და { -app-store }.
connect-another-play-store-image-2 =
    .alt = ჩამოტვირთეთ { -brand-firefox }, იხილეთ { -google-play }
connect-another-app-store-image-3 =
    .alt = ჩამოტვირთეთ { -brand-firefox }, იხილეთ { -app-store }


cs-heading = დაკავშირებული მომსახურებები
cs-description = ყველაფერი, რასაც იყენებთ და რაშიც შესული ხართ.
cs-cannot-refresh =
    სამწუხაროდ, რაღაც შეცდომა წარმოიშვა სიის განახლებისას დაკავშირებული 
    მომსახურებების.
cs-cannot-disconnect = კლიენტი ვერ მოიძებნა, გამოთიშვა შეუძლებელია
cs-logged-out-2 = გამოთიშულია { $service }
cs-refresh-button =
    .title = დაკავშირებული მომსახურებების განახლება
cs-connect-device-button = მოწყობილობის დაკავშირება
cs-missing-device-help = აკლია რამე ან გამეორებულია?
cs-disconnect-sync-heading = გამოთიშვა სინქრონიზაციიდან


cs-disconnect-sync-content-3 =
    მონახულებული გვერდების მონაცემებს შეინარჩუნებს <span>{ $device }</span>,
    მაგრამ აღარ დასინქრონდება თქვენს ანგარიშთან.
cs-disconnect-sync-reason-3 = რის გამო გსურთ გამოთიშოთ <span>{ $device }</span>?


cs-disconnect-sync-opt-prefix = მოწყობილობა არის:
cs-disconnect-sync-opt-suspicious = საეჭვო
cs-disconnect-sync-opt-lost = დაკარგული ან მოპარული
cs-disconnect-sync-opt-old = ძველი ან შეცვლილი
cs-disconnect-sync-opt-duplicate = გამეორებულია
cs-disconnect-sync-opt-not-say = დუმილს ვამჯობინებ


cs-disconnect-advice-confirm = კარგი, გასაგებია
cs-disconnect-lost-advice-heading = დაკარგული ან მოპარული მოწყობილობა გამოთიშულია
cs-disconnect-lost-advice-content-3 = ვინაიდან თქვენი მოწყობილობა დაკარგული ან მოპარულია, მონაცემების უსაფრთხოებისთვის უმჯობესია შეცვალოთ { -product-mozilla-account(case: "gen") } პაროლი თქვენი პარამეტრებიდან. აგრეთვე სასურველია, გაეცნოთ თავად მოწყობილობის მწარმოებლისგან მითითებებს მონაცემების დაშორებულად წაშლის შესახებ.
cs-disconnect-suspicious-advice-heading = საეჭვო მოწყობილობა გამოთიშულია
cs-disconnect-suspicious-advice-content-2 = თუ გამოთიშული მოწყობილობა ნამდვილად საეჭვოა, თქვენი მონაცემების უსაფრთხოებისთვის უმჯობესია, შეცვალოთ { -product-mozilla-account(case: "gen") } პაროლი თქვენი პარამეტრებიდან. აგრეთვე სასურველია, მისამართების ველში გადახვიდეთ about:logins გვერდზე და შეცვალოთ ყველა დანარჩენი პაროლიც, რომელთაც ინახავს { -brand-firefox }.
cs-sign-out-button = გამოსვლა


cs-scope-firefox-vpn = { -brand-firefox } ჩაშენებული VPN-ით


dc-heading = მონაცემთა აღრიცხვა და გამოყენება
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = { -brand-firefox }-ბრაუზერი
dc-subheader-content-2 = ნების დართვა, რომ { -product-mozilla-accounts } შეძლებს გაუგზავნოს { -brand-mozilla }-ს ტექნიკური და გამოყენების მონაცემები.
dc-subheader-ff-content = { -brand-firefox }-ბრაუზერის ტექნიკური და გამოყენების მონაცემების აღრიცხვის გადასახედად ან შესაცვლელად, გახსენით { -brand-firefox }-პარამეტრები, შემდეგ კი გადადით განყოფილებაში პირადულობა და უსაფრთხოება.
dc-opt-out-success-2 = უარი მიღებულია. { -product-mozilla-accounts } არ გაუგზავნის { -brand-mozilla }-ს ტექნიკურ და გამოყენების მონაცემებს.
dc-opt-in-success-2 = გმადლობთ! ამ მონაცემების გაზიარება მეტად წაადგება { -product-mozilla-accounts(case: "gen") } გაუმჯობესებას.
dc-opt-in-out-error-2 = სამწუხაროდ, ხარვეზი წარმოიშვა მონაცემთა აღრიცხვის პარამეტრის ცვლილებისას
dc-learn-more = ვრცლად


dc-subheader-synced-data = დასინქ. მონაცემები
dc-synced-data-content = { -brand-mozilla }-ს სერვერებზე შენახული დასინქრონებული მონაცემების წაშლა. ეს თავისთავად არ წაშლის მონაცემებს თქვენს მოწყობილობებზე და არ გამოთიშავს დასინქრონებას. ამ მოწყობილობაზე სინქრონიზაციის სამართავად <accountSettingsLink>იხილეთ ანგარიშზე და დასინქრონება</accountSettingsLink> { -brand-firefox }-ის პარამეტრებში.
dc-synced-data-delete-button = დასინქ. მონაცემების წაშლა
drop-down-menu-title-2 = { -product-mozilla-account(case: "gen") } მენიუ
drop-down-menu-signed-in-as-v2 = შესული ხართ, როგორც
drop-down-menu-sign-out = გამოსვლა
drop-down-menu-sign-out-error-2 = სამწუხაროდ, ხარვეზი წარმოიშვა გამოსვლისას.


flow-container-back = უკან


delete-sync-data-step-1 = ნაბიჯი 1, სულ 2
delete-sync-data-confirm-pwd-heading = კვლავ მიუთითეთ პარული უსაფრთხოებისთვის
delete-sync-data-confirm-pwd-input-label = შეიყვანეთ თქვენი პაროლი
delete-sync-data-confirm-pwd-submit-button = განაგრძეთ


delete-sync-data-step-2 = ნაბიჯი 2, სულ 2
delete-sync-data-heading = წაიშალოს დასინქ. მონაცემები?
delete-sync-data-content = შედეგად, თქვენი დასინქრონებული მონაცემები წაიშლება { -brand-mozilla }-ს სერვერებიდან, მაგრამ არა – თქვენი მოწყობილობებიდან. თუ სინქრონიზაცია ჩართულია, თქვენი მონაცემები კვლავ დასინქრონდება { -brand-mozilla }-ს სერვერებზე. დასინქრონება გაგრძელდება ყველგან, სადაც კი შესული ხართ ანგარიშით.
delete-sync-data-this-device = { $deviceName } (ეს მოწყობილობა)
delete-sync-data-unknown-device = გაურკვეველი მოწყობილობა
delete-sync-data-sign-out-heading = გამოსვლა სინქრონიზაციის შესაწყვეტად
delete-sync-data-sign-out-badge = გამოსვლა
delete-sync-data-cancel = გაუქმება
delete-sync-data-delete = წაშლა
delete-sync-data-delete-and-sign-out = წაშლა და გამოსვლა


flow-recovery-key-confirm-pwd-heading-v2 = კვლავ მიუთითეთ თქვენი უსაფრთხოებისთვის
flow-recovery-key-confirm-pwd-input-label = მიუთითეთ თქვენი პაროლი
flow-recovery-key-confirm-pwd-submit-button = ანგარიშის აღდგენის გასაღების შექმნა
flow-recovery-key-confirm-pwd-submit-button-change-key = ანგარიშის აღდგენის ახალი გასაღების შექმნა


flow-recovery-key-download-heading-v2 = შექმნილია ანგარიშის აღდგენის გასაღები — ჩამოტვირთეთ და შეინახეთ ახლავე
flow-recovery-key-download-info-v2 = ეს გასაღები საშუალებას გაძლევთ, აღადგინოთ თქვენი მონაცემები, თუ დაგავიწყდებათ პაროლი. ჩამოტვირთეთ ახლავე და შეინახეთ დასამახსოვრებელ ადგილას — შემდგომ ვეღარ დაუბრუნდებით ამ გვერდს.
flow-recovery-key-download-next-link-v2 = განაგრძეთ ჩამოტვირთვის გარეშე


flow-recovery-key-success-alert = ანგარიშის აღდგენის გასაღები შექმნილია


flow-recovery-key-info-header = შექმენით ანგარიშის აღდგენის გასაღები პაროლის დავიწყების შემთხვევისთვის
flow-recovery-key-info-header-change-key = შეცვალეთ ანგარიშის აღდგენის გასაღები
flow-recovery-key-info-shield-bullet-point-v2 = ჩვენ დავშიფრავთ დათვალიერების მონაცემებს –– პაროლებს, სანიშნებს და სხვა. ეს შესანიშნავია პირადულობისთვის, მაგრამ სანაცვლოდ შეიძლება დაკარგოთ თქვენი მონაცემები, თუ დაგავიწყდებათ პაროლი.
flow-recovery-key-info-key-bullet-point-v2 = სწორედ ამიტომაა მეტად მნიშვნელოვანი ანგარიშის აღდგენის გასაღების შექმნა –– შეგიძლიათ გამოიყენოთ ეგ გასაღები თქვენი მონაცემების დასაბრუნებლად.
flow-recovery-key-info-cta-text-v3 = დაიწყეთ
flow-recovery-key-info-cancel-link = გაუქმება


flow-setup-2fa-qr-heading = თქვენი დამმოწმებელი პროგრამის დაკავშირება
flow-setup-2a-qr-instruction = <strong>ნაბიჯი 1:</strong> გადაუღეთ ამ QR-კოდს ნებისმიერი დამმოწმებელი პროგრამიდან, როგორიცაა Duo ან Google Authenticator.
flow-setup-2fa-qr-alt-text =
    .alt = QR-კოდი ორბიჯიანი დამოწმების გასამართად. გადაუღეთ ან სანაცვლოდ აირჩიეთ „ვერ კითხულობს QR-კოდს?“ საიდუმლო გასაღებით გასამართად.
flow-setup-2fa-cant-scan-qr-button = ვერ კითხულობს QR-კოდს?
flow-setup-2fa-manual-key-heading = კოდი ხელით შეყვანა
flow-setup-2fa-manual-key-instruction = <strong>ნაბიჯი 1:</strong> შეიყვანეთ ეს კოდი სასურველ დამმოწმებელ პროგრამაში.
flow-setup-2fa-scan-qr-instead-button = გსურთ სანაცვლოდ QR-კოდი წააკითხოთ?
flow-setup-2fa-more-info-link = ვრცლად დამმოწმებელი პროგრამების შესახებ
flow-setup-2fa-button = განაგრძეთ
flow-setup-2fa-step-2-instruction = <strong>ნაბიჯი 2:</strong> შეიყვანეთ კოდი დამმოწმებელი პროგრამიდან.
flow-setup-2fa-input-label = შეიყვანეთ 6-ციფრიანი კოდი
flow-setup-2fa-code-error = უმართებულო ან ვადაგასული კოდი. შეამოწმეთ თქვენი დამმოწმებელი პროგრამა და სცადეთ ხელახლა.


flow-setup-2fa-backup-choice-heading = აირჩიეთ აღდგენის გზა
flow-setup-2fa-backup-choice-description = საშუალებას მოგცემთ, შეხვიდეთ ანგარიშზე მაშინაც კი, თუ აღარ გექნებათ წვდომა თქვენს მობილურ მოწყობილობასთან ან დამმოწმებელ პროგრამასთან.
flow-setup-2fa-backup-choice-phone-title = აღდგენის ტელეფონი
flow-setup-2fa-backup-choice-phone-badge = უადვილესი
flow-setup-2fa-backup-choice-phone-info = მიიღეთ აღდგენის კოდი ტექსტური შეტყობინებით. ამჟამად ხელმისაწვდომია შეერთებულ შტატებსა და კანადაში.
flow-setup-2fa-backup-choice-code-title = შესვლის სამარქაფო კოდები
flow-setup-2fa-backup-choice-code-badge = მეტად უსაფრთხო
flow-setup-2fa-backup-choice-code-info = შექმენით და შეინახეთ დამოწმების ერთჯერადი კოდები.
flow-setup-2fa-backup-choice-learn-more-link = იხილეთ აღდგენისა და SIM-ბარათის შენაცვლების საფრთხეების შესახებ


flow-setup-2fa-backup-code-confirm-heading = შეიყვანეთ შესვლის სამარქაფო კოდი
flow-setup-2fa-backup-code-confirm-confirm-saved = დაადასტურეთ, რომ შენახული გაქვთ კოდები, ერთ-ერთი მათგანის შეყვანით. ამ კოდების გარეშე შესაძლოა, ვეღარ შეხვიდეთ ანგარიშზე, თუ დაკარგავთ შესვლის დამმოწმებელ აპთან წვდომას.
flow-setup-2fa-backup-code-confirm-code-input = შეიყვანეთ 10-ნიშნა კოდი
flow-setup-2fa-backup-code-confirm-button-finish = დასრულება


flow-setup-2fa-backup-code-dl-heading = დამოწმების სამარქაფო კოდების შენახვა
flow-setup-2fa-backup-code-dl-save-these-codes = შეინახეთ დასამახსოვრებელ ადგილას. თუ აღარ გექნებათ წვდომა თქვენს დამმოწმებელ პროგრამასთან, ერთ-ერთი მათგანის შეყვანით შეძლებთ შესვლას.
flow-setup-2fa-backup-code-dl-button-continue = განაგრძეთ


flow-setup-2fa-inline-complete-success-banner = ორბიჯიანი დამოწმება შესვლისას ჩართულია
flow-setup-2fa-inline-complete-success-banner-description = ყველა დაკავშირებული მოწყობილობის დასაცავად უნდა გამოხვიდეთ ამ ანგარიშით მოსარგებლე თითოეული მათგანიდან, შემდეგ კი კვლავ შეხვიდეთ ახლად შექმნილი ორბიჯიანი დამოწმებით.
flow-setup-2fa-inline-complete-backup-code = შესვლის სამარქაფო კოდები
flow-setup-2fa-inline-complete-backup-phone = აღდგენის ტელეფონი
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] დარჩენილია { $count } კოდი
       *[other] დარჩენილია { $count } კოდი
    }
flow-setup-2fa-inline-complete-backup-code-description = ესაა აღდგენის მეტად უსაფრთხო გზა, ანგარიშზე თუ ვერ შედიხართ თქვენი მობილური მოწყობილობით ან დამმოწმებელი პროგრამით.
flow-setup-2fa-inline-complete-backup-phone-description = ესაა აღდგენის მეტად იოლი გზა, ანგარიშზე თუ ვერ შედიხართ დამმოწმებელი პროგრამით.
flow-setup-2fa-inline-complete-learn-more-link = როგორ იცავს ეს თქვენს ანგარიშს
flow-setup-2fa-inline-complete-continue-button = გაიხსნება { $serviceName }
flow-setup-2fa-prompt-heading = ორბიჯიანი დამოწმების გამართვა
flow-setup-2fa-prompt-description = { $serviceName } ითხოვს ორბიჯიანი დამოწმების გამართვას შესვლისას ანგარიშის უსაფრთხოებისთვის.
flow-setup-2fa-prompt-passkey-success-banner = წარმატებით შევიდა მოცემული საშვით
flow-setup-2fa-prompt-passkey-description = { $serviceName } ასევე საჭიროებს ორბიჯიან დამოწმებას თქვენი { -product-mozilla-account(case: "gen") }. გამართვის შემდეგ აღარ დაგჭირდებათ მისი გამოყენება საშვით შესვლისას.
flow-setup-2fa-prompt-use-authenticator-apps = გასაგრძელებლად შეგიძლიათ გამოიყენოთ ნებისმიერი <authenticationAppsLink>ამ დამმოწმებელი პროგრამებიდან</authenticationAppsLink>.
flow-setup-2fa-prompt-continue-button = განაგრძეთ


flow-setup-phone-confirm-code-heading = შეიყვანეთ დამადასტურებელი კოდი
flow-setup-phone-confirm-code-instruction = ექვსციფრიანი კოდი გამოიგზავნა ნომერზე <span>{ $phoneNumber }</span> ტექსტური შეტყობინებით. კოდს ვადა გაუვა 5 წუთში.
flow-setup-phone-confirm-code-input-label = შეიყვანეთ 6-ციფრიანი კოდი
flow-setup-phone-confirm-code-button = დასტური
flow-setup-phone-confirm-code-expired = კოდი ვადაგასულია?
flow-setup-phone-confirm-code-resend-code-button = კოდის კვლავ გაგზავნა
flow-setup-phone-confirm-code-resend-code-success = კოდი გამოგზავნილია
flow-setup-phone-confirm-code-success-message-v2 = აღდგენის ტელეფონი დამატებულია
flow-change-phone-confirm-code-success-message = აღდგენის ტელეფონი შეცვლილია
flow-setup-phone-submit-number-heading = ტელეფონის ნომრის დამოწმება
flow-setup-phone-verify-number-instruction = ტექსტურ შეტყობინებას გამოგიგზავნით { -brand-mozilla } თქვენი ნომრის დამადასტურებელი კოდით. არავის გაუზიაროთ ეგ კოდი.
flow-setup-phone-submit-number-info-message-v2 = აღდგენის ტელეფონი ხელმისაწვდომია მხოლოდ შეერთებულ შტატებსა და კანადაში. VoIP-ნომრები და ტელეფონის შენიღბული ნომრები არასასურველია.
flow-setup-phone-submit-number-legal = თქვენი ნომრის მითითებით გვაძლევთ უფლებას, რომ შევინახოთ ანგარიშის დამადასტურებელი შეტყობინებების გამოსაგზავნად მხოლოდ. მიღებისას ან ფიჭური ინტერნეტის გამოყენებისას თანხა შეიძლება ჩამოგეჭრათ.
flow-setup-phone-submit-number-button = კოდის გაგზავნა


header-menu-open = მენიუს დახურვა
header-menu-closed = საიტზე გადაადგილების მენიუ
header-back-to-top-link =
    .title = დასაწყისში დაბრუნება
header-back-to-settings-link =
    .title = უკან { -product-mozilla-account } პარამეტრებით
header-title-2 = { -product-mozilla-account }
header-help = დახმარება


la-heading = მიბმული ანგარიშები
la-description = თქვენ ნებადართული გაქვთ წვდომა მოცემულ ანგარიშებზე.
la-unlink-button = გამოთიშვა
la-unlink-account-button = გამოთიშვა
la-set-password-button = პაროლის მითითება
la-unlink-heading = გამოთიშვა გარეშე ანგარიშიდან
la-unlink-content-3 = ნამდვილად გსურთ გამოთიშოთ თქვენი ანგარიში? შედეგად, მაინც დარჩებით შესული დაკავშირებულ მომსახურებებზე. საჭირო იქნება თითოეულიდან ცალ-ცალკე გამოსვლა აღნიშნული მომსახურებების განყოფილებაში.
la-unlink-content-4 = ანგარიშის გამოთიშვამდე პაროლი უნდა დააყენოთ. პაროლის გარეშე ვერ მოახერხებთ შესვლას გამოთიშვის შემდგომ.
nav-linked-accounts = { la-heading }


modal-close-title = დახურვა
modal-cancel-button = გაუქმება
modal-default-confirm-button = თანხმობა


modal-mfa-protected-title = შეიყვანეთ დადასტურების კოდი
modal-mfa-protected-subtitle = დაგვეხმარეთ დადასტურებაში, რომ ნამდვილად თქვენ ცდილობთ ანგარიშის მონაცემების ცვლილებას
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> { $expirationTime } წუთის განმავლობაში.
       *[other] შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> { $expirationTime } წუთის განმავლობაში.
    }
modal-mfa-protected-input-label = შეიყვანეთ 6-ციფრიანი კოდი
modal-mfa-protected-cancel-button = გაუქმება
modal-mfa-protected-confirm-button = თანხმობა
modal-mfa-protected-code-expired = კოდი ვადაგასულია?
modal-mfa-protected-resend-code-link = ახალი კოდის გაგზავნა.
modal-mfa-protected-clock-skew-error = თქვენი მოწყობილობის საათი არეულია. შეასწორეთ მოწყობილობის თარიღი და დრო, შემდეგ კი კვლავ სცადეთ.


mvs-verify-your-email-2 = ელფოსტის დადასტურება
mvs-enter-verification-code-2 = შეიყვანეთ დადასტურების კოდი
mvs-enter-verification-code-desc-2 = გთხოვთ, 5 წუთის განმავლობაში შეიყვანოთ დადასტურების კოდი, რომელიც გამოგზავნილია მისამართზე <email>{ $email }</email>.
msv-cancel-button = გაუქმება
msv-submit-button-2 = დასტური


nav-settings = პარამეტრები
nav-profile = პროფილი
nav-security = უსაფრთხოება
nav-connected-services = დაკავშირებული მომსახურებები
nav-data-collection = მონაცემთა აღრიცხვა და გამოყენება
nav-paid-subs = ფასიანი გამოწერები
nav-email-prefs = ელფოსტის პარამეტრები


page-2fa-change-title = შესვლისას ორბიჯიანი დამოწმების შეცვლა
page-2fa-change-success = ორბიჯიანი დამოწმება განახლებულია
page-2fa-change-success-additional-message = ყველა დაკავშირებული მოწყობილობის დასაცავად უნდა გამოხვიდეთ ამ ანგარიშით მოსარგებლე თითოეული მათგანიდან, შემდეგ კი კვლავ შეხვიდეთ ახლად შექმნილი ორბიჯიანი დამოწმებით.
page-2fa-change-totpinfo-error = შეცდომა წარმოიშვა ორბიჯიანი დამოწმების პროგრამის შეცვლისას. სცადეთ მოგვიანებით.
page-2fa-change-qr-instruction = <strong>ნაბიჯი 1:</strong> წააკითხეთ ეს QR-კოდი ნებისმიერ დამმოწმებელ პროგრამას, როგორიცაა Duo ან Google Authenticator. შეიქმნება ახალი კავშირი და წინათ დაკავშირებული აღარ იმუშავებს.


tfa-backup-codes-page-title = შესვლის სამარქაფო კოდები
tfa-replace-code-error-3 = ხარვეზი წარმოიშვა თქვენი სამარქაფო კოდების ჩანაცვლებისას
tfa-create-code-error = ხარვეზი წარმოიშვა თქვენი სამარქაფო კოდების შედგენისას ანგარიშის დასამოწმებლად
tfa-replace-code-success-alert-4 = შესვლის სამარქაფო კოდები განახლებულია
tfa-create-code-success-alert = შესვლის სამარქაფო კოდები შექმნილია
tfa-replace-code-download-description = შეინახეთ დასამახსოვრებელ ადგილას. თქვენი ძველი კოდები ჩანაცვლდება ამ ნაბიჯის ჩანაცვლებისას.
tfa-replace-code-confirm-description = დაადასტურეთ, რომ შენახული გაქვთ კოდები, ერთ-ერთი მათგანის შეყვანით. თქვენი ძველი სამარქაფო კოდები გაუქმდება ამ ნაბიჯის დასრულებისას.
tfa-incorrect-recovery-code-1 = დამოწმების უმართებულო სამარქაფო კოდი


page-2fa-setup-title = ორბიჯიანი დამოწმება
page-2fa-setup-totpinfo-error = შეცდომა წარმოიშვა ორბიჯიანი დამოწმების დაყენებისას. სცადეთ მოგვიანებით.
page-2fa-setup-incorrect-backup-code-error = ეს კოდი უმართებულოა. სცადეთ ხელახლა.
page-2fa-setup-success = ორბიჯიანი დამოწმება შესვლისას ჩართულია
page-2fa-setup-success-additional-message = ყველა დაკავშირებული მოწყობილობის დასაცავად უნდა გამოხვიდეთ ამ ანგარიშით მოსარგებლე თითოეული მათგანიდან, შემდეგ კი კვლავ შეხვიდეთ ორბიჯიანი დამოწმებით.


avatar-page-title =
    .title = პროფილის სურათი
avatar-page-add-photo = ფოტოს დამატება
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = სურათის გადაღება
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = ფოტოს მოცილება
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = ახლიდან გადაღება
avatar-page-cancel-button = გაუქმება
avatar-page-save-button = შენახვა
avatar-page-saving-button = ინახება…
avatar-page-zoom-out-button =
    .title = დაშორება
avatar-page-zoom-in-button =
    .title = მიახლოება
avatar-page-rotate-button =
    .title = მობრუნება
avatar-page-camera-error = კამერის ჩართვა ვერ მოხერხდა
avatar-page-new-avatar =
    .alt = პროფილის ახალი სურათი
avatar-page-file-upload-error-3 = ხარვეზი წარმოიშვა პროფილის სურათის განახლებისას
avatar-page-delete-error-3 = ხარვეზი წარმოიშვა პროფილის სურათის წაშლისას
avatar-page-image-too-large-error-2 = სურათის ფაილის ზომა ზედმეტად დიდია ატვირთვისთვის


pw-change-header =
    .title = პაროლის შეცვლა
pw-8-chars = სულ მცირე 8 სიმბოლო
pw-not-email = თქვენი ელფოსტის გარდა
pw-change-must-match = ახალი პაროლი ემთხვევა დასადასტურებელს
pw-commonly-used = ხშირად გამოყენებულის გარდა
pw-tips = დაიცავით უსაფრთხოება – ნუ გამოიყენებთ ერთსა და იმავე პაროლებს. ვრცლად იხილეთ რჩევები <linkExternal>ძლიერი პაროლის შესაქმნელად</linkExternal>.
pw-change-cancel-button = გაუქმება
pw-change-save-button = შენახვა
pw-change-forgot-password-link = დაგავიწყდათ პაროლი?
pw-change-current-password =
    .label = მიუთითეთ არსებული პაროლი
pw-change-new-password =
    .label = მიუთითეთ ახალი პაროლი
pw-change-confirm-password =
    .label = დაადასტურეთ პაროლი
pw-change-success-alert-2 = პაროლი განახლდა


pw-create-header =
    .title = პაროლის შექმნა
pw-create-success-alert-2 = პაროლი დაყენებულია
pw-create-error-2 = სამწუხაროდ, ხარვეზი წარმოიშვა პაროლის დაყენებისას


delete-account-header =
    .title = ანგარიშის წაშლა
delete-account-step-1-2 = 1-ელი ნაბიჯი 2-დან
delete-account-step-2-2 = მე-2 ნაბიჯი 2-დან
delete-account-confirm-title-4 = შესაძლოა, თქვენი { -product-mozilla-account } დაკავშირებული იყოს რომელიმე { -brand-mozilla }-პროდუქტთან ან მომსახურებასთან, რომლებიც უზრუნველყოფს თქვენს უსაფრთხოებასა და შედეგიანობას ვებსივრცეში:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = სინქრონდება { -brand-firefox }-მონაცემები
delete-account-product-firefox-addons = { -brand-firefox } დამატებები
delete-account-acknowledge = გთხოვთ, გაითვალისწინოთ, რომ თქვენი ანგარიშის წაშლით:
delete-account-chk-box-1-v4 =
    .label = თქვენი ყველა ფასიანი გამოწერა გაუქმდება
delete-account-chk-box-2 =
    .label = შეიძლება დაკარგოთ შენახული ინფორმაცია და შესაძლებლობები { -brand-mozilla }-ს პროდუქტების
delete-account-chk-box-3 =
    .label = ამ ელფოსტის ხელახლა ამოქმედებით, თქვენი შენახული ინფორმაცია შეიძლება არ აღდგეს
delete-account-chk-box-4 =
    .label = ყველა გაფართოება და თემა, რომელიც addons.mozilla.org-ზე გამოგიქვეყნებიათ, წაიშლება
delete-account-continue-button = გაგრძელება
delete-account-delete-button-passwordless = ანგარიშის წაშლა
delete-account-password-input =
    .label = შეიყვანეთ პაროლი
delete-account-cancel-button = გაუქმება
delete-account-delete-button-2 = წაშლა


delete-sync-data-page-title = დასინქ. მონაცემების წაშლა
delete-sync-data-back-button-title = პარამეტრებზე დაბრუნება
delete-sync-data-success = თქვენი დასინქრონებული მონაცემები წაშლილია { -brand-mozilla }-ს სერვერებიდან.
delete-sync-data-success-still-signed-in = თქვენი დასინქრონებული მონაცემები წაშლილია { -brand-mozilla }-ს სერვერებიდან. მონაცემები კვლავ დასინქრონდება ყველგან, სადაც ჯერ კიდევ შესული ხართ ანგარიშზე.
delete-sync-data-error = ვერ წაიშალა თქვენი დასინქრონებული მონაცემები { -brand-mozilla }-ს სერვერებიდან. კვლავ სცადეთ მოგვიანებით.
delete-sync-data-sign-out-error = თქვენი დასინქრონებული მონაცემები წაშლილია { -brand-mozilla }-ს სერვერებიდან. ზოგიერთი მოწყობილობაზე ანგარიშიდან გამოსვლა ვერ მოხერხდა. კვლავ სცადეთ მოგვიანებით.


display-name-page-title =
    .title = გამოსაჩენი სახელი
display-name-input =
    .label = შეიყვანეთ გამოსაჩენი სახელი
submit-display-name = შენახვა
cancel-display-name = გაუქმება
display-name-update-error-2 = ხარვეზი წარმოიშვა თქვენი გამოსაჩენი სახელის განახლებისას
display-name-success-alert-2 = გამოსაჩენი სახელი განახლებულია


page-passkey-add-creating-heading = იქმნება საშვი…
page-passkey-add-follow-prompts = მიჰყევით მითითებებს თქვენს მოწყობილობაზე.
page-passkey-add-cancel = გაუქმება


page-passkey-add-success = საშვი შექმნილია
page-passkey-add-error-system-v2 = ხარვეზს წააწყდა საშვის შექმნისას. კვლავ სცადეთ მოგვიანებით.


recent-activity-title = ანგარიშის ბოლო მოქმედებები
recent-activity-show-more-button = ვრცლად
recent-activity-account-create-v2 = ანგარიში შეიქმნა
recent-activity-account-disable-v2 = ანგარიში გაითიშა
recent-activity-account-enable-v2 = ანგარიში ამოქმედდა
recent-activity-account-login-v2 = ანგარიშზე შესვლის წამოწყება
recent-activity-account-reset-v2 = პაროლის განულების წამოწყება
recent-activity-emails-clearBounces-v2 = ელფოსტის დაბრუნებული წერილები გასუფთავდა
recent-activity-account-login-failure = ანგარიშში შესვლის უშედეგო მცდელობა
recent-activity-account-two-factor-added = ორბიჯიანი დამოწმება ჩაირთო
recent-activity-account-two-factor-requested = ორბიჯიანი დამოწმების მოთხოვნა
recent-activity-account-two-factor-failure = ორბიჯიანი დამოწმების უშედეგო მცდელობა
recent-activity-account-two-factor-success = ორბიჯიანი დამოწმების წარმატებული მცდელობა
recent-activity-account-two-factor-removed = ორბიჯიანი დამოწმება მოცილდა
recent-activity-account-password-reset-requested = ანგარიშზე პაროლის განულების მოთხოვნა
recent-activity-account-password-reset-success = ანგარიშის პაროლის წარმატებით განულება
recent-activity-account-recovery-key-added = ანგარიშის აღდგენის გასაღები ამოქმედდა
recent-activity-account-recovery-key-verification-failure = ანგარიშის აღდგენის გასაღების უშედეგო დამოწმება
recent-activity-account-recovery-key-verification-success = ანგარიშის აღდგენის გასაღების წარმატებით დამოწმება
recent-activity-account-recovery-key-removed = ანგარიშის აღდგენის გასაღები მოცილდა
recent-activity-account-password-added = ახალი პაროლი დაემატა
recent-activity-account-password-changed = პაროლი შეიცვალა
recent-activity-account-secondary-email-added = ელფოსტის დამატებითი მისამართი დაერთო
recent-activity-account-secondary-email-removed = ელფოსტის დამატებითი მისამართი მოცილდა
recent-activity-account-emails-swapped = პირველადი და დამატებით ელფოსტა შენაცვლდა
recent-activity-session-destroy = გამოსულია სეანსიდან
recent-activity-account-recovery-phone-send-code = აღდგენის ტელეფონის კოდი გაიგზავნა
recent-activity-account-recovery-phone-setup-complete = აღდგენის ტელეფონის გამართვა დასრულდა
recent-activity-account-recovery-phone-signin-complete = აღდგენის ტელეფონით შესვლა დასრულდა
recent-activity-account-recovery-phone-signin-failed = აღდგენის ტელეფონით შესვლა ვერ მოხერხდა
recent-activity-account-recovery-phone-removed = აღდგენის ტელეფონი მოცილდა
recent-activity-account-recovery-codes-replaced = აღდგენის კოდები ჩანაცვლდა
recent-activity-account-recovery-codes-created = აღდგენის კოდები შეიქმნა
recent-activity-account-recovery-codes-signin-complete = აღდგენის კოდებით შესვლა დასრულდა
recent-activity-password-reset-otp-sent = პაროლის განულების დასადასტურებელი კოდი გამოგზავნილია
recent-activity-password-reset-otp-verified = პაროლის განულების დასადასტურებელი კოდი დამოწმებულია
recent-activity-must-reset-password = პაროლის განულება აუცილებელია
recent-activity-account-recovery-phone-replace-complete = აღდგენის ტელეფონი ჩანაცვლდა
recent-activity-account-recovery-phone-replace-failure = აღდგენის ტელეფონის უშედეგო ჩანაცვლება
recent-activity-account-two-factor-replace-success = ორბიჯიანი დამოწმება ჩანაცვლდა
recent-activity-account-two-factor-replace-failure = ორბიჯიანი დამოწმების უშედეგო ჩანაცვლება
recent-activity-account-recovery-phone-setup-failed = აღდგენის ტელეფონი უშედეგო გამართვა
recent-activity-account-recovery-phone-reset-password-complete = აღდგენის ტელეფონით პაროლის განულება შესრულდა
recent-activity-account-recovery-phone-reset-password-failed = აღდგენის ტელეფონით პაროლის განულება ვერ მოხერხდა
recent-activity-account-mfa-otp-sent = ანგარიშზე ცვლილების დამოწმების მოთხოვნა
recent-activity-account-mfa-otp-verified = ანგარიშზე ცვლილება დამოწმდა
recent-activity-account-mfa-otp-failed = ანგარიშზე ცვლილების უშედეგო დამოწმება
recent-activity-account-passkey-registration-success = საშვი დამატებულია
recent-activity-account-passkey-registration-failure = საშვის აღნუსხვა ვერ მოხერხდა
recent-activity-account-passkey-removed = საშვი მოცილებულია
recent-activity-account-passkey-authentication-success = საშვით შესვლა შესრულდა
recent-activity-account-passkey-authentication-failure = საშვით უშედეგო შესვლა
recent-activity-account-passwordless-login-otp-sent = უპაროლო შესვლის კოდი გაიგზავნა
recent-activity-account-passwordless-login-otp-failed = უპაროლო შესვლის უშედეგო კოდი
recent-activity-account-passwordless-login-otp-verified = უპაროლო შესვლის კოდი დამოწმდა
recent-activity-account-passwordless-registration-complete = უპაროლო ანგარიშის შექმნა შესრულდა
recent-activity-account-recovery-codes-set = აღდგენის კოდთა ნაკრები
recent-activity-account-passkey-wrap-created = საშვი ამოქმედებულია დასინქრონებისთვის
recent-activity-account-passkey-wrap-creation-failure = დასინქრონების გამართვა საშვით ვერ მოხერხდა
recent-activity-account-passkey-wrap-deleted = საშვით სინქრონიზაციასთან წვდომა მოცილებულია
recent-activity-account-passkey-wrap-deletion-failure = საშვით სინქრონიზაციასთან წვდომა ვერ მოხერხდა
recent-activity-account-passkey-wrap-invalidated = საშვით დასინქრონებასთან წვდომა გაუქმებულია პაროლის განულების შემდეგ
recent-activity-unknown = სხვა მოქმედებები ანგარიშზე


recovery-key-create-page-title = ანგარიშის აღდგენის გასაღები
recovery-key-create-back-button-title = პარამეტრებზე დაბრუნება


recovery-phone-remove-header = აღდგენის ტელეფონის მოცილება
settings-recovery-phone-remove-info = შედეგად მოცილდება <strong>{ $formattedFullPhoneNumber }</strong> და აღარ იქნება გამოსადეგი აღდგენის ტელეფონად.
settings-recovery-phone-remove-recommend = ჩვენ გირჩევთ, ეს ხერხი დატოვოთ, ვინაიდან ეს მეტად ადვილი გზაა, ვიდრე სამარქაფო კოდების შენახვა.
settings-recovery-phone-remove-recovery-methods = წაშლის შემთხვევაში დარწმუნდით, რომ ჯერ კიდევ გაქვთ შენახული შესვლის დამოწმების სამარქაფო კოდები. <linkExternal>შეადარეთ აღდგენის გზები</linkExternal>
settings-recovery-phone-remove-button = ტელეფონის ნომრის მოცილება
settings-recovery-phone-remove-cancel = გაუქმება
settings-recovery-phone-remove-success = აღდგენის ტელეფონი მოცილებულია


page-setup-recovery-phone-heading = აღდგენის ტელეფონის დამატება
page-change-recovery-phone = აღდგენის ტელეფონის შეცვლა
page-setup-recovery-phone-back-button-title = პარამეტრებზე დაბრუნება
page-setup-recovery-phone-step2-back-button-title = ტელეფონის ნომრის შეცვლა


add-secondary-email-step-1 = 1-ელი ნაბიჯი 2-დან
add-secondary-email-error-2 = ხარვეზი წარმოიშვა ამ ელფოსტის შექმნისას
add-secondary-email-page-title =
    .title = დამატებითი ელფოსტა
add-secondary-email-enter-address =
    .label = შეიყვანეთ ელფოსტის მისამართი
add-secondary-email-cancel-button = გაუქმება
add-secondary-email-save-button = შენახვა
add-secondary-email-mask = ელფოსტის ნიღბები ვერ ვერ მიეთითება დამატებით ელფოსტად


add-secondary-email-step-2 = მე-2 ნაბიჯი 2-დან
verify-secondary-email-page-title =
    .title = დამატებითი ელფოსტა
verify-secondary-email-verification-code-2 =
    .label = შეიყვანეთ დადასტურების კოდი
verify-secondary-email-cancel-button = გაუქმება
verify-secondary-email-verify-button-2 = დასტური
verify-secondary-email-please-enter-code-2 = გთხოვთ, 5 წუთის განმავლობაში შეიყვანოთ დადასტურების კოდი, რომელიც გამოგზავნილია მისამართზე <strong>{ $email }</strong>.
verify-secondary-email-success-alert-2 = { $email } წარმატებით დაემატა
verify-secondary-email-resend-code-button = დასტურის კოდის კვლავ გაგზავნა


delete-account-link = ანგარიშის წაშლა
inactive-update-status-success-alert = ანგარიშზე შესვლა წარმატებით დასრულდა. თქვენი { -product-mozilla-account } და მონაცემები დარჩება მოქმედი.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = გამოარკვიეთ, სადმე ხომ არ გამჟღავნდა თქვენი მონაცემები და დაიბრუნეთ განკარგვის უფლება
product-promo-monitor-cta = შეამოწმეთ უფასოდ
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = გამოცადეთ და დაამატეთ ვინაობის გაუმხელობისა და უსაფრთხოების კიდევ ერთი შრე.
product-promo-vpn-cta = გამოიყენეთ { -product-mozilla-vpn-short }


profile-heading = პროფილი
profile-picture =
    .header = სურათი
profile-display-name =
    .header = გამოსაჩენი სახელი
profile-primary-email =
    .header = მთავარი ელფოსტა


progress-bar-aria-label-v2 = { $currentStep } ნაჯიბი { $numberOfSteps }-იდან.


security-heading = უსაფრთხოება
security-password =
    .header = პაროლი
security-password-created-date = შექმნის თარიღი { $date }
security-not-set = არაა დაყენებული
security-action-create = შექმნა
security-set-password = დააყენეთ პაროლი სინქრონიზაციისა და ანგარიშის უსაფრთხოების გარკვეული შესაძლებლობებით სარგებლობისთვის.
security-recent-activity-link = ბოლო მოქმედებები ანგარიშზე
signout-sync-header = სეანსი ამოიწურა
signout-sync-session-expired = სამწუხაროდ, რაღაც ხარვეზია. გთხოვთ გამოხვიდეთ ბრაუზერის მენიუს ანგარიშიდან და სცადოთ ხელახლა.
signout-sync-page-title = სეანსი ამოიწურა


tfa-row-backup-codes-title = შესვლის სამარქაფო კოდები
tfa-row-backup-codes-not-available = კოდები არაა ხელმისაწვდომი
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } კოდია დარჩენილი
       *[other] { $numCodesAvailable } კოდია დარჩენილი
    }
tfa-row-backup-codes-get-new-cta-v2 = ახალი კოდების შექმნა
tfa-row-backup-codes-add-cta = დამატება
tfa-row-backup-codes-description-2 = ესაა აღდგენის მეტად უსაფრთხო გზა, თუ ვერ იყენებთ თქვენს მობილურ მოწყობილობას ან დამმოწმებელ პროგრამას.
tfa-row-backup-phone-title-v2 = აღდგენის ტელეფონი
tfa-row-backup-phone-not-available-v2 = ტელეფონი არაა დამატებული
tfa-row-backup-phone-change-cta = შეცვლა
tfa-row-backup-phone-add-cta = დამატება
tfa-row-backup-phone-delete-button = მოცილება
tfa-row-backup-phone-delete-title-v2 = აღდგენის ტელეფონის მოცილება
tfa-row-backup-phone-delete-restriction-v2 = თუ გსურთ ამოშალოთ თქვენი აღდგენის ტელეფონი, დაამატეთ შესვლის სამარქაფო კოდები ან ჯერ გათიშეთ ორბიჯიანი დამოწმება, ანგარიში რომ არ ჩაგეკეტოთ.
tfa-row-backup-phone-description-v2 = ესაა აღდგენის მეტად იოლი გზა, თუ ვერ იყენებთ თქვენს დამმოწმებელ პროგრამას.
tfa-row-backup-phone-sim-swap-risk-link = გაეცანით SIM-ბარათის შენაცვლების საფრთხის შესახებ
passkey-sub-row-created-date = შექმნილი: { $createdDate }
passkey-sub-row-last-used-date = ბოლო გამოყენება: { $lastUsedDate }
passkey-sub-row-delete-title = საშვის წაშლა
passkey-sub-row-delete-label = წაიშალოს { $nickname }
passkey-sub-row-remove-button = მოცილება
passkey-delete-modal-heading = წაიშალოს საშვი?
passkey-delete-modal-content-v3 = ეს საშვი ამოიშლება თქვენი ანგარიშიდან. დაგჭირდებათ ანგარიშზე შესვლა სხვა პაროლით, სხვა საშვით ან მიბმული ანგარიშით.
passkey-delete-modal-cancel-button = გაუქმება
passkey-delete-modal-confirm-button = საშვის წაშლა
passkey-delete-success = საშვი წაიშალა
passkey-delete-error = ხარვეზი წარმოიშვა პროფილის საშვის წაშლისას. კვლავ სცადეთ რამდენიმე წუთში.
passkey-sub-row-rename-title = საშვის გადარქმევა
passkey-sub-row-rename-label = გადაერქვას { $nickname }
passkey-rename-modal-heading = საშვის გადარქმევა
passkey-rename-modal-description = მიუთითეთ ახალი სახელი ამ საშვისთვის.
passkey-rename-input-label = საშვის სახელი
passkey-rename-save-button = შენახვა
passkey-rename-cancel-button = გაუქმება
passkey-rename-error-empty = მიუთითეთ სახელი ამ საშვისთვის
passkey-rename-error-too-long = სახელი უნდა შედგებოდეს არაუმეტეს 256 ასონიშნისგან.
passkey-rename-error-invalid = მისაღებია მხოლოდ ასოები, ციფრები, სასვენი ნიშნები და სიმბოლოები.
passkey-rename-error-duplicate = საშვი ამ სახელით უკვე არსებობს
passkey-rename-success = საშვი გადარქმეულია
passkey-rename-error = ხარვეზი წარმოიშვა საშვის გადარქმევისას. კვლავ სცადეთ რამდენიმე წუთში.


switch-turn-off = გამორთვა
switch-turn-on = ჩართვა
switch-submitting = იგზავნება…
switch-is-on = ჩართ.
switch-is-off = გამორთ.


row-defaults-action-add = დამატება
row-defaults-action-change = შეცვლა
row-defaults-action-disable = ამორთვა
row-defaults-status = არცერთი


passkey-row-header = საშვები
passkey-row-enabled = ჩართულია
passkey-row-not-set = არაა დაყენებული
passkey-row-action-create = შექმნა
passkey-row-action-create-label = საშვის შექმნა
passkey-row-description = შედით მეტად იოლად და დაცულად თქვენი ტელეფონით ან სხვა მხარდაჭერილი მოწყობილობით ანგარიშზე.
passkey-row-info-link-2 = ვრცლად
passkey-row-max-limit-banner =
    { $count ->
        [one] უკვე გამოყენებული გაქვთ ყველა, სულ { $count } საშვი. წაშალეთ რომელიმე ახლის შესაქმნელად.
       *[other] უკვე გამოყენებული გაქვთ ყველა, სულ { $count } საშვი. წაშალეთ რომელიმე ახლის შესაქმნელად.
    }
passkey-row-max-limit-disabled-reason = მიღწეულია საშვების ნებადართული რაოდენობა.


rk-header-1 = ანგარიშის აღდგენის გასაღები
rk-enabled = ჩართულია
rk-not-set = არაა დაყენებული
rk-action-create = შექმნა
rk-action-change-button = შეცვლა
rk-action-remove = მოცილება
rk-key-removed-2 = ანგარიშის აღდგენის გასაღები მოცილებულია
rk-cannot-remove-key = თქვენი ანგარიშის აღდგენის გასაღების წაშლა ვერ მოხერხდა.
rk-refresh-key-1 = ანგარიშის აღდგენის გასაღების განახლება
rk-content-explain = აღადგინეთ მონაცემები, როცა პაროლი დაგავიწყდებათ.
rk-cannot-verify-session-4 = სამწუხაროდ, ხარვეზი წარმოიშვა თქვენი სეანსის დამოწმებისას
rk-remove-modal-heading-1 = მოცილდეს ანგარიშის აღდგენის გასაღები?
rk-remove-modal-content-1 =
    იმ შემთხვევაში, თუ თქვენს პაროლს გაანულებთ, ვეღარ შეძლებთ
    ანგარიშის აღდგენის გასაღებით თქვენს მონაცემებთან წვდომას. ეს ქმედება შეუქცევადია.
rk-remove-error-2 = თქვენი ანგარიშის აღდგენის გასაღების წაშლა ვერ მოხერხდა
unit-row-recovery-key-delete-icon-button-title = ანგარიშის აღდგენის გასაღების წაშლა


se-heading = დამატებითი ელფოსტა
    .header = დამატებითი ელფოსტა
se-cannot-refresh-email = სამწუხაროდ, ხარვეზი წარმოიშვა ამ ელფოსტის განახლებისას.
se-cannot-resend-code-3 = სამწუხაროდ, ხარვეზი წარმოიშვა დასტურის კოდის ხელახლა გამოგზავნისას
se-set-primary-successful-2 = { $email } ახლა უკვე თქვენი მთავარი ელფოსტაა
se-set-primary-error-2 = სამწუხაროდ, ხარვეზი წარმოიშვა თქვენი მთავარი ელფოსტის შეცვლისას
se-delete-email-successful-2 = { $email } წარმატებით წაიშალა
se-delete-email-error-2 = სამწუხაროდ, ხარვეზი წარმოიშვა ამ ელფოსტის წაშლისას
se-verify-session-3 = ამ მოქმედების შესასრულებლად თქვენი მიმდინარე სეანსის დამოწმება დაგჭირდებათ
se-verify-session-error-3 = სამწუხაროდ, ხარვეზი წარმოიშვა თქვენი სეანსის დამოწმებისას
se-remove-email =
    .title = ელფოსტის მოცილება
se-refresh-email =
    .title = ელფოსტის განახლება
se-unverified-2 = დაუდასტურებელი
se-resend-code-2 =
    საჭიროა დადასტურება. <button>ახლიდან გაგზავნეთ დასადასტურებელი კოდი</button>
    თუ არ აღმოჩნდა შემოსული ან უსარგებლო წერილების საქაღალდეებში.
se-make-primary = მთავარ მისამართად დაყენება
se-default-content = მიიღეთ თქვენს ანგარიშთან წვდომა, თუ ვერ შედიხართ მთავარი ელფოსტით.
se-content-note-1 =
    გაითვალისწინეთ: დამატებითი ელფოსტა ვერ აღადგენს თქვენს მონაცემებს — ამისთვის
    დაგჭირდებათ <a>ანგარიშის აღდგენის გასაღები</a>.
se-secondary-email-none = ცარიელი


tfa-row-header = ორბიჯიანი დამოწმება
tfa-row-enabled = ჩართულია
tfa-row-disabled-status = გამორთულია
tfa-row-action-add = დამატება
tfa-row-action-disable = გამორთვა
tfa-row-action-change = შეცვლა
tfa-row-button-refresh =
    .title = ორბიჯიანი დამოწმების განახლება
tfa-row-cannot-refresh = სამწუხაროდ, ხარვეზი წარმოიშვა ორბიჯიანი დამოწმების განახლებისას.
tfa-row-enabled-description = თქვენი ანგარიში დაცულია ორბიჯიანი დამოწმებით. დაგჭირდებათ ერთჯერადი შესვლის კოდის შეყვანა დამმოწმებელი აპიდან { -product-mozilla-account(case: "loc") } შესვლისას.
tfa-row-enabled-info-link = როგორ იცავს ეს თქვენს ანგარიშს
tfa-row-disabled-description-v2 = თქვენი ანგარიშის დაცვისთვის დაიხმარეთ რომელიმე დამმოწმებელი პროგრამა ორბიჯიანი შესვლისთვის.
tfa-row-cannot-verify-session-4 = სამწუხაროდ, ხარვეზი წარმოიშვა თქვენი სეანსის დამოწმებისას
tfa-row-disable-modal-heading = გამოირთოს შესვლისას ორბიჯიანი დამოწმება?
tfa-row-disable-modal-confirm = გამორთვა
tfa-row-disable-modal-explain-1 =
    ეს ქმედება შეუქცევადია. ამასთანავე,
    შეგიძლიათ, <linkExternal>შეცვალოთ შესვლის სამარქაფო კოდები</linkExternal>.
tfa-row-disabled-2 = ორბიჯიანი დამოწმება შესვლისას გამორთულია
tfa-row-cannot-disable-2 = ორბიჯიანი დამოწმება ვერ გამოირთვება
tfa-row-verify-session-info = ორბიჯიანი შესვლის გასამართეთ თქვენი მიმდინარე სეანსის დამოწმება დაგჭირდებათ


terms-privacy-agreement-intro-3 = თუ განაგრძობთ, ამით თანახმა ხართ მიიღოთ:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>მომსახურების პირობები</termsLink> და <privacyLink>პირადულობის განაცხადი</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts } <mozillaAccountsTos>მომსახურების პირობები</mozillaAccountsTos> და <mozillaAccountsPrivacy>პირადულობის განაცხადი</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = თუ განაგრძობთ, ამით ეთანხმებით <mozillaAccountsTos>მომსახურების პირობებსა</mozillaAccountsTos> და <mozillaAccountsPrivacy>პირადულობის განაცხადს</mozillaAccountsPrivacy>.


third-party-auth-options-or = ან
continue-with-google-button = გამოიყენეთ { -brand-google }, რომ განაგრძოთ
continue-with-apple-button = გამოიყენეთ { -brand-apple }, რომ განაგრძოთ


auth-error-102 = უცნობი ანგარიში
auth-error-103 = არასწორი პაროლი
auth-error-105-2 = არასწორი დამადასტურებელი კოდი
auth-error-110 = უმართებულო საშვი
auth-error-114-generic = ზედმეტად ბევრი მცდელობა. კვლავ სინჯეთ მოგვიანებით.
auth-error-114 = ზედმეტად ბევრი მცდელობაა. მოითმინეთ { $retryAfter }.
auth-error-125 = მოთხოვნა უარყოფილია უსაფრთხოების მიზნით
auth-error-129-2 = მითითებული ტელეფონის ნომერი უმართებულოა. გთხოვთ გადაამოწმოთ და კვლავ სცადოთ.
auth-error-138-2 = დაუმოწმებელი სეანსი
auth-error-139 = ელფოსტის დამატებითი მისამართი უნდა განსხვავდებოდეს ანგარიშის ელფოსტისგან
auth-error-144 = ეს ელფოსტა სათადარიგოა სხვა ანგარიშისთვის. კვლავ სცადეთ მოგვიანებით ან გამოიყენეთ ელფოსტის სხვა მისამართი.
auth-error-155 = TOTP-საშვი ვერ მოიძებნა
auth-error-156 = შესვლის სამარქაფო კოდი ვერ მოიძებნა
auth-error-159 = ანგარიშის აღდგენის უმართებულო გასაღები
auth-error-183-2 = არასწორი ან ვადაგასული დამადასტურებელი კოდი
auth-error-202 = შესაძლებლობა ჩართული არაა
auth-error-203 = სისტემა მიუწვდომელია, სცადეთ მოგვიანებით
auth-error-206 = პაროლი ვერ შეიქმნება, პაროლი უკვე მითითებულია
auth-error-214 = აღდგენის ტელეფონის ნომერი უკვე არსებობს
auth-error-215 = აღდგენის ტელეფონის ნომერი არ არსებობს
auth-error-216 = ტექსტური შეტყობინებების ზღვარი მიღწეულია
auth-error-218 = აღდგენის ტელეფონის მოცილება ვერ ხერხდება, აკლია შესვლის სამარქაფო კოდები.
auth-error-219 = ტელეფონის ამ ნომრით ზედმეტად ბევრი ანგარიშია შექმნილი. გთხოვთ სცადოთ სხვა ნომერი.
auth-error-224 = საშვი არაა
auth-error-225 = საშვი უკვე აღნუსხულია
auth-error-226 = საშვის ზღვარი მიღწეულია
auth-error-227 = საშვის დამოწმება ვერ მოხერხდა
auth-error-228 = საშვის აღნუსხვა ვერ მოხერხდა
auth-error-233 = საშვის შესაქმნელად დააყენეთ ეკრანის ჩამკეტი, PIN-კოდი, თითის ანაბეჭდი ან სახის ამომცნობი თქვენს მოწყობილობასა თუ უსაფრთხოების გასაღებზე. შემდეგ სცადეთ ხელახლა.
auth-error-238 = საშვის შემოწმება ვერ მოხერხდა
auth-error-239 = სამწუხაროდ, თქვენი ანგარიშის წაშლა ვერ მოხერხდა. გთხოვთ, კვლავ სცადოთ ან დაუკავშირდეთ მხარდაჭერის გუნდს, თუ ხარვეზი გამეორდება.
auth-error-240 = ეს ანგარიში გათიშულია
auth-error-999 = მოულოდნელი შეცდომა
auth-error-1001 = შესვლის მცდელობა აღკვეთილია
auth-error-1002 = სეანსი ამოიწურა. შედით ანგარიშზე, რომ განაგრძოთ.
auth-error-1003 = ადგილობრივი საცავი ან ფუნთუშები კვლავ გათიშულია
auth-error-1008 = ახალი პაროლი ძველისგან უნდა განსხვავდებოდეს
auth-error-1010 = მართებული პაროლია აუცილებელი
auth-error-1011 = მართებული ელფოსტაა აუცილებელი
auth-error-1018 = დადასტურების გამოგზავნილი წერილი ელფოსტაზე უარყოფილია. მისამართი მცდარბეჭდილი ხომ არაა?
auth-error-1020 = მცდარბეჭდილია ელფოსტა? firefox.com ვერ იქნება ელფოსტის მართებული მომსახურება
auth-error-1031 = ანგარიშის შესაქმნელად უნდა მიუთითოთ ასაკი
auth-error-1032 = მართებული ასაკია აუცილებელი ანგარიშის შესაქმნელად
auth-error-1054 = ორბიჯიანი დამოწმების კოდი არასწორია
auth-error-1056 = შესვლის დამოწმების უმართებულო სამარქაფო კოდი
auth-error-1062 = გაუმართავი გადამისამართება
auth-error-1064 = მცდარბეჭდილია ელფოსტა? { $domain } ვერ იქნება ელფოსტის მართებული მომსახურება
auth-error-1066 = ელფოსტის ნიღბები ვერ იქნება გამოყენებული ანგარიშის შესაქმნელად.
auth-error-1067 = მცდარბეჭდილია ელფოსტა?
recovery-phone-number-ending-digits = ნომრის დაბოლოებაა { $lastFourPhoneNumber }
oauth-error-1000 = რაღაც ხარვეზია. გთხოვთ დახუროთ ჩანართი და სცადოთ ხელახლა.


passkey-registration-error-not-allowed = საშვის გამართვა ვერ მოხერხდა ან მიუწვდომელია. სცადეთ ხელახლა ან აირჩიეთ სხვა საშუალება.
passkey-registration-error-not-allowed-existing = საშვის გამართვა მიუწვდომელია ამ მოწყობილობაზე. ან მოწყობილობა უკვე აღრიცხულია ან გამართვა შეწყვეტილია.
passkey-registration-error-timeout = საშვის გამართვა გაუქმებულია. სცადეთ ხელახლა.
passkey-registration-canceled-v2 = საშვის გამართვა გაუქმდა ან დრო ამოიწურა.
passkey-registration-canceled-link = ვრცლად
passkey-registration-error-not-supported-v2 = თქვენს ბრაუზერსა თუ მოწყობილობაზე მხარდაუჭერელია საშვები.
passkey-registration-error-not-supported-link = ვრცლად
passkey-registration-error-could-not-complete = საშვის დაყენება ვერ დასრულდა. სცადეთ სხვა გზა ან მოწყობილობა.
passkey-registration-error-could-not-complete-link = ვრცლად
passkey-registration-error-security = საშვების გამართვა ვერ ხერხდება ამ გვერდზე. გამოიყენეთ დაცული საიტი და ხელახლა სცადეთ.
passkey-registration-error-invalid-state = ეს საშვი უკვე აღნუსხულია. გამოიყენეთ ანგარიშში შესასვლელად ან დაამატეთ სხვა საშვი.
passkey-registration-error-not-readable = წვდომა ვერ მოხერხდა დამმოწმებელთან. სცადეთ ხელახლა ან აირჩიეთ სხვა საშუალება.
passkey-registration-error-constraint = საშვები არაა მხარდაჭერილი ამ მოწყობილობაზე. სცადეთ სხვა გზა ან მოწყობილობა.
passkey-registration-error-unexpected = საშვის გამართვა ვერ მოხერხდა. სცადეთ ხელახლა ან აირჩიეთ სხვა საშუალება.
passkey-authentication-trouble-heading = საშვით შესვლა ვერ ხერხდება
passkey-authentication-trouble-description = ხელახლა სცადეთ ან გამოიყენეთ შესვლის სხვა ხერხი.
passkey-authentication-trouble-link = როგორ გამოიყენება საშვები
passkey-authentication-error-not-allowed = საშვით შესვლის გამართვა ვერ მოხერხდა ან მიუწვდომელია. სცადეთ ხელახლა ან აირჩიეთ სხვა საშუალება.
passkey-authentication-error-not-allowed-existing = საშვის გამართვა მიუწვდომელია. სცადეთ ხელახლა ან აირჩიეთ სხვა საშუალება.
passkey-authentication-error-timeout = საშვის მოთხოვნის ვადა ამოიწურა. გთხოვთ, კვლავ სცადოთ.
passkey-authentication-error-timeout-v2 = საშვით შესვლის დრო ამოიწურა. სცადეთ ხელახლა.
passkey-authentication-error-not-supported-v2 = თქვენს ბრაუზერსა თუ მოწყობილობაზე მხარდაუჭერელია საშვები.
passkey-authentication-error-security = საშვების გამოყენება ვერ ხერხდება ამ გვერდზე. დარწმუნდით საიტის დაცულობაში და კვლავ სცადეთ.
passkey-authentication-error-invalid-state = რაღაც ხარვეზი წარმოიშვა თქვენს საშვთან დაკავშირებით. სცადეთ ხელახლა ან გამოიყენეთ შესვლის სხვა გზა.
passkey-authentication-error-not-readable = წვდომა ვერ მოხერხდა დამმოწმებელთან. სცადეთ ხელახლა ან გამოიყენეთ შესვლის სხვა გზა.
passkey-authentication-error-unexpected = რაღაც ხარვეზია. სცადეთ ხელახლა ან აირჩიეთ შესვლის სხვა გზა.
passkey-authentication-error-not-found = საშვის ამოცნობა ვერ მოხერხდა. შესვლისთვის სხვა გზა გამოიყენეთ.


connect-another-device-signed-in-header = მოგესალმებათ { -brand-firefox }
connect-another-device-email-confirmed-banner = ელფოსტა დადასტურებულია
connect-another-device-signin-confirmed-banner = შესვლა დადასტურებულია
connect-another-device-signin-to-complete-message = შედით ამ { -brand-firefox }-ში გამართვის დასასრულებლად
connect-another-device-signin-link = შესვლა
connect-another-device-still-adding-devices-message = გსურთ კიდევ დაამატოთ მოწყობილობები? შედით { -brand-firefox }-ში სხვა მოწყობილობიდან გამართვის დასასრულებლად
connect-another-device-signin-another-device-to-complete-message = შედით { -brand-firefox }-ში მეორე მოწყობილობიდანაც გამართვის დასასრულებლად
connect-another-device-get-data-on-another-device-message = გსურთ წვდომა თქვენს ჩანართებთან, სანიშნებთან და პაროლებთან სხვა მოწყობილობიდან?
connect-another-device-cad-link = სხვა მოწყობილობის დაკავშირება
connect-another-device-not-now-link = ახლა არა
connect-another-device-android-complete-setup-message = შედით { -brand-firefox }-ში Android-ზე გამართვის დასასრულებლად
connect-another-device-ios-complete-setup-message = შედით { -brand-firefox }-ში iOS-ზე გამართვის დასასრულებლად
connect-another-device-page-title = სხვა მოწყობილობის დაკავშირება


cookies-disabled-header = საჭიროა ადგილობრივი საცავისა და ფუნთუშების გამოყენება
cookies-disabled-enable-prompt-2 = გთხოვთ ჩართოთ ბრაუზერში ფუნთუშებსა და საცავთან წვდომა { -product-mozilla-account(case: "add") } დასაკავშირებლად. შედეგად ამოქმედდება სხვადასხვა შესაძლებლობა, მათ შორის თქვენი სეანსების დამახსოვრების საშუალება.
cookies-disabled-button-try-again = ხელახლა ცდა
cookies-disabled-learn-more = ვრცლად
cookies-disabled-page-title = ჩართული უნდა იყოს ფუნთუშები და ადგილობრივი საცავი


index-page-title = შედით ან შექმენით ანგარიში
index-header = შეიყვანეთ თქვენი ელფოსტა
index-sync-header = განაგრძეთ თქვენი { -product-mozilla-account(case: "ins") }
index-sync-subheader = დაასინქრონეთ სანიშნები, ისტორია და პაროლები ყველგან, სადაც გიყენიათ { -brand-firefox }.
index-relay-header = ელფოსტის ნიღბის შექმნა
index-relay-subheader = გთხოვთ მიუთითოთ ელფოსტის მისამართი, რომელზეც გსურთ გადაიგზავნოს თქვენი შენიღბული ელფოსტიდან წერილები.
index-subheader-with-servicename = განაგრძეთ და იხილეთ { $serviceName }
index-subheader-default = განაგრძეთ და იხილეთ ანგარიშის პარამეტრები
index-cta = შედით ან შექმენით ანგარიში
index-account-info = { -product-mozilla-account } აგრეთვე გზას გიხსნით პირადულობის უზრუნველმყოფ სხვა პროდუქტებისკენაც, რომელთაც ქმნის { -brand-mozilla }.
index-email-input =
    .label = შეიყვანეთ თქვენი ელფოსტა
index-account-delete-success = ანგარიში წარმატებით წაიშალა
index-delete-sync-data-success = თქვენი დასინქრონებული მონაცემები წაშლილია { -brand-mozilla }-ს სერვერებიდან.
index-delete-sync-data-success-still-signed-in = თქვენი დასინქრონებული მონაცემები წაშლილია { -brand-mozilla }-ს სერვერებიდან. მონაცემები კვლავ დასინქრონდება ყველგან, სადაც ჯერ კიდევ შესული ხართ ანგარიშზე.
index-email-bounced = დადასტურების გამოგზავნილი წერილი ელფოსტაზე უარყოფილია. მისამართი მცდარბეჭდილი ხომ არაა?


inline-passwordless-sync-setup-page-title = გსურთ პაროლის არიდება შემდეგ ჯერზე?
inline-passwordless-sync-setup-success-banner-v2 = შესული ხართ და დასინქრონება ჩართულია
inline-passwordless-sync-setup-heading = გსურთ პაროლის არიდება შემდეგ ჯერზე?
inline-passwordless-sync-setup-description = გამოიყენეთ ეს საშვი ანგარიშზე უფრო სწრაფი შესვლისთვის.
inline-passwordless-sync-setup-enable-button = საშვის ჩართვა
inline-passwordless-sync-setup-enabling = ირთვება…
inline-passwordless-sync-setup-not-now-button = ახლა არა
inline-passwordless-sync-setup-success-alert-v2 = ეს საშვი ამოქმედებულია სინქრონიზაციაში შესვლისთვის
inline-passwordless-sync-setup-error-cancelled = საშვის დადასტურება არ დასრულებულა
inline-passwordless-sync-setup-error-cancelled-description = დაამოწმეთ თქვენი საშვი შემდეგი შესვლისას პაროლის ასარიდებლად
inline-passwordless-sync-setup-error-generic-v2 = ამ საშვის ამოქმედება სინქრონიზაციისთვის ვერ ხერხდება. შემდეგ ჯერზე პაროლით მოგიწევთ შესვლა.


inline-recovery-key-setup-create-error = უჰ! ანგარიშის აღდგენის გასაღების შექმნა ვერ ხერხდება. მოგვიანებით სცადეთ.
inline-recovery-key-setup-recovery-created = ანგარიშის აღდგენის გასაღები შექმნილია
inline-recovery-key-setup-download-header = დაიცავით თქვენი ანგარიში
inline-recovery-key-setup-download-subheader = ჩამოტვირთეთ და შეინახეთ ახლავე
inline-recovery-key-setup-download-info = გადაინახეთ ეს გასაღები ადვილად მისაგნებ ადგილას — მოგვიანებით ამ გვერდზე დაბრუნება აღარ შეგეძლებათ.
inline-recovery-key-setup-hint-header = რჩევები უსაფრთხოებისთვის
inline-recovery-key-setup-create-page-title = ანგარიშის აღდგენის გასაღების შექმნა
inline-recovery-key-setup-download-page-title = ჩამოტვირთეთ თქვენი ანგარიშის აღდგენის გასაღები
inline-recovery-key-setup-hint-page-title = დაამატეთ მინიშნება აღდგენის გასაღებს
inline-recovery-setup-choice-page-title = აირჩიეთ აღდგენის გზა
inline-recovery-setup-download-codes-page-title = შეინახეთ სამარქაფო კოდები
inline-recovery-setup-confirm-code-page-title = დაადასტურეთ სამარქაფო კოდი
inline-recovery-setup-phone-number-page-title = აღდგენის ტელეფონის დამატება
inline-recovery-setup-phone-code-page-title = აღდგენის გასაღების დადასტურება
inline-recovery-setup-complete-page-title = ორბიჯიანი დამოწმება ჩართ.


inline-totp-setup-cancel-setup-button = გამართვის გაუქმება
inline-totp-setup-continue-button = გაგრძელება
inline-totp-setup-add-security-link = დაამატეთ დაცვის დამატებითი შრე თქვენი ანგარიშისთვის, შესვლის კოდების მოთხოვნის სახით, <authenticationAppsLink>შესვლის დასამოწმებელი რომელიმე ამ პროგრამიდან</authenticationAppsLink>.
inline-totp-setup-enable-two-step-authentication-default-header-2 = ჩართეთ შესვლის ორბიჯიანი დამოწმება, რომ იხილოთ <span>ანგარიშის პარამეტრები</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = ჩართეთ შესვლის ორბიჯიანი დამოწმება, რომ იხილოთ <span>{ $serviceName }</span>
inline-totp-setup-ready-button = მზადაა
inline-totp-setup-show-qr-custom-service-header-2 = წააკითხეთ შესვლის კოდი, <span>რომ იხილოთ { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = ხელით შეიყვანეთ კოდი, <span>რომ იხილოთ { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = წააკითხეთ შესვლის კოდი, <span>რომ იხილოთ ანგარიშის პარამეტრები</span>
inline-totp-setup-no-qr-default-service-header-2 = ხელით შეიყვანეთ კოდი, <span>რომ იხილოთ ანგარიშის პარამეტრები</span>
inline-totp-setup-enter-key-or-use-qr-instructions = აკრიფეთ ეს საიდუმლო გასაღები შესვლის დასამოწმებელ პროგრამაში. <toggleToQRButton>სანაცვლოდ გსურთ წააკითხოთ QR-კოდი?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = გადაუღეთ QR-კოდს შესვლის დასამოწმებელი პროგრამიდან და შემდეგ შეიყვანეთ მის მიერ მოწოდებული პაროლი. <toggleToManualModeButton>ვერ ხერხდება კოდის წაკითხვა?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = დასრულების შემდეგ დაიწყება უსაფრთხოების კოდების შედგენა გამოსაყენებლად.
inline-totp-setup-security-code-placeholder = შესვლის დამოწმების კოდი
inline-totp-setup-code-required-error = საჭიროა დამოწმების კოდი
tfa-qr-code-alt = გამოიყენეთ კოდი { $code } ორბიჯიანი დამოწმების გასამართად მხარდაჭერილ პროგრამებში.
inline-totp-setup-page-title = ორბიჯიანი დამოწმება
inline-totp-setup-intro-page-title = ორბიჯიანი დამოწმების გამართვა
inline-totp-setup-enrol-page-title = დააკავშირეთ თქვენი დამმოწმებელი პროგრამა


page-not-found-heading = გვერდი ვერ მოიძებნა
page-not-found-description = თქვენ მიერ მოთხოვნილი გვერდი, ვერ მოიძებნა. ჩვენ უკვე გვეცნობა ამის შესახებ და ყველა შესაძლო დაზიანებულ ბმულს გავასწორებთ.
page-not-found-home-button = საწყისი გვერდი
page-not-found-page-title = გვერდი ვერ მოიძებნა


pair-auth-allow-heading-text = ახლახან თქვენ შეხვედით { -brand-firefox }-ში?
pair-auth-allow-confirm-button = დიახ, დადასტურდეს მოწყობილობა
pair-auth-allow-refuse-device-link = თუ თქვენ არ ყოფილხართ, <a>შეცვალეთ პაროლი</a>
pair-auth-allow-page-title = { -brand-firefox } – შესვლის დამოწმება


pair-auth-complete-heading = მოწყობილობა დაკავშირებულია
pair-auth-complete-now-syncing-device-text = ახლა დასინქრონებულია: { $deviceFamily } მოწყობილობაზე { $deviceOS }
pair-auth-complete-sync-benefits-text = ახლა უკვე შეგიძლიათ წვდომა თქვენს გახსნილ ჩანართებთან, პაროლებსა და სანიშნებთან ყველა მოწყობილობიდან.
pair-auth-complete-see-tabs-button = იხილეთ დასინქ. ჩანართები მოწყობილობებიდან
pair-auth-complete-manage-devices-link = მოწყობილობების მართვა


pair-auth-complete-send-tab-heading = ყველფერი მზადაა რამდენიმე ჩანართის გასაგზავნად
pair-auth-complete-send-tab-device-connected = { $deviceFamily } { $deviceOS }-ზე დაკავშირებულია.
pair-auth-complete-send-tab-benefits = თავისუფლად შეგიძლიათ მყისიერად გაგზავნოთ გახსნილი ჩანართები, პაროლები და სანიშნები მოწყობილობებს შორის.
pair-auth-complete-page-title = მოწყობილობა დაკავშირებულია
pair-auth-complete-send-tab-page-title = მზადაა ჩანართების გასაგზავნად


auth-totp-heading-w-default-service = შეიყვანეთ შესვლის კოდი, <span>რომ იხილოთ ანგარიშის პარამეტრები</span>
auth-totp-heading-w-custom-service = შეიყვანეთ შესვლის კოდი, <span>რომ იხილოთ { $serviceName }</span>
auth-totp-instruction = გახსენით შესვლის დასამოწმებელი პროგრამა და შეიყვანეთ შესვლის მოცემული კოდი.
auth-totp-input-label = შეიყვანეთ 6-ციფრიანი კოდი
auth-totp-confirm-button = თანხმობა
auth-totp-code-required-error = შესვლის დამოწმების კოდი აუცილებელია
auth-totp-page-title = მიერთება ორბიჯიანი დამოწმებით


pair-wait-for-supp-heading-text = ახლა საჭიროა დამოწმება <span>თქვენი მეორე მოწყობილობიდან</span>
pair-wait-for-supp-page-title = დამოწმება სხვა მოწყობილობაზე


pair-failure-header-v2 = მოწყობილობის მიერთება ვერ მოხერხდა
pair-failure-message-v2 = გამართვა ვერ დასრულდა. გთხოვთ შეხვიდეთ ანგარიშზე თქვენი ელფოსტით.
pair-failure-try-again-link = ხელახლა ცდა
pair-failure-page-title = მოწყობილობის მიერთება ვერ მოხერხდა


pair-sync-header = დაასინქრონეთ { -brand-firefox } მობილურზე ან პლანშეტზე
pair-cad-header-v2 = სხვა მოწყობილობის დაკავშირება
pair-already-have-firefox-paragraph = უკვე გაქვთ { -brand-firefox } ტელეფონზე ან პლანშეტზე?
pair-sync-your-device-button = დაასინქრონეთ მოწყობილობა
pair-or-download-subheader = ან ჩამოტვირთეთ
pair-scan-to-download-message = წააკითხეთ, რომ ჩამოტვირთოთ { -brand-firefox } მობილურზე ან გაუგზავნეთ საკუთარ თავს <linkExternal>ჩამოსატვირთი ბმული</linkExternal>.
pair-not-now-button = ახლა არა
pair-take-your-data-message = გაიყოლეთ თქვენი სანიშნები და პაროლები ყველგან, სადაც გიყენიათ { -brand-firefox }.
pair-get-started-button = დაიწყეთ
pair-qr-code-aria-label = QR-კოდი


pair-choice-subheader = დაასინქრონეთ თქვენი { -brand-firefox }
pair-choice-description = იხილეთ თქვენი შენახული პაროლები, ჩანართები, გვერდების ისტორია და სხვა — ყველა თქვენს მოწყობილობაზე.
pair-choice-header-send-tab = ჩამოტვირთეთ ან გახსენით { -brand-firefox } იმ მოწყობილობაზე, სადაც გსურთ ჩანართების გაგზავნა
pair-choice-legend = გასაგრძელებლად აირჩიეთ:
pair-choice-has-mobile-title = უკვე მაქვს { -brand-firefox } მობილურზე
pair-choice-has-mobile-description = დაიწყეთ დასინქრონება ახლავე, თუ უკვე გაქვთ { -brand-firefox } მობილურ მოწყობილობაზე.
pair-choice-needs-mobile-title = არ მაქვს { -brand-firefox } მობილურზე
pair-choice-needs-mobile-description = ჩამოტვირთეთ { -brand-firefox } თქვენს მობილურ მოწყობილობაზე, შემდეგ კი დაიწყეთ დასინქრონება.
pair-choice-continue-button = განაგრძეთ
pair-signed-in-successfully = შესვლა წარმატებულია!
pair-account-created-now-syncing = ანგარიში შეიქმნა. ახლა სინქრონდება.
pair-password-created-now-syncing = პაროლი შეიქმნა. ახლა სინქრონდება.


pair-download-subheader = ჩამოტვირთეთ { -brand-firefox } მობილურზე
pair-download-description = { -brand-firefox } რომ დასინქრონდეს ტელეფონზე ან პლანშეტზე, ჯერ უნდა ჩამოტვირთოთ { -brand-firefox } მობილურზე. აი, როგორ:
pair-download-step-scan-qr = <b>ნაბიჯი { $stepNumber }</b>: ჩამოტვირთეთ { -brand-firefox } ამ QR-კოდის წაკითხვით თქვენი მობილურის კამერით:
pair-download-step-continue-sync = <b>ნაბიჯი { $stepNumber }</b>: გახსენით { -brand-firefox } და მიუთითეთ „გაგრძელება დასინქრონებისთვის“ თქვენს მობილურ მოწყობილობაზე.
pair-continue-to-sync-button = განაგრძეთ დასინქრონებისთვის
pair-choice-page-title = სხვა მოწყობილობის დაკავშირება
pair-choice-send-tab-page-title = ჩანართების სხვა მოწყობილობაზე გაგზავნა
pair-download-page-title = ჩამოტვირთეთ { -brand-firefox } მობილურზე


pair-success-header-2 = მოწყობილობა დაკავშირებულია
pair-success-message-2 = მიერთებულია წარმატებით.
pair-success-tab-close-message = ამ ჩანართს თავისით დახურავს { -brand-firefox }.
pair-success-page-title = მოწყობილობა დაკავშირებულია


pair-supp-allow-heading-text = მიერთების დადასტურება <span>ელფოსტისთვის { $email }</span>
pair-supp-allow-confirm-button = მიერთების დადასტურება
pair-supp-allow-cancel-link = გაუქმება
pair-supp-allow-page-title = მიერთების დადასტურება


pair-wait-for-auth-heading-text = ახლა საჭიროა დამოწმება <span>თქვენი მეორე მოწყობილობიდან</span>
pair-wait-for-auth-page-title = დამოწმება სხვა მოწყობილობაზე


pair-unsupported-header = მიერთება აპლიკაციის გამოყენებით
pair-unsupported-message = სისტემის კამერას იყენებდით? მიერთებაა საჭირო { -brand-firefox }-პროგრამიდან.
pair-unsupported-oops-header = უჰ! როგორც ჩანს, არ გაქვთ გამოყენებული { -brand-firefox }.
pair-unsupported-switch-to-firefox = გადართეთ { -brand-firefox }-ზე და გახსენით ეს გვერდი სხვა მოწყობილობაზე დაკავშირებისთვის.
pair-unsupported-oops-mobile = უჰ! როგორც ჩანს, არ გაქვთ გამოყენებული { -brand-firefox }.
pair-unsupported-connecting-mobile-header-v2 = დააკავშირეთ მობილური მოწყობილობა თქვენი { -product-mozilla-account(case: "ins") }
pair-unsupported-connecting-mobile-instructions-v2 = გაუშვით { -brand-firefox } თქვენს კომპიუტერში, ინახულეთ გვერდი <b>firefox.com/pair</b> და მიჰყევით ეკრანზე მითითებებს თქვენი მობილური მოწყობილობის დასაკავშირებლად.
pair-unsupported-learn-more-link-v2 = ვრცლად
pair-unsupported-desktop-firefox-fallback-header-v2 = უჰ, რაღაც ხარვეზი წარმოიქმნა
pair-unsupported-desktop-firefox-fallback-message-v2 = გთხოვთ დახუროთ ჩანართი და კვლავ სცადოთ.
pair-unsupported-desktop-non-firefox-page-title = საჭიროა { -brand-firefox }
pair-unsupported-system-camera-page-title = მიერთება აპლიკაციის გამოყენებით
pair-unsupported-mobile-page-title = დააკავშირეთ თქვენი მობილური მოწყობილობა
pair-unsupported-desktop-firefox-fallback-page-title = რაღაც ხარვეზი წარმოიქმნა


pair2-authority-approve-sign-in-heading = დამოწმებულია ეს შესვლა?
pair2-authority-approve-sign-in-confirm-button = დიახ, დამოწმებულია შესვლა
pair2-authority-approve-sign-in-change-password = თქვენ არ ყოფილხართ? <changePassword>შეცვალეთ პაროლი</changePassword>
pair2-authority-approve-sign-in-page-title = შესვლის დამოწმება


pair2-authority-continue-on-mobile-heading = განაგრძეთ მობილურ მოწყობილობაზე
pair2-authority-continue-on-mobile-description = მიჰყევით ნაბიჯებს ტელეფონზე ან პლანშეტზე.
pair2-authority-continue-on-mobile-cancel-button = გაუქმება
pair2-authority-continue-on-mobile-page-title = განაგრძეთ მობილურ მოწყობილობაზე


pair2-authority-download-firefox-heading = გახსენით { -brand-firefox } დასინქრონებისთვის
pair2-authority-download-firefox-instruction-v2 = მოწყობილობებს შორის სინქრონიზაციისთვის გახსენით { -brand-firefox } ამ მოწყობილობაზე და ინახულეთ გვერდი <b>firefox.com/pair</b>.
pair2-authority-download-firefox-cta = ჩამოტვირთეთ { -brand-firefox }
pair2-authority-download-firefox-page-title = გახსენით { -brand-firefox } დასინქრონებისთვის


pair2-authority-scan-qr-heading = წააკითხეთ მობილურ მოწყობილობასთან დასაკავშირებლად
pair2-authority-scan-qr-instruction = წააკითხეთ QR-კოდი ტელეფონით ან პლანშეტით, რომ დაასინქრონოთ { -brand-firefox } არსებული სანიშნებით, ჩანართებითა თუ სხვ.
pair2-authority-scan-qr-code-aria-label = QR-კოდი მობილურ მოწყობილობასთან დასაკავშირებლად
pair2-authority-scan-qr-other-ways-link = სხვა გზები შესვლისთვის
pair2-authority-scan-qr-skip-button = ამჟამად გამოტოვება
pair2-authority-scan-qr-page-title = წააკითხეთ მობილურ მოწყობილობასთან დასაკავშირებლად


pair2-authority-sync-success-heading-v2 = მოწყობილობა დაკავშირებულია
pair2-authority-sync-success-description-v2 = სინქრონიზაცია მიმდინარეობს. დასინქრონებული მონაცემების გამოჩენამ შეიძლება გარკვეულ ხანს გასტანოს. ამასობაში შეგიძლიათ განაგრძოთ გვერდების მონახულება.
pair2-authority-sync-success-sync-settings-button-v2 = სინქრონიზაციის პარამეტრების მართვა
pair2-authority-sync-success-page-title = მოწყობილობა დაკავშირებულია


pair2-authority-timeout-and-cancel-timeout-heading = კიდევ გსურთ მოწყობილობის დაკავშირება?
pair2-authority-timeout-and-cancel-timeout-description = როგორც ჩანს, დრო ამოიწურა. სცადეთ ხელახლა, თუ კვლავ გსურთ თქვენი მობილური მოწყობილობის დაკავშირება, რომ დაასინქრონოთ { -brand-firefox } მონაცემებიანად.
pair2-authority-timeout-and-cancel-cancelled-heading = გაუქმებულია
pair2-authority-timeout-and-cancel-canceled-description = თუ გადაიფიქრებთ ან გსურთ სხვა მოწყობილობის დაკავშირება, კვლავ სცადეთ.
pair2-authority-timeout-and-cancel-try-again-button = ხელახლა ცდა
pair2-authority-timeout-and-cancel-sync-settings-button = სინქრონიზაციის პარამეტრები
pair2-authority-timeout-and-cancel-timeout-page-title = კავშირის დრო ამოიწურა
pair2-authority-timeout-and-cancel-cancelled-page-title = მიერთება გაუქმებულია


pair2-supplicant-approve-sign-in-heading = ბოლო ნაბიჯი დასინქრონებისთვის
pair2-supplicant-approve-sign-in-instruction = დაადასტურეთ შესვლა თქვენს კომპიუტერზე.
pair2-supplicant-approve-sign-in-cancel-button = გაუქმება
pair2-supplicant-approve-sign-in-page-title = ბოლო ნაბიჯი დასინქრონებისთვის


pair2-supplicant-connect-this-device-heading = დაუკავშირდეს ეს მოწყობილობა თქვენს ანგარიშს?
pair2-supplicant-connect-this-device-connect-button = დაკავშირება
pair2-supplicant-connect-this-device-cancel-button = გაუქმება
pair2-supplicant-connect-this-device-page-title = ამ მოწყობილობის დაკავშირება


pair2-supplicant-download-firefox-heading-v2 = გახსენით { -brand-firefox } ამ მოწყობილობაზე
pair2-supplicant-download-firefox-description-v2 = ჩამოტვირთეთ { -brand-firefox } სანიშნების, ისტორიისა და ა. შ. დასინქრონებისთვის სხვადასხვა მოწყობილობაზე.
pair2-supplicant-download-firefox-continue-button = გასაგრძელებლად გამოიყენეთ { -brand-firefox }
pair2-supplicant-download-firefox-opening-button = იხსნება { -brand-firefox }…
pair2-supplicant-download-firefox-download-button = ჩამოტვირთეთ { -brand-firefox }
pair2-supplicant-download-firefox-have-firefox-button = უკვე მაქვს { -brand-firefox }
pair2-supplicant-download-firefox-learn-more-link = ვრცლად
pair2-supplicant-download-firefox-page-title = გახსენით { -brand-firefox } ამ მოწყობილობაზე


pair2-supplicant-connect-hint-page-title = მიერთების დასრულება პროგრამაში


pair2-supplicant-ready-to-scan-heading = რომ დაკავშირდეს მოწყობილობა
pair2-supplicant-ready-to-scan-instruction = თქვენს კომპიუტერზე, გახსენით { -brand-firefox }, მოინახულეთ გვერდი <b>firefox.com/pair</b> და მიჰყევით ეკრანზე მითითებებს ამ მობილური მოწყობილობის დასაკავშირებლად.
pair2-supplicant-ready-to-scan-learn-more-link = ვრცლად
pair2-supplicant-ready-to-scan-page-title = მზადაა წასაკითხად


pair2-supplicant-sync-success-heading = მოწყობილობა დაკავშირებულია
pair2-supplicant-sync-success-description-v2 = სინქრონიზაცია მიმდინარეობს. დასინქრონებული მონაცემების გამოჩენამ შეიძლება გარკვეულ ხანს გასტანოს. ამასობაში შეგიძლიათ განაგრძოთ გვერდების მონახულება.
pair2-supplicant-sync-success-page-title = მოწყობილობა დაკავშირებულია


pair2-supplicant-timeout-and-cancel-timeout-heading = როგორც ჩანს, დრო ამოიწურა
pair2-supplicant-timeout-and-cancel-timeout-description = მობილური მოწყობილობის დასაკავშირებლად, რომ დასინქრონდეს { -brand-firefox } მონაცემებიანად, ინახულეთ გვერდი <b>firefox.com/pair</b> თქვენს კომპიუტერში.
pair2-supplicant-timeout-and-cancel-cancelled-heading = გაუქმებულია
pair2-supplicant-timeout-and-cancel-canceled-description = მოწყობილობის დასაკავშირებლად ნებისმიერ დროს, ინახულეთ გვერდი <b>firefox.com/pair</b> თქვენს კომპიუტერში.
pair2-supplicant-timeout-and-cancel-signed-in-heading = ეს მოწყობილობა უკვე შესულია
pair2-supplicant-timeout-and-cancel-signed-in-description = თქვენი კომპიუტერის ანგარიშთან დასაკავშირებლად ჯერ არსებული ანგარიშიდან უნდა გამოვიდეს { -brand-firefox } ამ მოწყობილობაზე, შემდეგ კი კომპიუტერიდან უნდა გაიხსნას <b>firefox.com/pair</b> შესვლის დასასრულებლად.
pair2-supplicant-timeout-and-cancel-timeout-page-title = კავშირის დრო ამოიწურა
pair2-supplicant-timeout-and-cancel-cancelled-page-title = მიერთება გაუქმებულია
pair2-supplicant-timeout-and-cancel-signed-in-page-title = მოწყობილობა უკვე შესულია


permissions-heading = { $serviceName } ითხოვს წვდომას:
permissions-label-email = ელფოსტის მისამართი
permissions-label-display-name = გამოსაჩენი სახელი
permissions-label-avatar = ანგარიშის სურათი
permissions-continue-button = განაგრძეთ
permissions-cancel-button = გაუქმება
permissions-page-title = ნებართვების გადახედვა


force-password-change-heading = გთხოვთ, შეცვალოთ თქვენი პაროლი
force-password-change-info = თქვენს { -product-mozilla-account(case: "loc") } საეჭვო მოქმედება შევნიშნეთ. თქვენი ანგარიშის დასაცავად გთხოვთ, შექმნათ ახალი პაროლი. ამ პაროლით შეძლებთ დაიბრუნოთ თქვენი { -product-mozilla-account(case: "gen") } ყველა მოქმედი მომსახურება.
force-password-change-data-info = დასინქრონებული ისტორია, სანიშნები, ანგარიშები და სხვა პირადი მონაცემები არ დაიკარგება.
force-password-change-page-title = შეცვალეთ თქვენი პაროლი


service-welcome-signup-success-banner = { -product-mozilla-account } დამოწმებულია
service-welcome-signin-success-banner = შესვლა წარმატებულია!
service-welcome-vpn-heading = შემდეგ: ჩართეთ VPN
service-welcome-vpn-description = კიდევ ერთი ნაბიჯი თქვენი ბრაუზერის პირადულობის ასამაღლებლად. გადადით გახსნილ არეში და ჩართეთ.
service-welcome-vpn-page-title = ჩაირთოს VPN


set-password-heading-v2 = პაროლის შექმნა დასინქრონებისთვის
set-password-info-v2 = ამით დაიშიფრება თქვენი მონაცემები. განსხვავებული პაროლებით უნდა გქონდეთ ანგარიშები { -brand-google } და { -brand-apple }.


set-password-passwordless-info = ეს პაროლი შიფრავს თქვენს დასინქრონებულ მონაცემებს და ინახავს უსაფრთხოდ.
set-password-page-title = პაროლის შექმნა დასინქრონებისთვის


third-party-auth-callback-message = გთხოვთ მოითმინოთ, სანამ გადამისამართდებით დამოწმებულ პროგრამაში.


account-recovery-confirm-key-heading = შეიყვანეთ ანგარიშის აღდგენის გასაღები
account-recovery-confirm-key-instruction = ეს გასაღები აღადგენს თქვენს დაშიფრულ მონაცემებს, მათ შორის პაროლებსა და სანიშნებს, რომელთაც { -brand-firefox } ინახავს სერვერებზე.
account-recovery-confirm-key-input-label =
    .label = შეიყვანეთ ანგარიშის აღდგენის 32-სიმბოლოიანი გასაღები
account-recovery-confirm-key-hint = თქვენი შესანახის მინიშნებაა:
account-recovery-confirm-key-button-2 = გაგრძელება
account-recovery-lost-recovery-key-link-2 = ვერ იპოვეთ ანგარიშის აღდგენის გასაღები?
account-recovery-confirm-key-page-title = პაროლის განულება აღდგენის გასაღებით


complete-reset-pw-header-v2 = შექმენით ახალი პაროლი
complete-reset-password-success-alert = პაროლი დაყენებულია
complete-reset-password-error-alert = სამწუხაროდ, ხარვეზი წარმოიშვა პაროლის დაყენებისას
complete-reset-pw-recovery-key-link = გამოიყენეთ ანგარიშის აღდგენის გასაღები
reset-password-complete-banner-heading = თქვენი პაროლი აღდგა.
reset-password-complete-banner-message = არ დაგავიწყდეთ ანგარიშის აღდგენის ახალი გასაღებების შედგენა თქვენი { -product-mozilla-account(case: "gen") } პარამეტრებიდან მომავალში შესვლის ხარვეზების ასარიდებლად.
complete-reset-password-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.
complete-reset-password-page-title = შექმენით ახალი პაროლი
confirm-backup-code-reset-password-input-label = შეიყვანეთ 10-ნიშნა კოდი
confirm-backup-code-reset-password-confirm-button = თანხმობა
confirm-backup-code-reset-password-subheader = შეიყვანეთ შესვლის სამარქაფო კოდი
confirm-backup-code-reset-password-instruction = შეიყვანეთ რომელიმე ერთჯერადი კოდი, რომელიც შეინახეთ ორბიჯიანი დამოწმების გამართვისას.
confirm-backup-code-reset-password-locked-out-link = ვერ ახერხებთ შესვლას?
confirm-backup-code-reset-password-page-title = პაროლის აღდგენა სამარქაფო კოდით


confirm-reset-password-with-code-heading = შეამოწმეთ თქვენი ელფოსტა
confirm-reset-password-with-code-instruction = გამოგზავნილია დასადასტურებელი კოდი მისამართზე <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = შეიყვანეთ 8-ნიშნა კოდი 10 წუთში
confirm-reset-password-otp-submit-button = გაგრძელება
confirm-reset-password-otp-resend-code-button = კოდის კვლავ გაგზავნა
confirm-reset-password-otp-different-account-link = სხვა ანგარიშის გამოყენება
confirm-reset-password-with-code-page-title = შეამოწმეთ თქვენი ელფოსტა პაროლის გასანულებლად


confirm-totp-reset-password-header = პაროლის განულება
confirm-totp-reset-password-subheader-v2 = ორბიჯიანი დამოწმების კოდის შეყვანა
confirm-totp-reset-password-instruction-v2 = გამოიყენეთ <strong>დამმოწმებელი პროგრამა</strong> პაროლის აღსადგენად.
confirm-totp-reset-password-trouble-code = ვერ ახერხებთ კოდის შეყვანას?
confirm-totp-reset-password-confirm-button = დასტური
confirm-totp-reset-password-input-label-v2 = შეიყვანეთ 6-ნიშნა კოდი
confirm-totp-reset-password-use-different-account = სხვა ანგარიშის გამოყენება
confirm-totp-reset-password-page-title = პაროლის განულება ორბიჯიანი დამოწმებით


password-reset-flow-heading = პაროლის განულება
password-reset-forgot-heading = დაგავიწყდათ პაროლი?
password-reset-alternatives-body = <signInLink>ანგარიშზე სხვა გზით შესასვლელად მოსინჯეთ { -brand-google }, { -brand-apple } ან საშვი.</signInLink> ანდაც შეიყვანეთ თქვენი ელფოსტა და გამოგიგზავნით კოდს პაროლის აღსადგენად.
password-reset-email-input =
    .label = შეიყვანეთ თქვენი ელფოსტა
password-reset-submit-button-2 = განაგრძეთ
password-reset-data-recovery-warning = პაროლის განულებამ შესაძლოა იმოქმედოს დასინქრონებული მონაცემების აღდგენის შესაძლებლობაზე. <learnMoreLink>ვრცლად</learnMoreLink>
password-reset-flow-page-title = პაროლის განულება


reset-password-complete-header = თქვენი პაროლი აღდგა.
reset-password-confirmed-cta = განაგრძეთ და იხილეთ { $serviceName }
reset-password-confirmed-page-title = პაროლის განულება დასრულდა


password-reset-recovery-method-header = პაროლის განულება
password-reset-recovery-method-subheader = აირჩიეთ აღდგენის გზა
password-reset-recovery-method-details = დარწმუნდით, რომ იყენებთ აღდგენის რომელიმე საშუალებას.
password-reset-recovery-method-phone = აღდგენის ტელეფონი
password-reset-recovery-method-code = შესვლის სამარქაფო კოდები
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } კოდია დარჩენილი
       *[other] { $numBackupCodes } კოდია დარჩენილი
    }
password-reset-recovery-method-send-code-error-heading = ხარვეზი წარმოიშვა კოდის გამოგზავნისას თქვენს აღდგენის ტელეფონზე
password-reset-recovery-method-send-code-error-description = გთხოვთ, სცადოთ მოგვიანებით ან გამოიყენოთ დამოწმების სამარქაფო კოდები.
password-reset-recovery-method-page-title = პაროლის განულება აღდგენის გზით


reset-password-recovery-phone-flow-heading = პაროლის განულება
reset-password-recovery-phone-heading = შეიყვანეთ აღდგენის კოდი
reset-password-recovery-phone-instruction-v3 = 6-ციფრიანი კოდი ტექსტური შეტყობინებით გამოიგზავნა ნომერზე დაბოლოებით <span>{ $lastFourPhoneDigits }</span>. კოდს ვადა გაუვა 5 წუთში. არავის გაუზიაროთ.
reset-password-recovery-phone-input-label = შეიყვანეთ 6-ციფრიანი კოდი
reset-password-recovery-phone-code-submit-button = თანხმობა
reset-password-recovery-phone-resend-code-button = კოდის კვლავ გაგზავნა
reset-password-recovery-phone-resend-success = კოდი გამოგზავნილია
reset-password-recovery-phone-locked-out-link = ვეღარ ახერხებთ შესვლას?
reset-password-recovery-phone-send-code-error-heading = ხარვეზი წარმოიშვა კოდის გამოგზავნისას
reset-password-recovery-phone-code-verification-error-heading = ხარვეზი წარმოიშვა კოდის დამოწმებისას
reset-password-recovery-phone-general-error-description = გთხოვთ სცადოთ მოგვიანებით.
reset-password-recovery-phone-invalid-code-error-description = კოდი უმართებულო ან ვადაგასულია.
reset-password-recovery-phone-invalid-code-error-link = სანაცვლოდ გამოიყენებთ დამოწმების სამარქაფო კოდებს?
reset-password-recovery-phone-page-title = პაროლის განულება აღდგენის ტელეფონით
reset-password-with-recovery-key-verified-page-title = პაროლი აღდგა წარმატებით
reset-password-complete-new-password-saved = ახალი პაროლი შენახულია!
reset-password-complete-recovery-key-created = შექმნილია ანგარიშის აღდგენის გასაღები. ჩამოტვირთეთ და შეინახეთ ახლავე
reset-password-complete-recovery-key-download-info =
    ეს გასაღები გადამწყვეტია
    მონაცემთა აღდგენისთვის, თუ დაგავიწყდებათ პაროლი. <b>ჩამოტვირთეთ და შეინახეთ უსაფრთხოდ
    ახლავე, ვინაიდან მოგვიანებით ვეღარ შეძლებთ ამ გვერდთან წვდომას.</b>
reset-password-with-recovery-key-verified-hint-page-title = დაამატეთ მინიშნება აღდგენის გასაღებს


server-error-heading = 500 შეცდომა
server-error-description = ვწუხვართ, რაღაც ხარვეზი წარმოიშვა. ჩვენ უკვე გვეცნობა ამის შესახებ და დავიწყებთ მუშაობას მის გამოსასწორებლად.
server-error-home-button = საწყისი გვერდი
server-error-page-title = სერვერის შეცდომა


error-label = შეცდომა:
validating-signin = მიმდინარეობს შესვლის დამოწმება…
complete-signin-error-header = დადასტურების შეცდომა
signin-link-expired-header = დასადასტურებელი ბმული ვადაგასულია
signin-link-expired-message-2 = ბმული, რომელზეც გადახვედით ვადაგასულია ან უკვე გამოყენებულია.
complete-signin-error-page-title = შესვლის დადასტურების შეცდომა
complete-signin-validating-page-title = შესვლა მოწმდება


signin-password-page-title = მიუთითეთ თქვენი პაროლი
signin-cached-page-title = შესვლა
signin-alternative-auth-page-title = შესვლის ხერხის არჩევა
signin-password-needed-header-2 = შეიყვანეთ პაროლი <span>თქვენი { -product-mozilla-account(case: "ben") }</span>
signin-button-start-syncing = დასინქ. დაწყება
signin-subheader-without-logo-with-servicename = გაიხსნება { $serviceName }
signin-subheader-without-logo-default = გადასვლა ანგარიშის პარამეტრებზე
signin-button = შესვლა
signin-header = შესვლა
signin-use-a-different-account-link = სხვა ანგარიშის გამოყენება
signin-forgot-password-link = დაგავიწყდათ პაროლი?
signin-password-button-label = პაროლი
signin-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.
signin-code-expired-error = კოდი ვადაგასულია. გთხოვთ, ხელახლა შეხვიდეთ ანგარიშზე.
signin-recovery-error = რაღაც ხარვეზი წარმოიქმნა. გთხოვთ, შეხვიდეთ მოგვიანებით.
signin-account-locked-banner-heading = პაროლის განულება
signin-account-locked-banner-description = ჩვენ ანგარიში ჩაიკეტა საეჭვო მოქმედებებისგან თავდასაცავად.
signin-account-locked-banner-link = შესვლისთვის გაანულეთ პაროლი


report-signin-link-damaged-body = ბმულს, რომელზეც გადახვედით ან სიმბოლოები აკლია, ან დაზიანებულია თქვენი ელფოსტის კლიენტის მიერ. ყურადღებით გადმოიტანეთ მისამართი და სცადეთ ხელახლა.
report-signin-header = გსურთ მოგვახსენოთ უნებართვო შესვლის შესახებ?
report-signin-body = ესაა შეტყობინება თქვენს ანგარიშთან წვდომის მცდელობის შესახებ. საეჭვოდ მიგაჩნიათ და გსურთ მოგვახსენოთ ამის შესახებ?
report-signin-submit-button = საეჭვო მოქმედების მოხსენება
report-signin-support-link = რის გამოა ეს?
report-signin-error = სამწუხაროდ, ხარვეზი წარმოიშვა მოხსენებისას.
report-signin-page-title = უნებართვო შესვლის მოხსენება
signin-bounced-header = ვწუხვართ. თქვენი ანგარიში ჩაკეტილია.
signin-bounced-message = დასადასტურებელი ბმულის { $email } ელფოსტაზე გამოგზავნა ვერ მოხერხდა და თქვენი ანგარიში ჩაიკეტა { -brand-firefox }-მონაცემთა უსაფრთხოებისთვის.
signin-bounced-help = თუ ელფოსტის მითითებული მისამართი მართებულია, <linkExternal>გვაცნობეთ</linkExternal> და დაგეხმარებით თქვენს ანგარიშთან წვდომის დაბრუნებაში.
signin-bounced-create-new-account = აღარ ფლობთ ელფოსტის ამ მისამართს? შექმენით ახალი ანგარიში
back = უკან
signin-bounced-page-title = ანგარიში ჩაიკეტა


signin-passkey-fallback-header = დაასრულეთ შესვლა
signin-passkey-fallback-heading = დასინქრონებისთვის მიუთითეთ პაროლი.
signin-passkey-fallback-body = თქვენი მონაცემების უსაფრთხოებისთვის ამ საშვის გამოყენებისას პაროლი უნდა შეიყვანოთ.
signin-passkey-fallback-password-label = პაროლი
signin-passkey-fallback-continue = განაგრძეთ
signin-passkey-fallback-forgot-password-link = დაგავიწყდათ პაროლი?
signin-passkey-fallback-no-prf-heading = პაროლი საჭიროა ამ მოწყობილობაზე
signin-passkey-fallback-no-prf-description = ეს ბრაუზერი ან მოწყობილობა ვერ გამოიყენებს საშვს დასინქრონებისთვის.
signin-passkey-fallback-unwrap-failed-heading = თქვენი საშვი სინქრონიზაციის გახსნას ვერ ახერხებს
signin-passkey-fallback-unwrap-failed-description = რაღაც ხარვეზი წარმოიქმნა, ასე რომ, ამჯერად პაროლი დაგჭირდებათ.
signin-passkey-fallback-wrap-unusable-link = ვრცლად
signin-passkey-fallback-page-title = მიუთითეთ თქვენი პაროლი დასინქრონებისთვის


signin-passwordless-code-heading = შეიყვანეთ დადასტურების კოდი
signin-passwordless-code-subheading = ანგარიშზე შესვლას მხოლოდ ერთი ნაბიჯი სჭირდება ამ კოდით სარგებლობისას.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> { $expirationMinutes } წუთის განმავლობაში.
       *[other] შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> { $expirationMinutes } წუთის განმავლობაში.
    }
signin-passwordless-code-input-label-v2 = შეიყვანეთ 6-ციფრიანი კოდი
signin-passwordless-code-confirm-button = თანხმობა
signin-passwordless-code-required-error = საჭიროა დასტურის კოდი
signin-passwordless-code-expired = კოდი ვადაგასულია?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] ახალი კოდი ელფოსტაზე მოვა { $seconds } წამში
       *[other] ახალი კოდი ელფოსტაზე მოვა { $seconds } წამში
    }
signin-passwordless-code-resend-link = ახალი კოდის გაგზავნა.
signin-passwordless-code-resend-error = Რაღაც ხარვეზი წარმოიშვა. ახალი კოდის გაგზავნა ვერ მოხერხდა.
signin-passwordless-code-other-account-link = სხვა ანგარიშის გამოყენება


signup-passwordless-code-subheading = ანგარიშის შექმნას მხოლოდ ერთი ნაბიჯი სჭირდება ამ კოდით სარგებლობისას.


signin-passwordless-totp-required = ორბიჯიანი დამოწმება ჩართულია თქვენს ანგარიშზე. გთხოვთ, შეხვიდეთ ანგარიშზე თქვენი პაროლით.
signin-passwordless-code-page-title = შესვლა ელფოსტის კოდით
signup-passwordless-code-page-title = შექმნა ელფოსტის კოდით


signin-recovery-method-header = შესვლა
signin-recovery-method-subheader = აირჩიეთ აღდგენის გზა
signin-recovery-method-details = დარწმუნდით, რომ იყენებთ აღდგენის რომელიმე საშუალებას.
signin-recovery-method-phone = აღდგენის ტელეფონი
signin-recovery-method-code-v2 = შესვლის სამარქაფო კოდები
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } კოდია დარჩენილი
       *[other] { $numBackupCodes } კოდია დარჩენილი
    }
signin-recovery-method-send-code-error-heading = ხარვეზი წარმოიშვა კოდის გამოგზავნისას თქვენს აღდგენის ტელეფონზე
signin-recovery-method-send-code-error-description = გთხოვთ, სცადოთ მოგვიანებით ან გამოიყენოთ დამოწმების სამარქაფო კოდები.
signin-recovery-method-page-title = შესვლა აღდგენის გზით


signin-recovery-code-heading = შესვლა
signin-recovery-code-sub-heading = შეიყვანეთ შესვლის სამარქაფო კოდი
signin-recovery-code-instruction-v3 = შეიყვანეთ რომელიმე ერთჯერადი კოდი, რომელიც შეინახეთ ორბიჯიანი დამოწმების გამართვისას.
signin-recovery-code-input-label-v2 = შეიყვანეთ 10-ნიშნა კოდი
signin-recovery-code-confirm-button = თანხმობა
signin-recovery-code-phone-link = აღდგენის ტელეფონის გამოყენება
signin-recovery-code-support-link = ვერ ახერხებთ შესვლას?
signin-recovery-code-required-error = შესვლის დამოწმების სამარქაფო კოდი აუცილებელია
signin-recovery-code-use-phone-failure = ხარვეზი წარმოიშვა კოდის გამოგზავნისას თქვენს აღდგენის ტელეფონზე
signin-recovery-code-use-phone-failure-description = გთხოვთ სცადოთ მოგვიანებით.
signin-recovery-code-page-title = შესვლა სამარქაფო კოდით


signin-recovery-phone-flow-heading = შესვლა
signin-recovery-phone-heading = შეიყვანეთ აღდგენის კოდი
signin-recovery-phone-instruction-v3 = ექვსციფრიანი კოდი ტექსტური შეტყობინებით გამოიგზავნა ნომერზე დაბოლოებით <span>{ $lastFourPhoneDigits }</span>. კოდს ვადა გაუვა 5 წუთში. არავის გაუზიაროთ.
signin-recovery-phone-input-label = შეიყვანეთ 6-ციფრიანი კოდი
signin-recovery-phone-code-submit-button = თანხმობა
signin-recovery-phone-resend-code-button = კოდის კვლავ გაგზავნა
signin-recovery-phone-resend-success = კოდი გამოგზავნილია
signin-recovery-phone-locked-out-link = ვერ ახერხებთ შესვლას?
signin-recovery-phone-send-code-error-heading = ხარვეზი წარმოიშვა კოდის გამოგზავნისას.
signin-recovery-phone-code-verification-error-heading = ხარვეზი წარმოიშვა კოდის დამოწმებისას.
signin-recovery-phone-general-error-description = გთხოვთ კვლავ სცადოთ მოგვიანებით.
signin-recovery-phone-invalid-code-error-description = კოდი უმართებულო ან ვადაგასულია.
signin-recovery-phone-invalid-code-error-link = სანაცვლოდ გამოიყენებთ დამოწმების სამარქაფო კოდებს?
signin-recovery-phone-success-message = შესვლა წარმატებულია. შეზღუდვები შეიძლება ახლდეს, თუ კვლავ გამოიყენებთ აღდგენის ტელეფონს.
signin-recovery-phone-page-title = შესვლა აღდგენის ტელეფონით


signin-reported-header = გმადლობთ ყურადღებისთვის
signin-reported-message = ჩვენი გუნდი უკვე გაფრთხილებულია. ამგვარი მოხსენებები გვეხმარება დამრღვევების გამოვლენასა და თავდაცვაში.
signin-reported-page-title = შესვლის მოხსენება გაგზავნილია


signin-token-code-heading-2 = შეიყვანეთ დასტურის კოდი<span> თქვენი { -product-mozilla-account(case: "ben") }</span>
signin-token-code-instruction-v2 = შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> 5 წუთის განმავლობაში.
signin-token-code-input-label-v2 = შეიყვანეთ 6-ციფრიანი კოდი
signin-token-code-confirm-button = დასტური
signin-token-code-code-expired = კოდი ვადაგასულია?
signin-token-code-resend-code-link = ახალი კოდის გაგზავნა.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] ახალი კოდი გაგზავნეთ { $seconds } წამში
       *[other] ახალი კოდი გაგზავნეთ { $seconds } წამში
    }
signin-token-code-required-error = საჭიროა დასტურის კოდი
signin-token-code-resend-error = Რაღაც ხარვეზი წარმოიშვა. ახალი კოდის გაგზავნა ვერ მოხერხდა.
signin-token-code-instruction-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.
signin-token-code-page-title = შესვლის დადასტურება ელფოსტის კოდით


signin-totp-code-header = შესვლა
signin-totp-code-subheader-v2 = ორბიჯიანი დამოწმების კოდის შეყვანა
signin-totp-code-instruction-v4 = გამოიყენეთ <strong>დამმოწმებელი პროგრამა</strong> შესვლის დასამოწმებლად.
signin-totp-code-input-label-v4 = შეიყვანეთ 6-ნიშნა კოდი
signin-totp-code-aal-banner-header = რატომ მოგეთხოვათ დამოწმება?
signin-totp-code-aal-banner-content = ორსაფეხურიანი დამოწმება გაქვთ გამართული ანგარიშზე, მაგრამ ამ მოწყობილობიდან კოდით ჯერ არ შესულხართ.
signin-totp-code-aal-sign-out = გამოსვლა ამ მოწყობილობაზე
signin-totp-code-aal-sign-out-error = სამწუხაროდ, ხარვეზი წარმოიშვა გამოსვლისას
signin-totp-code-confirm-button = დასტური
signin-totp-code-other-account-link = სხვა ანგარიშის გამოყენება
signin-totp-code-recovery-code-link = ვერ შეგყავთ კოდი?
signin-totp-code-required-error = შესვლის დამოწმების კოდი აუცილებელია
signin-totp-code-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.
signin-totp-code-page-title = შესვლა ორბიჯიანი დამოწმებით


signin-unblock-header = ამ შესვლის დამოწმება
signin-unblock-body = იხილეთ თქვენი ელფოსტა { $email }, რომელზეც გამოგზავნილია დამოწმების კოდი.
signin-unblock-code-input = შეიყვანეთ დამოწმების კოდი
signin-unblock-submit-button = განაგრძეთ
signin-unblock-code-required-error = დამოწმების კოდი აუცილებელია
signin-unblock-code-incorrect-length = დამოწმების კოდი უნდა შედგებოდეს 8 სიმბოლოსგან
signin-unblock-code-incorrect-format-2 = დამოწმების კოდი უნდა შეიცავდეს მხოლოდ ასოებს და/ან ციფრებს
signin-unblock-resend-code-button = არ მიგიღიათ და არც ჯართის საქაღალდეშია? გაგზავნეთ ხელახლა
signin-unblock-support-link = რის გამოა ეს?
signin-unblock-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.
signin-unblock-page-title = ამ შესვლის დამოწმება


confirm-signup-code-page-title-2 = ელფოსტის დადასტურება
confirm-signup-code-heading-2 = შეიყვანეთ დასტურის კოდი <span>თქვენი { -product-mozilla-account(case: "ben") }</span>
confirm-signup-code-instruction-v2 = შეიყვანეთ კოდი, რომელიც მოგივათ ელფოსტაზე <email>{ $email }</email> 5 წუთის განმავლობაში.
confirm-signup-code-input-label = შეიყვანეთ 6-ციფრიანი კოდი
confirm-signup-code-confirm-button = დასტური
confirm-signup-code-sync-button = დასინქ. დაწყება
confirm-signup-code-code-expired = კოდი ვადაგასულია?
confirm-signup-code-resend-code-link = ახალი კოდის გაგზავნა.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] ახალი კოდი გაგზავნეთ { $seconds } წამში
       *[other] ახალი კოდი გაგზავნეთ { $seconds } წამში
    }
confirm-signup-code-success-alert = ანგარიში წარმატებით დამოწმდა
confirm-signup-code-is-required-error = დადასტურების კოდის აუცილებელია
confirm-signup-code-desktop-relay = { -brand-firefox } ეცდება შესვლის შემდგომ უკან დაგაბრუნოთ ელფოსტის ნიღბის გამოსაყენებლად.


signup-heading-v2 = პაროლის შექმნა
signup-relay-info = პაროლი საჭიროა შენიღბული ელფოსტის უსაფრთხოდ სამართავად და დაცვის საშუალებებთან წვდომისთვის, რომელთაც უზრუნველყოფს { -brand-mozilla }.
signup-sync-info = დაასინქრონეთ თქვენი პაროლები, სანიშნები და სხვა მონაცემები ყველგან, სადაც კი გიყენიათ { -brand-firefox }.
signup-sync-info-with-payment = დაასინქრონეთ თქვენი პაროლები, გადახდის საშუალებები, სანიშნები და სხვა მონაცემები ყველგან, სადაც კი გიყენიათ { -brand-firefox }.
signup-change-email-link = ელფოსტის შეცვლა
signup-page-title = ანგარიშის შექმნა


signup-confirmed-sync-header = სინქრონიზაცია ჩართულია
signup-confirmed-sync-success-banner = { -product-mozilla-account } დამოწმებულია
signup-confirmed-sync-button = დაიწყეთ მოგზაურობა ინტერნეტში
signup-confirmed-sync-description-with-payment-v2 = თქვენი პაროლები, გადახდის საშუალებები, მისამართები, სანიშნები, ისტორია და ა. შ. შესაძლებელია დაასინქრონოთ ყველგან, სადაც გიყენიათ { -brand-firefox }.
signup-confirmed-sync-description-v2 = თქვენი პაროლები, მისამართები, სანიშნები, ისტორია და ა. შ. შესაძლებელია დაასინქრონოთ ყველგან, სადაც გიყენიათ { -brand-firefox }.
signup-confirmed-sync-add-device-link = სხვა მოწყობილობის დამატება
signup-confirmed-sync-manage-sync-button = სინქრონიზაციის მართვა
signup-confirmed-sync-set-password-success-banner = დასინქრონების პაროლი შეიქმნა
signup-confirmed-sync-page-title = სინქრონიზაცია ჩართულია


update-firefox-heading = { -brand-firefox } საჭიროებს განახლებას
update-firefox-description = { -product-mozilla-account } იყენებს შესაძლებლობებს, რომლებთანაც შეუთავსებელია თქვენი { -brand-firefox }. გთხოვთ, ჩამოტვირთოთ და დააყენოთ უახლესი { -brand-firefox }, რომ განაგრძოთ.
update-firefox-download-button = უახლესის ჩამოტვირთვა
update-firefox-page-title = { -brand-firefox } საჭიროებს განახლებას
