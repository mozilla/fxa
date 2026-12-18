loyalty-discount-terms-heading = Условия и ограничения
loyalty-discount-terms-support = Связаться с поддержкой
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
loyalty-discount-terms-contact-support-product-aria = Связаться с поддержкой { $productName }
not-found-page-title-terms = Страница не найдена
not-found-page-description-terms = Страницы, которую вы ищете, не существует.
not-found-page-button-terms-manage-subscriptions = Управление подписками

## Page

checkout-signin-or-create = 1. Войдите или создайте { -product-mozilla-account(case: "nominative") }
# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = или
continue-signin-with-google-button = Продолжить с { -brand-google }
continue-signin-with-apple-button = Продолжить с { -brand-apple }
next-payment-method-header = Выберите способ оплаты
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }
next-payment-method-first-approve = Сначала вам необходимо подтвердить подписку

## Error page

error-page-account-not-found-heading = Аккаунт не найден
error-page-account-not-found-message = Аккаунта, связанного с вашей сессией, не существует. Пожалуйста, используйте другой аккаунт или создайте новый, чтобы подписаться.
error-page-account-not-found-continue-button = Продолжить
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
location-header = Выберите свою страну и введите почтовый индекс, <p>чтобы продолжить оформление заказа для { $productName }</p>
location-banner-info = Не удалось автоматически определить ваше местоположение
location-required-disclaimer = Мы используем эту информацию только для расчёта налогов и обмена валюты.
location-banner-currency-change = Смена валюты не поддерживается. Чтобы продолжить, выберите страну, соответствующую вашей текущей валюте оплаты.

## Page - Upgrade page

upgrade-page-payment-information = Платёжная информация
# $nextInvoiceDate (number) - The date of the next invoice
upgrade-page-acknowledgment = Ваш план сменится сразу, и у вас сегодня будет списана пропорциональная сумма за оставшуюся часть вашего платёжного цикла. Начиная с { $nextInvoiceDate }, у вас будет сниматься полная сумма.
upgrade-page-acknowledgment-from-trial = При обновлении ваш активный бесплатный период немедленно закончится, и сегодня с вас будет списана плата за ваш новый план.

## Authentication Error page

auth-error-page-title = Нам не удалось вас пустить
checkout-error-boundary-retry-button = Попробовать снова
checkout-error-boundary-basic-error-message = Что-то пошло не так. Пожалуйста, попробуйте ещё раз или <contactSupportLink>обратитесь в службу поддержки.</contactSupportLink>
amex-logo-alt-text = Логотип { -brand-amex }
diners-logo-alt-text2 = Логотип { -brand-diners }
discover-logo-alt-text = Логотип { -brand-discover }
jcb-logo-alt-text = Логотип { -brand-jcb }
mastercard-logo-alt-text = Логотип { -brand-mastercard }
paypal-logo-alt-text = Логотип { -brand-paypal }
unionpay-logo-alt-text = Логотип { -brand-unionpay }
visa-logo-alt-text = Логотип { -brand-visa }
# Alt text for generic payment card logo
unbranded-logo-alt-text = Небрендированный логотип
link-logo-alt-text = Логотип { -brand-link }
apple-pay-logo-alt-text = Логотип { -brand-apple-pay }
google-pay-logo-alt-text = Логотип { -brand-google-pay }

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-error-manage-subscription-button = Управление моей подпиской
next-iap-blocked-contact-support = У вас есть мобильная подписка в приложении, которая конфликтует с этим продуктом — обратитесь, пожалуйста, в службу поддержки, чтобы мы могли вам помочь.
next-payment-error-retry-button = Попробовать снова
next-basic-error-message = Что-то пошло не так. Пожалуйста, попробуйте позже.
checkout-error-contact-support-button = Связаться с поддержкой
checkout-error-not-eligible = Вы не имеете права подписаться на этот продукт — обратитесь, пожалуйста, в службу поддержки, чтобы мы могли вам помочь.
checkout-error-already-subscribed = Вы уже подписаны на этот продукт.
checkout-error-contact-support = Пожалуйста, обратитесь в службу поддержки, чтобы мы могли вам помочь.
cart-error-currency-not-determined = Нам не удалось определить валюту этой покупки, пожалуйста, попробуйте ещё раз.
checkout-processing-general-error = При обработке платежа произошла непредвиденная ошибка. Повторите попытку.
cart-total-mismatch-error = Сумма счёта изменилась. Повторите попытку.
cart-free-trial-mismatch-error = Ваше право на использование бесплатной пробной подписки изменилось. Повторите попытку.

## Error pages - Payment method failure messages

intent-card-error = Ваша транзакция не может быть обработана. Пожалуйста, проверьте данные своей банковской карты и попробуйте ещё раз.
intent-expired-card-error = Похоже, срок действия вашей банковской карты истёк. Попробуйте другую карту.
intent-payment-error-try-again = Хм. При авторизации платежа произошла ошибка. Повторите попытку или свяжитесь с издателем карты.
intent-payment-error-get-in-touch = Хм. При авторизации платежа произошла ошибка. Свяжитесь с издателем вашей карты.
intent-payment-error-generic = При обработке платежа произошла непредвиденная ошибка. Повторите попытку.
intent-payment-error-insufficient-funds = Похоже, на вашей карте недостаточно средств. Попробуйте другую карту.
general-paypal-error = При обработке платежа произошла непредвиденная ошибка. Повторите попытку.
paypal-active-subscription-no-billing-agreement-error = Похоже, при выставлении счетов на ваш аккаунт { -brand-paypal } возникла проблема. Пожалуйста, снова включите автоматические платежи для вашей подписки.
new-account-prepaid-card-free-trial-not-allowed = Предоплаченные карты не могут быть использованы для начала бесплатной пробной подписки на новых аккаунтах. Пожалуйста, попробуйте другой способ оплаты.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-processing-message = Подождите, пока мы обработаем ваш платёж…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages

next-payment-confirmation-thanks-heading-account-exists = Спасибо, теперь проверьте свою электронную почту!
# $email (String) - The user's email.
payment-confirmation-thanks-subheading-account-exists-2 = Вы получите письмо на адрес { $email } с инструкциями по вашей подписке, а также с платёжными реквизитами.
next-payment-confirmation-order-heading = Информация о заказе
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Счёт № { $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Платёжная информация

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages

next-payment-confirmation-download-button = Продолжить скачивание

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages

# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Номер карты заканчивается на { $last4 }

## Not found page

not-found-title-subscriptions = Подписка не найдена
not-found-description-subscriptions = Мы не смогли найти вашу подписку. Пожалуйста, попробуйте ещё раз или обратитесь в службу поддержки.
not-found-button-back-to-subscriptions = Вернуться к подпискам

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-title = Срок этого предложения истёк
churn-cancel-flow-error-offer-expired-message = В настоящее время для этой подписки нет скидок. Вы можете продолжить отмену, если хотите.
churn-cancel-flow-error-button-continue-to-cancel = Продолжить для отмены
churn-cancel-flow-error-page-button-back-to-subscriptions = Вернуться к подпискам

## Loyalty discount - Not found page

not-found-loyalty-discount-title = Страница не найдена
not-found-loyalty-discount-description = Страницы, которую вы ищете, не существует.
not-found-loyalty-discount-button-back-to-subscriptions = Вернуться к подпискам

## Error page

interstitial-offer-error-subscription-not-found-heading = Мы не смогли найти активную подписку
interstitial-offer-error-subscription-not-found-message = Похоже, эта подписка более не активна.
interstitial-offer-error-customer-mismatch-heading = Эта подписка не связана с вашим аккаунтом
interstitial-offer-error-customer-mismatch-message = Убедитесь, что вы вошли в правильный аккаунт, или обратитесь в службу поддержки, если вам нужна помощь.
interstitial-offer-error-general-heading = Предложение недоступно
interstitial-offer-error-general-message = Похоже, что в данное время это предложение недоступно.
interstitial-offer-error-button-back-to-subscriptions = Вернуться к подпискам
interstitial-offer-error-button-cancel-subscription = Продолжить для отмены
interstitial-offer-error-button-sign-in = Войти
interstitial-offer-error-button-contact-support = Связаться с поддержкой

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = Способ оплаты не добавлен
subscription-management-page-banner-warning-link-no-payment-method = Добавить способ оплаты
subscription-management-subscriptions-heading = Подписки
subscription-management-free-trial-heading = Бесплатные пробные подписки
subscription-management-your-free-trials-aria = Ваши бесплатные пробные подписки
# Heading for mobile only quick links menu
subscription-management-jump-to-heading = Перейти к
subscription-management-nav-free-trials = Бесплатные пробные подписки
subscription-management-nav-payment-details = Детали оплаты
subscription-management-nav-active-subscriptions = Активные подписки
subscription-management-nav-explore-products = Ознакомьтесь с продуктами { -brand-mozilla }
subscription-management-payment-details-heading = Детали оплаты
subscription-management-email-label = Эл. почта
subscription-management-credit-balance-label = Кредитный баланс
subscription-management-credit-balance-message = Кредит будет автоматически применён к будущим счетам
subscription-management-payment-method-label = Способ оплаты
subscription-management-button-add-payment-method-aria = Добавить способ оплаты
subscription-management-button-add-payment-method = Добавить
subscription-management-page-warning-message-no-payment-method = Пожалуйста, добавьте способ оплаты, чтобы избежать прерывания ваших подписок.
subscription-management-button-manage-payment-method-aria = Управление способом оплаты
subscription-management-button-manage-payment-method = Управление
# $last4 (String) - Last four numbers of credit card
subscription-management-card-ending-in = Номер карты заканчивается на { $last4 }
# $expirationDate (Date) - Payment card's expiration date
subscription-management-card-expires-date = Срок действия истекает { $expirationDate }
subscription-management-active-subscriptions-heading = Активные подписки
subscription-management-you-have-no-active-subscriptions = У вас нет активных подписок
subscription-management-new-subs-will-appear-here = Новые подписки появятся здесь.
subscription-management-your-active-subscriptions-aria = Ваши активные подписки
subscription-management-button-support = Получить помощь
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-support-aria = Получить помощь для { $productName }
subscription-management-your-apple-iap-subscriptions-aria = Ваши подписки в приложении { -brand-apple }
subscription-management-apple-in-app-purchase-2 = Покупка в приложении { -brand-apple }
subscription-management-your-google-iap-subscriptions-aria = Ваши подписки в приложении { -brand-google }
subscription-management-google-in-app-purchase-2 = Покупка в приложении { -brand-google }
# $date (String) - Date of next bill
subscription-management-iap-sub-expires-on-expiry-date = Истекает { $date }
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-manage-subscription-aria = Управление подпиской на { $productName }
subscription-management-button-manage-subscription-1 = Управление подпиской
# Heading for a section that lists other Mozilla products the customer can explore
subscription-management-explore-products-heading = Ознакомьтесь с продуктами { -brand-mozilla }
# Accessible label for the list of Mozilla products the customer can explore
subscription-management-explore-products-aria = Продукты { -brand-mozilla } для ознакомления
subscription-management-explore-vpn-name = { -product-mozilla-vpn }
subscription-management-explore-vpn-description = Пользуйтесь интернетом, смотрите потоковое видео и работайте через серверы более чем в 30 странах, обеспечивая безопасное интернет-соединение и открывая новые возможности.
subscription-management-explore-vpn-button = Познакомьтесь с { -product-mozilla-vpn }
subscription-management-explore-relay-name = { -product-firefox-relay }
subscription-management-explore-relay-description = Защитите свой настоящий адрес электронной почты, чтобы лучше контролировать входящие сообщения.
subscription-management-explore-relay-button = Познакомьтесь с { -product-firefox-relay }
subscription-management-explore-mdn-plus-name = { -product-mdn-plus }
subscription-management-explore-mdn-plus-description = Ресурсы для разработчиков, созданные разработчиками. Поддержите { -product-mdn } и настройте его под себя с помощью коллекций, уведомлений и песочниц.
# Button that links to the MDN Plus page, where people can support MDN
subscription-management-explore-mdn-plus-button = Поддержать { -product-mdn }
error-payment-method-banner-title-expired-card = Просроченная карта
error-payment-method-banner-message-add-new-card = Добавьте новую карту или способ оплаты, чтобы не прерывать ваши подписки.
error-payment-method-banner-label-update-payment-method = Обновить способ оплаты
error-payment-method-expired-card = Срок действия вашей карты истёк. Пожалуйста, добавьте новую карту или способ оплаты, чтобы избежать прерывания ваших подписок.
error-payment-method-banner-title-invalid-payment-information = Неверная платёжная информация
error-payment-method-banner-message-account-issue = С вашим аккаунтом возникла проблема.
subscription-management-button-manage-payment-method-1 = Управление способом оплаты
subscription-management-error-apple-pay = С вашим аккаунтом { -brand-apple-pay } возникла проблема. Пожалуйста, решите эту проблему, чтобы сохранить ваши активные подписки.
subscription-management-error-google-pay = С вашим аккаунтом { -brand-google-pay } возникла проблема. Пожалуйста, решите эту проблему, чтобы сохранить ваши активные подписки.
subscription-management-error-link = С вашим аккаунтом { -brand-link } возникла проблема. Пожалуйста, решите эту проблему, чтобы сохранить ваши активные подписки.
subscription-management-error-paypal-billing-agreement = С вашим аккаунтом { -brand-paypal } возникла проблема. Пожалуйста, решите эту проблему, чтобы сохранить ваши активные подписки.
subscription-management-error-payment-method = С вашим способом оплаты возникла проблема. Пожалуйста, решите эту проблему, чтобы сохранить ваши активные подписки.
manage-payment-methods-heading = Управление способами оплаты
paypal-payment-management-page-invalid-header = Неверная платёжная информация
paypal-payment-management-page-invalid-description = Похоже, в вашем аккаунте { -brand-paypal } произошла ошибка. Нам нужно, чтобы вы предприняли необходимые шаги для решения этой проблемы с оплатой.
# Page - Not Found
page-not-found-title = Страница не найдена
page-not-found-description = Запрошенная страница не найдена. Мы уже получили уведомление и исправим все возможные ошибки в ссылках.
page-not-found-back-button = Вернуться назад
alert-dialog-title = Окно предупреждения

## Already Canceling

already-canceling-title = Ваша подписка скоро закончится
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
already-canceling-message = Вы по-прежнему будете иметь доступ к { $productName } до { $date }.
already-canceling-turn-back-on = Вы можете снова включить свою подписку в любое время до её окончания.
already-canceling-button-back-to-subscriptions = Вернуться к подпискам

## Navigation breadcrumbs

# Link title - Account settings
subscription-management-breadcrumb-account-home = Домашняя страница аккаунта
# Link title - Subscriptions management
subscription-management-breadcrumb-subscriptions = Подписки
# Link title - Payment method management
subscription-management-breadcrumb-payment-2 = Управление способами платежей
# $page refers to page titles used in the breadcrumb menu (e.g. Account Home, Subscriptions, Payment Methods)
subscription-management-breadcrumb-back-aria = Вернуться на { $page }

## CancelSubscription

subscription-cancellation-dialog-title = Нам жаль, что вы уходите
# $name (String) - The name of the subscribed product.
# $date (Date) - Last day of product access
subscription-cancellation-dialog-msg = Ваша подписка на { $name } была отменена. У вас по-прежнему будет доступ к { $name } до { $date }.
subscription-cancellation-dialog-aside = Есть вопросы? Посетите <LinkExternal>Поддержку { -brand-mozilla }</LinkExternal>.
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-heading = Отменить подписку на { $productName }

## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

subscription-content-no-longer-use-message = Вы не сможете больше использовать { $productName } после { $currentPeriodEnd }, последнего дня вашего платёжного цикла.
subscription-content-cancel-access-message = Отменить мой доступ и сохранённую информацию в { $productName } { $currentPeriodEnd }

## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

cancel-subscription-button-cancel-subscription = Отменить подписку
    .aria-label = Отменить вашу подписку на { $productName }
cancel-subscription-button-keep-subscription = Сохранить подписку

## Component - Payment Consent Checkbox

next-payment-confirm-with-legal-links-static-3 = Я разрешаю { -brand-mozilla } взимать с моего способа оплаты указанную сумму в соответствии с <termsOfServiceLink>Условиями обслуживания</termsOfServiceLink> и <privacyNoticeLink>Уведомлением о конфиденциальности</privacyNoticeLink>, пока я не отменю подписку.

## $endDate (Date) - The end date of the free trial

checkbox-payment-required-no-charge = Для начала бесплатного пробного периода требуется способ оплаты. С вас не будут удерживать средства до { $endDate }.
checkbox-confirm-free-trial-with-legal-links = Я разрешаю { -brand-mozilla } взимать с моего способа оплаты сумму, указанную после окончания бесплатного пробного периода { $endDate }, в соответствии с <termsOfServiceLink>Условиями использования</termsOfServiceLink> и <privacyNoticeLink>Уведомлением о конфиденциальности</privacyNoticeLink>, пока я не отменю подписку.
next-payment-confirm-checkbox-error = Вы должны принять это, прежде чем перейти к следующему шагу

## Checkout Form

next-new-user-submit = Подписаться
next-pay-with-heading-paypal = Оплатить через { -brand-paypal }
free-trial-ineligible-notice = Ваш аккаунт не может быть использован для получения бесплатной пробной версии. Вы можете продолжить с платной подпиской.

## Churn flow - cancel

churn-cancel-flow-success-title = Вы всё ещё подписаны
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'you’ll save 10% on your next bill', discountPercent = 10)
churn-cancel-flow-success-message = Ваша подписка будет продлена, и вы сэкономите { $discountPercent }% на вашем следующем счёте.
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-thanks-valued-subscriber = Спасибо за использование { $productName }!
churn-cancel-flow-button-back-to-subscriptions = Вернуться к подпискам
churn-cancel-flow-action-error = Произошла непредвиденная ошибка. Повторите попытку.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-cancel-flow-button-stay-subscribed-and-save-discount = Сохраняйте подписку и сэкономьте { $discountPercent }%
churn-cancel-flow-button-stay-subscribed-and-save = Оставить подписку и сэкономить
churn-cancel-flow-button-cancel-subscription = Отменить подписку
churn-cancel-flow-link-terms-and-restrictions = Действуют ограниченные условия и ограничения
churn-cancel-flow-discount-already-applied-title = Код на скидку уже применён
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-discount-already-applied-message = Эта скидка была применена к подписке на { $productName } для вашего аккаунта. Если вам по-прежнему нужна помощь, свяжитесь с нашей службой поддержки.
churn-cancel-flow-button-manage-subscriptions = Управление подписками
churn-cancel-flow-button-contact-support = Связаться с поддержкой

## $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN

churn-cancel-flow-subscription-active-title = Ваша подписка на { $productName } активна
churn-cancel-flow-button-go-to-product-page = Перейти к { $productName }
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-cancel-flow-after = После этого ваша подписка будет автоматически продлеваться по стандартной цене, если вы не отмените её.
churn-cancel-flow-cancel-success-title = Нам жаль, что вы уходите
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
churn-cancel-flow-cancel-success-dialog-msg = Ваша подписка на { $productName } была отменена. У вас по-прежнему будет доступ к { $productName } до { $date }.
churn-cancel-flow-cancel-turn-back-on = Вы можете снова включить свою подписку в любое время до её окончания.
churn-cancel-flow-cancel-success-dialog-aside = Есть вопросы? Посетите <LinkExternal>Поддержку { -brand-mozilla }</LinkExternal>.

## Churn flow - stay subscribed

churn-stay-subscribed-action-error = Произошла непредвиденная ошибка. Повторите попытку.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-stay-subscribed-button-stay-subscribed-and-save-discount = Сохраняйте подписку и сэкономьте { $discountPercent }%
churn-stay-subscribed-button-stay-subscribed-and-save = Оставить подписку и сэкономить
churn-stay-subscribed-button-no-thanks = Нет, спасибо
    .aria-label = Вернуться на страницу подписок
churn-stay-subscribed-link-terms-and-restrictions = Действуют ограниченные условия и ограничения
churn-stay-subscribed-title-offer-expired = Срок этого предложения истёк

## $productName (String) - The name of the product associated with the subscription.

churn-stay-subscribed-subtitle-offer-expired = Хотите продолжать использовать { $productName }?
churn-stay-subscribed-message-access-will-continue = Ваш доступ к { $productName } будет продолжаться, а ваш платёжный цикл и сумма оплаты останутся прежними.
churn-stay-subscribed-title-subscription-renewed = Подписка обновлена
churn-stay-subscribed-title-subscription-active = Ваша подписка на { $productName } активна
churn-stay-subscribed-thanks-valued-subscriber = Спасибо за то, что являетесь ценным подписчиком!
churn-stay-subscribed-button-go-to-product-page = Перейти к { $productName }
churn-stay-subscribed-button-go-to-subscriptions = Перейти в подписки
churn-stay-subscribed-button-stay-subscribed = Оставить подписку
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-stay-subscribed-after = После этого ваша подписка будет автоматически продлеваться по стандартной цене, если вы не отмените её.

## Component - CouponForm

next-coupon-enter-code =
    .placeholder = Введите код
# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Промокод
# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Промокод применён
next-coupon-remove = Удалить
next-coupon-submit = Применить

## $amount (Number) - The charge amount excluding tax. It will be formatted as currency.
## $date (Date) - The date the free trial ends or expires (e.g., September 8, 2026)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $tax (Number) - The tax amount. It will be formatted as currency.

free-trial-content-trial-expires = Ваш бесплатный период истекает { $date }.
free-trial-content-trial-cancelled = Ваш бесплатный период был отменен.
free-trial-content-charge-info-with-tax-day = С вас будет списываться { $amount } + { $tax } налог в день после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-with-tax-week = С вас будет сниматься { $amount } + { $tax } налог в неделю после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-with-tax-month = С вас будет сниматься { $amount } + { $tax } налог в месяц после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-with-tax-halfyear = С вас будет сниматься { $amount } + { $tax } налог каждые шесть месяцев после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-with-tax-year = С вас будет сниматься { $amount } + { $tax } налог в год после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-with-tax-default = С вас будет списано { $amount } + { $tax } налог после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-no-tax-day = С вас будет сниматься { $amount } в день после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-no-tax-week = С вас будет сниматься { $amount } в неделю после того, как закончится бесплатная пробная подписка { $date }.
free-trial-content-charge-info-no-tax-month = С вас будет сниматься { $amount } в месяц после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-no-tax-halfyear = С вас будет сниматься { $amount } каждые шесть месяцев после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-no-tax-year = С вас будет сниматься { $amount } в год после окончания бесплатной пробной подписки { $date }.
free-trial-content-charge-info-no-tax-default = С вас будет списано { $amount } после окончания бесплатного пробного периода { $date }.
free-trial-content-trial-ends = Ваш бесплатный период заканчивается { $date }. Обновите способ оплаты, чтобы сохранить доступ после окончания бесплатной пробной подписки.
free-trial-content-trial-active = Ваш бесплатный период активен.
free-trial-content-action-error = Произошла непредвиденная ошибка. Повторите попытку.
free-trial-content-button-resume-trial = Возобновить пробную подписку
free-trial-content-button-resume-trial-aria = Возобновить пробную подписку на { $productName }
free-trial-content-button-cancel-trial = Отменить пробный период
free-trial-content-button-cancel-trial-aria = Отменить пробный период для { $productName }
free-trial-content-button-cancel-subscription = Отменить подписку
free-trial-content-button-cancel-subscription-aria = Отменить подписку на { $productName }

## $billedOnDate (Date) - The date of the last bill (e.g., July 20, 2025)
## $invoiceTotal (Number) - The invoice total amount excluding tax. It will be formatted as currency.
## $taxDue (Number) - The tax amount. It will be formatted as currency.

free-trial-content-last-bill = Последний платёж • { $billedOnDate }
free-trial-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } налог
free-trial-content-last-bill-no-tax = { $invoiceTotal }

##

free-trial-content-link-view-invoice = Просмотреть счёт
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
free-trial-content-link-view-invoice-aria = Просмотреть счёт-фактуру за { $productName }
# $date (Date) - The date the free trial ended (e.g., January 16, 2026)
free-trial-content-trial-ended = Ваш бесплатный период закончился <bold>{ $date }</bold>.
free-trial-content-could-not-process-payment = Мы не смогли обработать ваш платёж. Обновите способ оплаты, чтобы восстановить доступ. Обработка может занять до 24 часов и зависит от банка и способа оплаты.
free-trial-content-button-update-payment = Обновить способ оплаты
payments-header-help =
    .alt = Справка
    .aria-label = Справка
    .title = Справка
payments-header-bento =
    .alt = Лого { -brand-mozilla }
    .aria-label = Продукты { -brand-mozilla }
    .title = Продукты { -brand-mozilla }
payments-header-bento-close =
    .alt = Закрыть
payments-header-bento-tagline = Больше продуктов от { -brand-mozilla }, которые защищают вашу конфиденциальность
payments-header-bento-firefox-desktop = Браузер { -brand-firefox } для ПК
payments-header-bento-firefox-mobile = Браузер { -brand-firefox } для мобильных
payments-header-bento-monitor = { -product-mozilla-monitor }
payments-header-bento-firefox-relay = { -product-firefox-relay }
payments-header-bento-vpn = { -product-mozilla-vpn }
payments-header-bento-made-by-mozilla = Создано { -brand-mozilla }
payments-header-avatar =
    .title = Меню { -product-mozilla-account(case: "genitive") }
payments-header-avatar-icon =
    .alt = Фото профиля аккаунта
payments-header-avatar-expanded-signed-in-as = Вы вошли как
payments-header-avatar-expanded-sign-out = Выйти

## Interstitial Offer

interstitial-offer-success-cancel-title = Нам жаль, что вы уходите
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
interstitial-offer-cancel-success-dialog-msg = Ваша подписка на { $productName } была отменена. У вас по-прежнему будет доступ к { $productName } до { $date }.
interstitial-offer-turn-back-on = Вы можете снова включить свою подписку в любое время до её окончания.
interstitial-offer-cancel-success-dialog-aside = Есть вопросы? Посетите <LinkExternal>Поддержку { -brand-mozilla }</LinkExternal>.
interstitial-offer-button-back-to-subscriptions = Вернуться к подпискам
interstitial-offer-action-error = Произошла непредвиденная ошибка. Повторите попытку.
interstitial-offer-cancel-subscription-button = Отменить подписку

## Daily/Weekly/Monthly refers to the user's current subscription interval

interstitial-offer-button-keep-current-interval-daily = Сохранить ежедневную подписку
interstitial-offer-button-keep-current-interval-weekly = Сохранить еженедельную подписку
interstitial-offer-button-keep-current-interval-halfyearly = Сохранить полугодовую подписку
interstitial-offer-button-keep-current-interval-monthly = Сохранить ежемесячную подписку
interstitial-offer-button-keep-subscription = Сохранить подписку

##

payments-client-loading-spinner =
    .alt = Загрузка…
    .aria-label = Загрузка…

## Payment method management page - Stripe

# Save button for changing which payment method will be used
payment-method-management-save-default = Установить как способ оплаты по умолчанию
# Save button for saving a new payment method
payment-method-management-save-method = Сохранить способ оплаты
manage-stripe-payments-title = Управление способами оплаты

## Component - PurchaseDetails

next-plan-details-header = Информация о продукте
next-plan-details-list-price = Прейскурант
# $productName (String) - The name of the product, e.g. Mozilla VPN
plan-details-product-prorated-price = Пропорциональная цена для { $productName }
next-plan-details-tax = Налоги и сборы
next-plan-details-total-label = Всего
# "Unused time" refers to the remaining value of the current subscription that hasn't been used yet
purchase-details-unused-time-label = Кредит за неиспользованное время
purchase-details-subtotal-label = Промежуточный итог
# "Credit applied" refers to account credit used to reduce the amount due on the invoice
purchase-details-credit-applied-label = Кредит применён
# "Total due" is the total that the customer owes after all credits, discounts, and taxes have been applied
purchase-details-total-due-label = Общая сумма
next-plan-details-hide-button = Скрыть подробности
next-plan-details-show-button = Показать подробности

## $trialDayLength (Number) - The number of days in the free trial

free-trial-start-title =
    { $trialDayLength ->
        [one] Начните { $trialDayLength }-дневный бесплатный период
        [few] Начните { $trialDayLength }-дневный бесплатный период
       *[many] Начните { $trialDayLength }-дневный бесплатный период
    }
free-trial-success-title =
    { $trialDayLength ->
        [one] Начался ваш { $trialDayLength }-дневный бесплатный период
        [few] Начался ваш { $trialDayLength }-дневный бесплатный период
       *[many] Начался ваш { $trialDayLength }-дневный бесплатный период
    }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date the free trial ends

free-trial-start-message-daily = Сегодня оплата не требуется. С вас будет сниматься { $firstPrice } в день после окончания бесплатного пробного периода { $endDate }.
free-trial-start-message-weekly = Сегодня оплата не требуется. После окончания бесплатного пробного периода { $endDate } с вас будет сниматься { $firstPrice } в неделю.
free-trial-start-message-monthly = Сегодня оплата не требуется. С вас будет сниматься { $firstPrice } в месяц после окончания бесплатного пробного периода { $endDate }.
free-trial-start-message-halfyearly = Сегодня оплата не требуется. С вас будет списываться { $firstPrice }/6 месяцев после окончания бесплатного пробного периода { $endDate }.
free-trial-start-message-yearly = Сегодня оплата не требуется. С вас будет сниматься { $firstPrice } в год после окончания бесплатного пробного периода { $endDate }.

##

# $endDate (String) - The date of the first charge after the free trial ends
free-trial-first-charge-title = Первый платёж: { $endDate }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date of the first charge after the free trial ends

free-trial-first-charge-message-daily = { $endDate } вам будет выставлен счёт на { $firstPrice }, а затем ежедневно, пока вы не отмените подписку.
free-trial-first-charge-message-weekly = { $endDate } с вас будет взиматься оплата { $firstPrice }, а затем каждую неделю, пока вы не отмените подписку.
free-trial-first-charge-message-monthly = { $endDate } будет выставлен счёт на { $firstPrice } , а затем ежемесячно, пока вы не отмените подписку.
free-trial-first-charge-message-halfyearly = { $endDate } вам будет выставлен счёт на { $firstPrice }, а затем каждые 6 месяцев, пока вы не отмените подписку.
free-trial-first-charge-message-yearly = { $endDate } вам будет выставлен счёт на { $firstPrice }, а затем ежегодно, пока вы не отмените подписку.

##

next-coupon-success = Ваш план будет автоматически продлен по прейскуранту.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Ваш тарифный план будет автоматически продлён после { $couponDurationDate } по розничной цене.

## Select Tax Location

select-tax-location-title = Расположение
select-tax-location-edit-button = Изменить
select-tax-location-save-button = Сохранить
select-tax-location-continue-to-checkout-button = Перейти к оформлению заказа
select-tax-location-country-code-label = Страна
select-tax-location-country-code-placeholder = Выберите вашу страну
select-tax-location-error-missing-country-code = Пожалуйста, выберите вашу страну
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN
select-tax-location-product-not-available = { $productName } недоступен в этом местоположении.
select-tax-location-postal-code-label = Почтовый индекс
select-tax-location-postal-code =
    .placeholder = Введите ваш почтовый индекс
select-tax-location-error-missing-postal-code = Пожалуйста, введите ваш почтовый индекс
select-tax-location-error-invalid-postal-code = Пожалуйста, введите корректный почтовый индекс
select-tax-location-successfully-updated = Ваше местоположение было обновлено.
select-tax-location-error-location-not-updated = Ваше местоположение не может быть обновлено. Повторите попытку.
#  $currencyDisplayName (String) - The display name of a currency code, e.g. US Dollar
select-tax-location-invalid-currency-change = Счёт для вашего аккаунта выставлен в { $currencyDisplayName }. Выберите страну, в которой используется { $currencyDisplayName }.
select-tax-location-invalid-currency-change-default = Выберите страну, которая соответствует валюте ваших активных подписок.
select-tax-location-new-tax-rate-info = Обновление местоположения приведёт к применению новой налоговой ставки ко всем активным подпискам в вашей учётной записи, начиная со следующего платёжного цикла.
signin-form-continue-button = Продолжить
signin-form-email-input = Введите ваш адрес эл. почты
signin-form-email-input-missing = Пожалуйста, введите ваш адрес эл. почты
signin-form-email-input-invalid = Пожалуйста, введите корректный адрес эл. почты
next-new-user-subscribe-product-updates-mdnplus = Я хочу получать новости о продуктах и обновления от { -product-mdn-plus } и { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = Я хочу получать новости о продуктах и обновления от { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = Я хочу получать новости о безопасности и конфиденциальности от { -brand-mozilla }
next-new-user-subscribe-product-assurance = Мы используем вашу электронную почту только для создания вашего аккаунта. Мы никогда не продадим его посторонним лицам.

## $productName (String) - The name of the subscribed product.

resubscribe-dialog-title = Хотите продолжать использовать { $productName }?
stay-subscribed-access-will-continue = Ваш доступ к { $productName } будет продолжаться, а ваш платёжный цикл и сумма оплаты останутся прежними.
subscription-content-button-resubscribe = Переоформить подписку
    .aria-label = Переоформить подписку на { $productName }
resubscribe-success-dialog-title = Спасибо! Всё готово.

## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.
## $last4 (String) - The last four digits of the default payment method card.
## $currentPeriodEnd (Date) - The date of the next charge.

stay-subscribed-next-charge-with-tax = Ваш следующий платёж составит { $nextInvoiceTotal } + { $taxDue } налог { $currentPeriodEnd }.
stay-subscribed-next-charge-no-tax = Ваш следующий платёж составит { $nextInvoiceTotal } { $currentPeriodEnd }.

## $billOnDate (Date) - The billing date of the current invoice (e.g., September 8, 2025)
## $creditApplied (Number) - The amount from account credit balance used to reduce the amount due on the invoice
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $invoiceTotal (Number) - The amount billed (excluding tax if tax does not exist). It will be formatted as currency.
## $nextBillDate (Date) - The date for the next time a charge will occur (e.g., September 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $promotionName (String) - The name of the promotion.
## $taxDue (Number) - The tax added on, not included in amount. It will be formatted as currency.

subscription-content-coupon-will-be-applied = Будет применена скидка { $promotionName }
# • is acting as a separator between "Last bill" and the billing date.
subscription-content-last-bill = Последний платёж • { $billedOnDate }
subscription-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } налог
subscription-content-last-bill-no-tax = { $invoiceTotal }
subscription-content-view-invoice = Просмотреть счёт
subscription-management-link-view-invoice-aria = Просмотреть счёт-фактуру за { $productName }
subscription-content-expires-on-expiry-date = Истекает { $date }
# • is acting as a separator between "Next bill" and the next billing date.
subscription-content-next-bill = Следующая оплата • { $billedOnDate }
subscription-content-next-bill-with-tax-1 = { $nextInvoiceTotal } + { $taxDue } налог
subscription-content-next-bill-no-tax-1 = { $nextInvoiceTotal }
subscription-content-button-stay-subscribed = Оставить подписку
    .aria-label = Оставить подписку на { $productName }
subscription-content-button-cancel-subscription = Отменить подписку
    .aria-label = Отменить вашу подписку на { $productName }
# Link to the terms and restrictions for a coupon offer.
subscription-content-link-churn-intervention-terms-apply = Применяются условия
subscription-content-link-churn-intervention-terms-aria = Посмотреть условия и ограничения купона

##

dialog-close = Закрыть окно
button-back-to-subscriptions = Вернуться к подпискам
subscription-content-cancel-action-error = Произошла непредвиденная ошибка. Повторите попытку.
paypal-unavailable-error = { -brand-paypal } в данное время недоступен. Пожалуйста, используйте другой способ оплаты или повторите попытку позже.

## Churn flow - Error page

churn-error-page-title-discount-already-applied = Код на скидку уже применён
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-message-discount-already-applied = Эта скидка была применёна к подписке на { $productName } для вашего аккаунта. Если вам по-прежнему нужна помощь, свяжитесь с нашей службой поддержки.
churn-error-page-button-manage-subscriptions = Управление подписками
churn-error-page-button-contact-support = Связаться с поддержкой
churn-error-page-button-try-again = Попробовать снова
churn-error-page-title-customer-mismatch = Куон не может быть использован
churn-error-page-message-customer-mismatch = Этот купон был выдан для другой подписки и может быть использован только первоначальным получателем.
churn-error-page-button-sign-in = Войти
churn-error-page-title-general-error = При продлении вашей подписки возникла проблема
churn-error-page-message-general-error = Обратитесь в поддержку или попробуйте снова.
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-button-go-to-product-page = Перейти к { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-not-active = Эта скидка доступна только для текущих подписчиков { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-still-active = Ваша подписка на { $productName } всё ещё активна

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } в день
plan-price-interval-weekly = { $amount } в неделю
plan-price-interval-monthly = { $amount } ежемесячно
plan-price-interval-halfyearly = { $amount } каждые 6 месяцев
plan-price-interval-yearly = { $amount } в год

## Component - SubscriptionTitle

next-subscription-create-title = Настройка вашей подписки
next-subscription-success-title = Подтверждение подписки
next-subscription-processing-title = Подтверждение подписки…
next-subscription-error-title = Ошибка подтверждения подписки…
subscription-title-sub-exists = Вы уже подписались
subscription-title-plan-change-heading = Проверьте своё изменение
subscription-title-not-supported = Это изменение плана подписки не поддерживается
next-sub-guarantee = 30-дневная гарантия возврата денег

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(case: "nominative_uppercase") }
next-terms = Условия использования
next-privacy = Уведомление о конфиденциальности
terms-and-privacy-stripe-label = { -brand-mozilla } использует { -brand-name-stripe } для безопасной обработки платежей.
terms-and-privacy-stripe-link = Политика конфиденциальности { -brand-name-stripe }
terms-and-privacy-paypal-label = { -brand-mozilla } использует { -brand-paypal } для безопасной обработки платежей.
terms-and-privacy-paypal-link = Политика конфиденциальности { -brand-paypal }
terms-and-privacy-stripe-and-paypal-label = { -brand-mozilla } использует { -brand-name-stripe } и { -brand-paypal } для безопасной обработки платежей.

## Component - UpdatedPurchaseDetails

upgrade-purchase-details-current-plan-label = Текущий план
upgrade-purchase-details-new-plan-label = Новый план
upgrade-purchase-details-promo-code = Промокод
upgrade-purchase-details-tax-label = Налоги и сборы
# "Credit issued to account" refers to credit that will be added to the account balance that will be used toward future invoices
upgrade-purchase-details-credit-to-account = Кредит на аккаунт выдан
upgrade-purchase-details-credit-will-be-applied = Кредит будет применён к вашему аккаунту и использован для оплаты будущих счетов.

## $productName (String) - Name of the upgraded product (e.g. Mozilla VPN)
## Daily/Weekly/Monthly/Yearly refers to the subscription interval/amount of time between billing occurrences

upgrade-purchase-details-new-plan-daily = { $productName } (ежедневно)
upgrade-purchase-details-new-plan-weekly = { $productName } (еженедельно)
upgrade-purchase-details-new-plan-monthly = { $productName } (ежемесячно)
upgrade-purchase-details-new-plan-halfyearly = { $productName } (каждые полгода)
upgrade-purchase-details-new-plan-yearly = { $productName } (ежегодно)

## Page Metadata Information
## $productTitle (String) - The name of the product to create subscription, e.g. Mozilla VPN

# Checkout start
metadata-title-checkout-start = Оплатить | { $productTitle }
metadata-description-checkout-start = Введите ваши платёжные реквизиты, чтобы завершить покупку.
# Checkout processing
metadata-title-checkout-processing = Обработка | { $productTitle }
metadata-description-checkout-processing = Пожалуйста, подождите, пока мы закончим обработку вашего платежа.
# Checkout error
metadata-title-checkout-error = Ошибка | { $productTitle }
metadata-description-checkout-error = При обработке вашей подписки произошла ошибка. Если эта проблема не будет устранена, обратитесь в службу поддержки.
# Checkout success
metadata-title-checkout-success = Успешно | { $productTitle }
metadata-description-checkout-success = Поздравляем! Вы успешно завершили свою покупку.
# Checkout needs_input
metadata-title-checkout-needs-input = Требуется действие | { $productTitle }
metadata-description-checkout-needs-input = Пожалуйста, выполните требуемые действия для продолжения платежа.
# Upgrade start
metadata-title-upgrade-start = Обновить | { $productTitle }
metadata-description-upgrade-start = Введите ваши платёжные реквизиты, чтобы завершить обновление.
# Upgrade processing
metadata-title-upgrade-processing = Обработка | { $productTitle }
metadata-description-upgrade-processing = Пожалуйста, подождите, пока мы закончим обработку вашего платежа.
# Upgrade error
metadata-title-upgrade-error = Ошибка | { $productTitle }
metadata-description-upgrade-error = При обработке вашего обновления произошла ошибка. Если эта проблема не будет устранена, обратитесь в службу поддержки.
# Upgrade success
metadata-title-upgrade-success = Успешно | { $productTitle }
metadata-description-upgrade-success = Поздравляем! Вы успешно завершили обновление.
# Upgrade needs_input
metadata-title-upgrade-needs-input = Требуется действие | { $productTitle }
metadata-description-upgrade-needs-input = Пожалуйста, выполните требуемые действия для продолжения платежа.
# Default
metadata-title-default = Страница не найдена | { $productTitle }
metadata-description-default = Запрошенная вами страница не найдена.

## Coupon Error Messages

next-coupon-error-cannot-redeem = Введённый вами код не может быть использован — у вашего аккаунта ранее была подписка на одну из наших служб.
next-coupon-error-expired = Срок действия введённого вами кода истёк.
next-coupon-error-generic = При обработке кода произошла ошибка. Пожалуйста, попробуйте ещё раз.
next-coupon-error-invalid = Введённый вами код некорректен.
# "Limit" refers to the maximum number of times a coupon can be redeemed.
next-coupon-error-limit-reached = Введённый вами код достиг своего лимита.

## Stay Subscribed Error Messages

stay-subscribed-error-expired = Срок предложения истёк.
stay-subscribed-error-discount-used = Код на скидку уже применён.
# $productTitle (String) - The name of the product
stay-subscribed-error-not-current-subscriber = Эта скидка доступна только для текущих подписчиков на { $productTitle }.
stay-subscribed-error-still-active = Ваша подписка на { $productTitle } всё ещё активна.
stay-subscribed-error-general = При продлении вашей подписки возникла проблема.

## Manage Payment Method Error Messages

manage-payment-method-intent-error-card-declined = Ваша транзакция не может быть обработана. Пожалуйста, проверьте данные своей банковской карты и попробуйте ещё раз.
manage-payment-method-intent-error-expired-card-error = Похоже, срок действия вашей банковской карты истёк. Попробуйте другую карту.
manage-payment-method-intent-error-try-again = Хм. При авторизации платежа произошла ошибка. Повторите попытку или свяжитесь с издателем карты.
manage-payment-method-intent-error-get-in-touch = Хм. При авторизации платежа произошла ошибка. Свяжитесь с издателем вашей карты.
manage-payment-method-intent-error-insufficient-funds = Похоже, на вашей карте недостаточно средств. Попробуйте другую карту.
manage-payment-method-intent-error-generic = При обработке платежа произошла непредвиденная ошибка. Повторите попытку.
manage-payment-method-tax-address-required = Мы не смогли определить ваше платёжное местоположение. Пожалуйста, проверьте информацию о вашем способе оплаты и попробуйте снова.

## $currentPeriodEnd (Date) - The date of the next charge.
## $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g. "You will save 10% on your next charge of $12.00 on December 25, 2025.", discountPercent = 10)
## $last4 (String) - The last four digits of the default payment method card.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $paymentMethod (String) - The name of the default payment method - "Google Pay", "Apple Pay", "PayPal", "Link".
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.

next-charge-with-discount-and-tax-card = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } + { $taxDue } с карты, оканчивающейся на { $last4 }. { $currentPeriodEnd }.
next-charge-with-discount-and-tax-payment-method = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } + { $taxDue } на способе оплаты [{ $paymentMethod }] { $currentPeriodEnd }.
next-charge-next-charge-with-discount-and-tax = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } + { $taxDue } налог { $currentPeriodEnd }.
next-charge-with-discount-no-tax-card = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } с карты, оканчивающейся на { $last4 }, { $currentPeriodEnd }.
next-charge-with-discount-no-tax-payment-method = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } на способе оплаты [{ $paymentMethod }] { $currentPeriodEnd }.
next-charge-with-discount-no-tax = Вы сэкономите { $discountPercent }% при следующем платеже в размере { $nextInvoiceTotal } { $currentPeriodEnd }.
next-charge-with-tax-card = Ваш следующий платёж составит { $nextInvoiceTotal } + { $taxDue } налог для карты, оканчивающейся на { $last4 }, { $currentPeriodEnd }.
next-charge-with-tax-payment-method = Ваш следующий платёж составит { $nextInvoiceTotal } + { $taxDue } налог для вашего способа оплаты [{ $paymentMethod }] { $currentPeriodEnd }.
next-charge-with-tax = Ваш следующий платёж составит { $nextInvoiceTotal } + { $taxDue } налог { $currentPeriodEnd }.
next-charge-no-tax-card = Ваш следующий платёж состоится { $currentPeriodEnd } и составит { $nextInvoiceTotal } с карты, оканчивающейся на { $last4 }.
next-charge-no-tax-payment-method = Ваш следующий платёж составит { $nextInvoiceTotal } для вашего способа оплаты [{ $paymentMethod }] { $currentPeriodEnd }.
next-charge-no-tax = Ваш следующий платёж составит { $nextInvoiceTotal } { $currentPeriodEnd }.
