loyalty-discount-terms-heading = Términos y restricciones
loyalty-discount-terms-support = Contactar soporte
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
loyalty-discount-terms-contact-support-product-aria = Contactá a soporte para { $productName }
not-found-page-title-terms = Página no encontrada
not-found-page-description-terms = La página que estás buscando no existe.
not-found-page-button-terms-manage-subscriptions = Administrar suscripciones

## Page

checkout-signin-or-create = 1. Iniciá sesión o creá una { -product-mozilla-account }
# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = o
continue-signin-with-google-button = Continuar con { -brand-google }
continue-signin-with-apple-button = Continuar con { -brand-apple }
next-payment-method-header = Elegí tu método de pago
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }
next-payment-method-first-approve = Primero tendrás que aprobar tu suscripción

## Error page

error-page-account-not-found-heading = Cuenta no encontrada
error-page-account-not-found-message = La cuenta asociada a tu sesión no existe. Usá una cuenta diferente o creá una nueva para suscribirte.
error-page-account-not-found-continue-button = Continuar
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
location-header = Seleccioná tu país e ingresá tu código postal <p>para continuar con el pago de { $productName }</p>
location-banner-info = No pudimos detectar tu ubicación automáticamente
location-required-disclaimer = Solo usamos esta información para calcular impuestos y moneda.
location-banner-currency-change = Cambio de moneda no soportado. Para continuar, seleccioná un país que coincida con tu moneda de facturación actual.

## Page - Upgrade page

upgrade-page-payment-information = Información de pago
# $nextInvoiceDate (number) - The date of the next invoice
upgrade-page-acknowledgment = Tu plan cambiará de inmediato y se te cobrará un monto prorrateado por el resto de este ciclo de facturación. A partir de { $nextInvoiceDate } se te cobrará el importe total.
upgrade-page-acknowledgment-from-trial = Al actualizar, tu prueba gratuita activa finalizará de inmediato y se te cobrará el nuevo plan hoy.

## Authentication Error page

auth-error-page-title = No pudimos iniciar la sesión
checkout-error-boundary-retry-button = Intentar nuevamente
checkout-error-boundary-basic-error-message = Algo salió mal. Volvé a intentarlo o <contactSupportLink>comunicate con soporte técnico .</contactSupportLink>
amex-logo-alt-text = logo de { -brand-amex }
diners-logo-alt-text2 = logo de { -brand-diners }
discover-logo-alt-text = logo de { -brand-discover }
jcb-logo-alt-text = logo de { -brand-jcb }
mastercard-logo-alt-text = logo de { -brand-mastercard }
paypal-logo-alt-text = logo de { -brand-paypal }
unionpay-logo-alt-text = logo de { -brand-unionpay }
visa-logo-alt-text = logo de { -brand-visa }
# Alt text for generic payment card logo
unbranded-logo-alt-text = Logo sin marca
link-logo-alt-text = logo de { -brand-link }
apple-pay-logo-alt-text = logo de { -brand-apple-pay }
google-pay-logo-alt-text = logo de { -brand-google-pay }

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-error-manage-subscription-button = Administrar mi suscripción
next-iap-blocked-contact-support = Tenés una suscripción a la aplicación móvil que entra en conflicto con este producto. Contactá a soporte para que podamos ayudarte.
next-payment-error-retry-button = Intentar de nuevo
next-basic-error-message = Algo salió mal. Probá de nuevo más tarde.
checkout-error-contact-support-button = Contactar soporte
checkout-error-not-eligible = No sos elegible para suscribirte a este producto; comunicate con el soporte técnico para que podamos ayudarte.
checkout-error-already-subscribed = Ya estás suscrito a este producto.
checkout-error-contact-support = Ponete en contacto con soporte para que podamos ayudarte.
cart-error-currency-not-determined = No pudimos determinar la moneda para esta compra, probá de nuevo.
checkout-processing-general-error = Ocurrió un error inesperado al procesar tu pago. Intentá nuevamente.
cart-total-mismatch-error = El monto de la factura cambió. Probá de nuevo.
cart-free-trial-mismatch-error = Tu elegibilidad para la prueba gratuita cambió. Probá de nuevo.

## Error pages - Payment method failure messages

intent-card-error = La transacción no pudo ser procesada. Verificá la información de la tarjeta de crédito y probá nuevamente.
intent-expired-card-error = Parece que la tarjeta de crédito ha expirado. Probá con otra tarjeta.
intent-payment-error-try-again = Hmm. Hubo un problema al autorizar el pago. Probá nuevamente o ponete en contacto con el emisor de tu tarjeta.
intent-payment-error-get-in-touch = Hmm. Hubo un problema al autorizar el pago. Ponete en contacto con el emisor de tu tarjeta.
intent-payment-error-generic = Ocurrió un error inesperado al procesar tu pago. Intentá nuevamente.
intent-payment-error-insufficient-funds = Parece que la tarjeta no tiene fondos suficientes. Probá otra tarjeta.
general-paypal-error = Ocurrió un error inesperado al procesar tu pago. Intentá nuevamente.
paypal-active-subscription-no-billing-agreement-error = Parece que hubo un problema al facturar tu cuenta de { -brand-paypal }. Volvé a habilitar los pagos automáticos para tu suscripción.
new-account-prepaid-card-free-trial-not-allowed = Las tarjetas prepagas no se pueden usar para comenzar una prueba gratuita en cuentas nuevas. Probá un método de pago diferente.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-processing-message = Esperá mientras procesamos tu pago…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages

next-payment-confirmation-thanks-heading-account-exists = ¡Gracias, ahora mirá tu correo electrónico!
# $email (String) - The user's email.
payment-confirmation-thanks-subheading-account-exists-2 = Recibirás un correo electrónico en { $email } con instrucciones sobre tu suscripción y los detalles de pago.
next-payment-confirmation-order-heading = Detalles de la orden
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Factura número { $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Información de pago

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages

next-payment-confirmation-download-button = Continuar descargando

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages

# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Tarjeta que termina en { $last4 }

## Not found page

not-found-title-subscriptions = Suscripción no encontrada
not-found-description-subscriptions = No pudimos encontrar tu suscripción. Probá de nuevo o contactá a soporte.
not-found-button-back-to-subscriptions = Volver a suscripciones

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-title = Esta oferta ya expiró
churn-cancel-flow-error-offer-expired-message = Actualmente no hay descuentos disponibles para esta suscripción. Podés continuar con la cancelación si querés.
churn-cancel-flow-error-button-continue-to-cancel = Continuar para cancelar
churn-cancel-flow-error-page-button-back-to-subscriptions = Volver a suscripciones

## Loyalty discount - Not found page

not-found-loyalty-discount-title = Página no encontrada
not-found-loyalty-discount-description = La página que estás buscando no existe.
not-found-loyalty-discount-button-back-to-subscriptions = Volver a suscripciones

## Error page

interstitial-offer-error-subscription-not-found-heading = No pudimos encontrar una suscripción activa
interstitial-offer-error-subscription-not-found-message = Parece que esta suscripción ya no está activa.
interstitial-offer-error-customer-mismatch-heading = Esta suscripción no está asociada con tu cuenta
interstitial-offer-error-customer-mismatch-message = Asegurate de haber iniciado sesión con la cuenta correcta o contactate con Soporte si necesitás ayuda.
interstitial-offer-error-general-heading = La oferta no está disponible
interstitial-offer-error-general-message = Parece que esta oferta no está disponible en este momento.
interstitial-offer-error-button-back-to-subscriptions = Volver a suscripciones
interstitial-offer-error-button-cancel-subscription = Continuar para cancelar
interstitial-offer-error-button-sign-in = Iniciar sesión
interstitial-offer-error-button-contact-support = Contactar soporte

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = No se agregó ningún método de pago
subscription-management-page-banner-warning-link-no-payment-method = Agregar un método de pago
subscription-management-subscriptions-heading = Suscripciones
subscription-management-free-trial-heading = Pruebas gratuitas
subscription-management-your-free-trials-aria = Tus pruebas gratuitas
# Heading for mobile only quick links menu
subscription-management-jump-to-heading = Saltar a
subscription-management-nav-free-trials = Pruebas gratuitas
subscription-management-nav-payment-details = Detalles del pago
subscription-management-nav-active-subscriptions = Suscripciones activas
subscription-management-nav-explore-products = Explorá productos de { -brand-mozilla }
subscription-management-payment-details-heading = Detalles del pago
subscription-management-email-label = Correo electrónico
subscription-management-credit-balance-label = Balance de crédito
subscription-management-credit-balance-message = El crédito se aplicará automáticamente a las facturas futuras
subscription-management-payment-method-label = Método de pago
subscription-management-button-add-payment-method-aria = Agregar método de pago
subscription-management-button-add-payment-method = Agregar
subscription-management-page-warning-message-no-payment-method = Agregá un método de pago para evitar la interrupción de tus suscripciones.
subscription-management-button-manage-payment-method-aria = Administrar método de pago
subscription-management-button-manage-payment-method = Administrar
# $last4 (String) - Last four numbers of credit card
subscription-management-card-ending-in = Tarjeta que termina en { $last4 }
# $expirationDate (Date) - Payment card's expiration date
subscription-management-card-expires-date = Vencimiento { $expirationDate }
subscription-management-active-subscriptions-heading = Suscripciones activas
subscription-management-you-have-no-active-subscriptions = No tenés suscripciones activas
subscription-management-new-subs-will-appear-here = Las nuevas suscripciones aparecerán aquí.
subscription-management-your-active-subscriptions-aria = Tus suscripciones activas
subscription-management-button-support = Obtener ayuda
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-support-aria = Obtené ayuda para { $productName }
subscription-management-your-apple-iap-subscriptions-aria = Tus suscripciones In-App de { -brand-apple }
subscription-management-apple-in-app-purchase-2 = { -brand-apple } compras integradas
subscription-management-your-google-iap-subscriptions-aria = Tus suscripciones In-App de { -brand-google }
subscription-management-google-in-app-purchase-2 = { -brand-google } compras integradas
# $date (String) - Date of next bill
subscription-management-iap-sub-expires-on-expiry-date = Vence el { $date }
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
subscription-management-button-manage-subscription-aria = Administrar suscripción para { $productName }
subscription-management-button-manage-subscription-1 = Administrar suscripción
# Heading for a section that lists other Mozilla products the customer can explore
subscription-management-explore-products-heading = Explorá productos de { -brand-mozilla }
# Accessible label for the list of Mozilla products the customer can explore
subscription-management-explore-products-aria = Productos de { -brand-mozilla } para explorar
subscription-management-explore-vpn-name = { -product-mozilla-vpn }
subscription-management-explore-vpn-description = Navegá, transmití y trabajá en servidores en más de 30 países con una conexión a Internet segura y con una nueva perspectiva.
subscription-management-explore-vpn-button = Explorar { -product-mozilla-vpn }
subscription-management-explore-relay-name = { -product-firefox-relay }
subscription-management-explore-relay-description = Protegé tu dirección de correo electrónico real para ayudar a controlar tu bandeja de entrada.
subscription-management-explore-relay-button = Explorar { -product-firefox-relay }
subscription-management-explore-mdn-plus-name = { -product-mdn-plus }
subscription-management-explore-mdn-plus-description = Recursos para desarrolladores, por desarrolladores. Apoyá a { -product-mdn } y personalizalo con colecciones, notificaciones y áreas de juego.
# Button that links to the MDN Plus page, where people can support MDN
subscription-management-explore-mdn-plus-button = Soporte de { -product-mdn }
error-payment-method-banner-title-expired-card = Tarjeta vencida
error-payment-method-banner-message-add-new-card = Agregá una nueva tarjeta o método de pago para evitar la interrupción de tus suscripciones.
error-payment-method-banner-label-update-payment-method = Actualizar método de pago
error-payment-method-expired-card = Tu tarjeta ha expirado. Agregá una nueva tarjeta o método de pago para evitar la interrupción de tus suscripciones.
error-payment-method-banner-title-invalid-payment-information = La información de pago no es válida
error-payment-method-banner-message-account-issue = Hay un problema con tu cuenta.
subscription-management-button-manage-payment-method-1 = Administrar método de pago
subscription-management-error-apple-pay = Hay un problema con tu cuenta de { -brand-apple-pay }. Resolvé el problema para mantener tus suscripciones activas.
subscription-management-error-google-pay = Hay un problema con tu cuenta de { -brand-google-pay }. Resolvé el problema para mantener tus suscripciones activas.
subscription-management-error-link = Hay un problema con tu cuenta de { -brand-link }. Resolvé el problema para mantener tus suscripciones activas.
subscription-management-error-paypal-billing-agreement = Hay un problema con tu cuenta de { -brand-paypal }. Resolvé el problema para mantener tus suscripciones activas.
subscription-management-error-payment-method = Hay un problema con tu método de pago. Resolvé el problema para mantener tus suscripciones activas.
manage-payment-methods-heading = Administrar métodos de pago
paypal-payment-management-page-invalid-header = Información de facturación no válida
paypal-payment-management-page-invalid-description = Parece haber un error con la cuenta de { -brand-paypal }. Necesitamos que hagás los pasos necesarios para resolver este problema de pago.
# Page - Not Found
page-not-found-title = Página no encontrada
page-not-found-description = No se encontró la página solicitada. Hemos sido notificados y vamos a arreglar cualquier enlace que pueda estar roto.
page-not-found-back-button = Retroceder
alert-dialog-title = Diálogo de alerta

## Already Canceling

already-canceling-title = Tu suscripción está programada para finalizar
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
already-canceling-message = Continuarás teniendo acceso a { $productName } hasta { $date }.
already-canceling-turn-back-on = Podés volver a activar tu suscripción en cualquier momento antes de que finalice.
already-canceling-button-back-to-subscriptions = Volver a suscripciones

## Navigation breadcrumbs

# Link title - Account settings
subscription-management-breadcrumb-account-home = Inicio de cuenta
# Link title - Subscriptions management
subscription-management-breadcrumb-subscriptions = Suscripciones
# Link title - Payment method management
subscription-management-breadcrumb-payment-2 = Administrar métodos de pago
# $page refers to page titles used in the breadcrumb menu (e.g. Account Home, Subscriptions, Payment Methods)
subscription-management-breadcrumb-back-aria = Volver a { $page }

## CancelSubscription

subscription-cancellation-dialog-title = Lamentamos que te vayas
# $name (String) - The name of the subscribed product.
# $date (Date) - Last day of product access
subscription-cancellation-dialog-msg = Tu suscripción de { $name } ha sido cancelada. Seguirás teniendo acceso a { $name } hasta el { $date }.
subscription-cancellation-dialog-aside = ¿Tenés preguntas? Visitá <linkExternal>Soporte de { -brand-mozilla }</linkExternal>.
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
cancel-subscription-heading = Cancelar suscripción a { $productName }

## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

subscription-content-no-longer-use-message = No se podrá usar { $productName } después de { $currentPeriodEnd }, el último día del ciclo de facturación.
subscription-content-cancel-access-message = Cancelar mi acceso y mi información guardada en { $productName } el { $currentPeriodEnd }

## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN

cancel-subscription-button-cancel-subscription = Cancelar suscripción
    .aria-label = Cancelá tu suscripción a { $productName }
cancel-subscription-button-keep-subscription = Mantener la suscripción

## Component - Payment Consent Checkbox

next-payment-confirm-with-legal-links-static-3 = Autorizo a { -brand-mozilla } a cobrar de mi método de pago la suma mostrada según los <termsOfServiceLink>términos de servicio</termsOfServiceLink> y <privacyNoticeLink>notas de privacidad</privacyNoticeLink> hasta que cancele mi suscripción.

## $endDate (Date) - The end date of the free trial

checkbox-payment-required-no-charge = Se requiere un método de pago para empezar la prueba gratuita. No se te cobrará hasta el { $endDate }.
checkbox-confirm-free-trial-with-legal-links = Autorizo a { -brand-mozilla } a realizar cobros, por el monto indicado, a mi método de pago a partir de la fecha de fin de la prueba gratuita el { $endDate }, en cumplimiento de los <termsOfServiceLink>términos de servicio</termsOfServiceLink> y la <privacyNoticeLink>nota de privacidad</privacyNoticeLink>, y hasta que cancele mi suscripción.
next-payment-confirm-checkbox-error = Tenés que completar esto antes de seguir adelante

## Checkout Form

next-new-user-submit = Suscribirse ahora
next-pay-with-heading-paypal = Pagar con { -brand-paypal }
free-trial-ineligible-notice = Tu cuenta no es elegible para una prueba gratuita. Podés continuar con una suscripción paga.

## Churn flow - cancel

churn-cancel-flow-success-title = Todavía estás suscripto
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'you’ll save 10% on your next bill', discountPercent = 10)
churn-cancel-flow-success-message = Tu suscripción continuará y ahorrarás { $discountPercent }% en tu próxima factura.
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-thanks-valued-subscriber = ¡Gracias por usar { $productName }!
churn-cancel-flow-button-back-to-subscriptions = Volver a suscripciones
churn-cancel-flow-action-error = Ocurrió un error inesperado. Probá de nuevo.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-cancel-flow-button-stay-subscribed-and-save-discount = Mantenete suscripto y ahorrá { $discountPercent }%
churn-cancel-flow-button-stay-subscribed-and-save = Mantenete suscripto y ahorrá
churn-cancel-flow-button-cancel-subscription = Cancelar suscripción
churn-cancel-flow-link-terms-and-restrictions = Se aplican términos y restricciones limitados
churn-cancel-flow-discount-already-applied-title = Código de descuento ya aplicado
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
churn-cancel-flow-discount-already-applied-message = Este descuento fue aplicado a una suscripción a { $productName } para tu cuenta. Si todavía necesitás ayuda, contactá a nuestro equipo de Soporte.
churn-cancel-flow-button-manage-subscriptions = Administrar suscripciones
churn-cancel-flow-button-contact-support = Contactar soporte

## $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN

churn-cancel-flow-subscription-active-title = Tu suscripción a { $productName } está activa
churn-cancel-flow-button-go-to-product-page = Ir a { $productName }
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-cancel-flow-after = Después de eso, tu suscripción se renovará automáticamente a la tarifa estándar, a menos que la cancelés.
churn-cancel-flow-cancel-success-title = Lamentamos que te vayas
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
churn-cancel-flow-cancel-success-dialog-msg = Tu suscripción de { $productName } ha sido cancelada. Seguirás teniendo acceso a { $productName } hasta el { $date }.
churn-cancel-flow-cancel-turn-back-on = Podés volver a activar tu suscripción en cualquier momento antes de que finalice.
churn-cancel-flow-cancel-success-dialog-aside = ¿Tenés preguntas? Visitá <linkExternal>Soporte de { -brand-mozilla }</linkExternal>.

## Churn flow - stay subscribed

churn-stay-subscribed-action-error = Ocurrió un error inesperado. Probá de nuevo.
# $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g, 'Stay subscribed and save 10%', discountPercent = 10)
churn-stay-subscribed-button-stay-subscribed-and-save-discount = Mantenete suscripto y ahorrá { $discountPercent }%
churn-stay-subscribed-button-stay-subscribed-and-save = Mantenete suscripto y ahorrá
churn-stay-subscribed-button-no-thanks = No, gracias
    .aria-label = Volver a la página de suscripciones
churn-stay-subscribed-link-terms-and-restrictions = Se aplican términos y restricciones limitados
churn-stay-subscribed-title-offer-expired = Esta oferta ya expiró

## $productName (String) - The name of the product associated with the subscription.

churn-stay-subscribed-subtitle-offer-expired = ¿Querés seguir usando { $productName }?
churn-stay-subscribed-message-access-will-continue = Tu acceso a { $productName } continuará y tu ciclo de facturación y pago seguirán siendo los mismos.
churn-stay-subscribed-title-subscription-renewed = Suscripción renovada
churn-stay-subscribed-title-subscription-active = Tu suscripción a { $productName } está activa
churn-stay-subscribed-thanks-valued-subscriber = ¡Gracias por ser un valioso suscriptor!
churn-stay-subscribed-button-go-to-product-page = Ir a { $productName }
churn-stay-subscribed-button-go-to-subscriptions = Ir a suscripciones
churn-stay-subscribed-button-stay-subscribed = Mantener la suscripción
# The sentence before this informs the customer that they will save a discount on their next bill (e.g. You will save 10% on your next charge of $12 to your PayPal payment method on March 6, 2026.)
churn-stay-subscribed-after = Después de eso, tu suscripción se renovará automáticamente a la tarifa estándar, a menos que la cancelés.

## Component - CouponForm

next-coupon-enter-code =
    .placeholder = Ingresar código
# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Código promocional
# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Código promocional aplicado
next-coupon-remove = Eliminar
next-coupon-submit = Aplicar

## $amount (Number) - The charge amount excluding tax. It will be formatted as currency.
## $date (Date) - The date the free trial ends or expires (e.g., September 8, 2026)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $tax (Number) - The tax amount. It will be formatted as currency.

free-trial-content-trial-expires = La prueba gratuita vence el { $date }.
free-trial-content-trial-cancelled = Se canceló tu prueba gratuita.
free-trial-content-charge-info-with-tax-day = Se te cobrarán { $amount } + { $tax } de impuestos por día después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-with-tax-week = Se te cobrarán { $amount } + { $tax } de impuestos por semana después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-with-tax-month = Se te cobrarán { $amount } + { $tax } de impuestos por mes después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-with-tax-halfyear = Se te cobrarán { $amount } + { $tax } de impuestos cada seis meses después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-with-tax-year = Se te cobrarán { $amount } + { $tax } de impuestos por año después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-with-tax-default = Se te cobrarán { $amount } + { $tax } de impuestos después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-day = Se te cobrarán { $amount } por día después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-week = Se te cobrarán { $amount } por semana después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-month = Se te cobrarán { $amount } por mes después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-halfyear = Se te cobrarán { $amount } cada seis meses después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-year = Se te cobrarán { $amount } por año después de que finalice la prueba gratuita el { $date }.
free-trial-content-charge-info-no-tax-default = Se te cobrarán { $amount } después de que finalice la prueba gratuita el { $date }.
free-trial-content-trial-ends = La prueba gratuita finaliza el { $date }. Actualizá tu método de pago para mantener el acceso después de la prueba gratuita.
free-trial-content-trial-active = Tu prueba gratuita está activa.
free-trial-content-action-error = Ocurrió un error inesperado. Probá de nuevo.
free-trial-content-button-resume-trial = Reanudar prueba
free-trial-content-button-resume-trial-aria = Reanudar prueba de { $productName }
free-trial-content-button-cancel-trial = Cancelar prueba
free-trial-content-button-cancel-trial-aria = Cancelar prueba de { $productName }
free-trial-content-button-cancel-subscription = Cancelar suscripción
free-trial-content-button-cancel-subscription-aria = Cancelar suscripción para { $productName }

## $billedOnDate (Date) - The date of the last bill (e.g., July 20, 2025)
## $invoiceTotal (Number) - The invoice total amount excluding tax. It will be formatted as currency.
## $taxDue (Number) - The tax amount. It will be formatted as currency.

free-trial-content-last-bill = Última factura • { $billedOnDate }
free-trial-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } de impuestos
free-trial-content-last-bill-no-tax = { $invoiceTotal }

##

free-trial-content-link-view-invoice = Ver factura
# $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
free-trial-content-link-view-invoice-aria = Ver factura de { $productName }
# $date (Date) - The date the free trial ended (e.g., January 16, 2026)
free-trial-content-trial-ended = Tu prueba gratuita terminó el <bold>{ $date }</bold>.
free-trial-content-could-not-process-payment = No pudimos procesar tu pago. Actualizá tu método de pago para restaurar el acceso. El procesamiento puede tardar hasta 24 horas y puede variar según el banco o el método de pago.
free-trial-content-button-update-payment = Actualizar método de pago
payments-header-help =
    .alt = Ayuda
    .aria-label = Ayuda
    .title = Ayuda
payments-header-bento =
    .alt = Logotipo de { -brand-mozilla }
    .aria-label = Productos de { -brand-mozilla }
    .title = Productos de { -brand-mozilla }
payments-header-bento-close =
    .alt = Cerrar
payments-header-bento-tagline = Más productos de { -brand-mozilla } que protegen tu privacidad
payments-header-bento-firefox-desktop = Navegador { -brand-firefox } para escritorio
payments-header-bento-firefox-mobile = Navegador para móviles { -brand-firefox }
payments-header-bento-monitor = { -product-mozilla-monitor }
payments-header-bento-firefox-relay = { -product-firefox-relay }
payments-header-bento-vpn = { -product-mozilla-vpn }
payments-header-bento-made-by-mozilla = Hecho por { -brand-mozilla }
payments-header-avatar =
    .title = Menú de { -product-mozilla-account }
payments-header-avatar-icon =
    .alt = Foto de perfil de la cuenta
payments-header-avatar-expanded-signed-in-as = Ingresado como
payments-header-avatar-expanded-sign-out = Cerrar sesión

## Interstitial Offer

interstitial-offer-success-cancel-title = Lamentamos que te vayas
# $productName (String) - The name of the product to create subscription, e.g. Mozilla VPN
# $date (Date) - Last day of product access
interstitial-offer-cancel-success-dialog-msg = Tu suscripción de { $productName } ha sido cancelada. Seguirás teniendo acceso a { $productName } hasta el { $date }.
interstitial-offer-turn-back-on = Podés volver a activar tu suscripción en cualquier momento antes de que finalice.
interstitial-offer-cancel-success-dialog-aside = ¿Tenés preguntas? Visitá <linkExternal>Soporte de { -brand-mozilla }</linkExternal>.
interstitial-offer-button-back-to-subscriptions = Volver a suscripciones
interstitial-offer-action-error = Ocurrió un error inesperado. Probá de nuevo.
interstitial-offer-cancel-subscription-button = Cancelar suscripción

## Daily/Weekly/Monthly refers to the user's current subscription interval

interstitial-offer-button-keep-current-interval-daily = Mantener suscripción diaria
interstitial-offer-button-keep-current-interval-weekly = Mantener suscripción semanal
interstitial-offer-button-keep-current-interval-halfyearly = Mantener suscripción semestral
interstitial-offer-button-keep-current-interval-monthly = Mantener suscripción mensual
interstitial-offer-button-keep-subscription = Mantener la suscripción

##

payments-client-loading-spinner =
    .alt = Cargando…
    .aria-label = Cargando…

## Payment method management page - Stripe

# Save button for changing which payment method will be used
payment-method-management-save-default = Establecer como método de pago predeterminado
# Save button for saving a new payment method
payment-method-management-save-method = Guardar método de pago
manage-stripe-payments-title = Administrar métodos de pago

## Component - PurchaseDetails

next-plan-details-header = Detalles del producto
next-plan-details-list-price = Precio de lista
# $productName (String) - The name of the product, e.g. Mozilla VPN
plan-details-product-prorated-price = Precio prorrateado para { $productName }
next-plan-details-tax = Impuestos y tarifas
next-plan-details-total-label = Total
# "Unused time" refers to the remaining value of the current subscription that hasn't been used yet
purchase-details-unused-time-label = Crédito por tiempo no utilizado
purchase-details-subtotal-label = Subtotal
# "Credit applied" refers to account credit used to reduce the amount due on the invoice
purchase-details-credit-applied-label = Crédito aplicado
# "Total due" is the total that the customer owes after all credits, discounts, and taxes have been applied
purchase-details-total-due-label = Total adeudado
next-plan-details-hide-button = Ocultar detalles
next-plan-details-show-button = Mostrar detalles

## $trialDayLength (Number) - The number of days in the free trial

free-trial-start-title =
    { $trialDayLength ->
        [one] Empezá tu prueba gratuita de { $trialDayLength } día
       *[other] Empezá tu prueba gratuita de { $trialDayLength } días
    }
free-trial-success-title =
    { $trialDayLength ->
        [one] Empezó tu prueba gratuita de { $trialDayLength } día
       *[other] Empezó tu prueba gratuita de { $trialDayLength } días
    }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date the free trial ends

free-trial-start-message-daily = No se requiere pago hoy. Se te cobrará { $firstPrice }/día después de que finalice la prueba gratuita el { $endDate }.
free-trial-start-message-weekly = No se requiere pago hoy. Se te cobrará { $firstPrice }/semana después de que finalice la prueba gratuita el { $endDate }.
free-trial-start-message-monthly = No se requiere pago hoy. Se te cobrará { $firstPrice }/mes después de que finalice la prueba gratuita el { $endDate }.
free-trial-start-message-halfyearly = No se requiere pago hoy. Se te cobrará { $firstPrice }/6 meses después de que finalice la prueba gratuita el { $endDate }.
free-trial-start-message-yearly = No se requiere pago hoy. Se te cobrará { $firstPrice }/año después de que finalice la prueba gratuita el { $endDate }.

##

# $endDate (String) - The date of the first charge after the free trial ends
free-trial-first-charge-title = Primer cargo: { $endDate }

## $firstPrice (String) - The total price of the first charge for the subscription after the free trial ends
## $endDate (String) - The date of the first charge after the free trial ends

free-trial-first-charge-message-daily = Se te facturará { $firstPrice } el { $endDate } y luego diariamente hasta que se cancele.
free-trial-first-charge-message-weekly = Se te facturará { $firstPrice } el { $endDate } y luego semanalmente hasta que se cancele.
free-trial-first-charge-message-monthly = Se te facturará { $firstPrice } el { $endDate } y luego mensualmente hasta que se cancele.
free-trial-first-charge-message-halfyearly = Se te facturará { $firstPrice } el { $endDate } y luego cada 6 meses hasta que se cancele.
free-trial-first-charge-message-yearly = Se te facturará { $firstPrice } el { $endDate } y luego anualmente hasta que se cancele.

##

next-coupon-success = Tu plan se renovará automáticamente al precio de lista.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Tu plan se renovará automáticamente después de { $couponDurationDate } al precio de lista.

## Select Tax Location

select-tax-location-title = Ubicación
select-tax-location-edit-button = Editar
select-tax-location-save-button = Guardar
select-tax-location-continue-to-checkout-button = Continuar para finalizar la compra
select-tax-location-country-code-label = País
select-tax-location-country-code-placeholder = Seleccioná tu pais
select-tax-location-error-missing-country-code = Seleccioná tu pais
#  $productName (String) - The name of the product to be downloaded, e.g. Mozilla VPN
select-tax-location-product-not-available = { $productName } no está disponible en esta ubicación.
select-tax-location-postal-code-label = Código postal
select-tax-location-postal-code =
    .placeholder = Ingresá tu código postal
select-tax-location-error-missing-postal-code = Ingresá tu código postal
select-tax-location-error-invalid-postal-code = Ingresá un código postal válido
select-tax-location-successfully-updated = Se actualizó tu ubicación.
select-tax-location-error-location-not-updated = No se pudo actualizar tu ubicación. Intentalo nuevamente.
#  $currencyDisplayName (String) - The display name of a currency code, e.g. US Dollar
select-tax-location-invalid-currency-change = Tu cuenta se factura en { $currencyDisplayName }. Seleccioná un país que use { $currencyDisplayName }.
select-tax-location-invalid-currency-change-default = Seleccioná un país que coincida con la moneda de tus suscripciones activas.
select-tax-location-new-tax-rate-info = Actualizar tu ubicación aplicará la nueva tasa impositiva a todas las suscripciones activas en tu cuenta, comenzando con tu próximo ciclo de facturación.
signin-form-continue-button = Continuar
signin-form-email-input = Ingresá tu correo electrónico
signin-form-email-input-missing = Ingresá tu correo electrónico
signin-form-email-input-invalid = Ingresá un correo electrónico válido
next-new-user-subscribe-product-updates-mdnplus = Me gustaría recibir noticias y actualizaciones sobre los productos de { -product-mdn-plus } y { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = Me gustaría recibir noticias y actualizaciones sobre los productos de { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = Me gustaría recibir noticias y actualizaciones sobre seguridad y privacidad de { -brand-mozilla }
next-new-user-subscribe-product-assurance = Solo usamos tu correo electrónico para crear la cuenta. Nunca lo venderemos a terceros.

## $productName (String) - The name of the subscribed product.

resubscribe-dialog-title = ¿Querés seguir usando { $productName }?
stay-subscribed-access-will-continue = Tu acceso a { $productName } continuará y tu ciclo de facturación y pago seguirán siendo los mismos.
subscription-content-button-resubscribe = Resuscribirse
    .aria-label = Volver a suscribirse a { $productName }
resubscribe-success-dialog-title = ¡Gracias! Está todo listo.

## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.
## $last4 (String) - The last four digits of the default payment method card.
## $currentPeriodEnd (Date) - The date of the next charge.

stay-subscribed-next-charge-with-tax = El próximo cargo será de { $nextInvoiceTotal } + { $taxDue } de impuestos el { $currentPeriodEnd }.
stay-subscribed-next-charge-no-tax = Tu próximo cargo será de { $nextInvoiceTotal } el { $currentPeriodEnd }.

## $billOnDate (Date) - The billing date of the current invoice (e.g., September 8, 2025)
## $creditApplied (Number) - The amount from account credit balance used to reduce the amount due on the invoice
## $currentPeriodEnd (Date) - The end date of the subscription's current billing period (e.g., September, 8, 2025)
## $invoiceTotal (Number) - The amount billed (excluding tax if tax does not exist). It will be formatted as currency.
## $nextBillDate (Date) - The date for the next time a charge will occur (e.g., September 8, 2025)
## $productName (String) - The name of the subscribed product, e.g. Mozilla VPN
## $promotionName (String) - The name of the promotion.
## $taxDue (Number) - The tax added on, not included in amount. It will be formatted as currency.

subscription-content-coupon-will-be-applied = Se aplicará el descuento de { $promotionName }
# • is acting as a separator between "Last bill" and the billing date.
subscription-content-last-bill = Última factura • { $billedOnDate }
subscription-content-last-bill-with-tax = { $invoiceTotal } + { $taxDue } impuestos
subscription-content-last-bill-no-tax = { $invoiceTotal }
subscription-content-view-invoice = Ver factura
subscription-management-link-view-invoice-aria = Ver factura de { $productName }
subscription-content-expires-on-expiry-date = Vence el { $date }
# • is acting as a separator between "Next bill" and the next billing date.
subscription-content-next-bill = Próxima factura • { $billedOnDate }
subscription-content-next-bill-with-tax-1 = { $nextInvoiceTotal } + { $taxDue } impuestos
subscription-content-next-bill-no-tax-1 = { $nextInvoiceTotal }
subscription-content-button-stay-subscribed = Mantener suscripción
    .aria-label = Mantener la suscripción a { $productName }
subscription-content-button-cancel-subscription = Cancelar suscripción
    .aria-label = Cancelar la suscripción a { $productName }
# Link to the terms and restrictions for a coupon offer.
subscription-content-link-churn-intervention-terms-apply = Aplican términos
subscription-content-link-churn-intervention-terms-aria = Ver términos y restricciones del cupón

##

dialog-close = Cerrar el diálogo
button-back-to-subscriptions = Volver a suscripciones
subscription-content-cancel-action-error = Ocurrió un error inesperado. Probá de nuevo.
paypal-unavailable-error = { -brand-paypal } no está disponible actualmente. Usá otra opción de pago o volvé a intentarlo más tarde.

## Churn flow - Error page

churn-error-page-title-discount-already-applied = Código de descuento ya aplicado
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-message-discount-already-applied = Este descuento fue aplicado a una suscripción a { $productName } para tu cuenta. Si todavía necesitás ayuda, contactá a nuestro equipo de Soporte.
churn-error-page-button-manage-subscriptions = Administrar suscripciones
churn-error-page-button-contact-support = Contactar soporte
churn-error-page-button-try-again = Intentar nuevamente
churn-error-page-title-customer-mismatch = El cupón no puede ser canjeado
churn-error-page-message-customer-mismatch = Este cupón fue emitido para una suscripción diferente y solo puede ser canjeado por el destinatario original.
churn-error-page-button-sign-in = Iniciar sesión
churn-error-page-title-general-error = Hubo un problema con la renovación de la suscripción
churn-error-page-message-general-error = Contactá a soporte o intentá de nuevo.
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-button-go-to-product-page = Ir a { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-not-active = Este descuento solo está disponible para suscriptores actuales de { $productName }
# $productName (String) - The name of the product associated with the subscription.
churn-error-page-title-subscription-still-active = Tu suscripción a { $productName } sigue activa

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } por día
plan-price-interval-weekly = { $amount } por semana
plan-price-interval-monthly = { $amount } mensuales
plan-price-interval-halfyearly = { $amount } cada 6 meses
plan-price-interval-yearly = { $amount } al año

## Component - SubscriptionTitle

next-subscription-create-title = Configurá tu suscripción
next-subscription-success-title = Confirmación de la suscripción
next-subscription-processing-title = Confirmando suscripción…
next-subscription-error-title = Error al confirmar la suscripción…
subscription-title-sub-exists = Ya te suscribiste
subscription-title-plan-change-heading = Revisá tu cambio
subscription-title-not-supported = Este cambio de plan de suscripción no está soportado
next-sub-guarantee = 30 días de garantía de devolución de dinero

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(capitalization: "uppercase") }
next-terms = Términos del servicio
next-privacy = Nota de privacidad
terms-and-privacy-stripe-label = { -brand-mozilla } usa { -brand-name-stripe } para el procesamiento seguro de los pagos.
terms-and-privacy-stripe-link = Política de privacidad de { -brand-name-stripe }
terms-and-privacy-paypal-label = { -brand-mozilla } usa { -brand-paypal } para el procesamiento seguro de los pagos.
terms-and-privacy-paypal-link = Política de privacidad de { -brand-paypal }
terms-and-privacy-stripe-and-paypal-label = { -brand-mozilla } usa { -brand-name-stripe } y { -brand-paypal } para el procesamiento seguro de los pagos.

## Component - UpdatedPurchaseDetails

upgrade-purchase-details-current-plan-label = Plan actual
upgrade-purchase-details-new-plan-label = Nuevo plan
upgrade-purchase-details-promo-code = Código promocional
upgrade-purchase-details-tax-label = Impuestos y tarifas
# "Credit issued to account" refers to credit that will be added to the account balance that will be used toward future invoices
upgrade-purchase-details-credit-to-account = Crédito emitido a la cuenta
upgrade-purchase-details-credit-will-be-applied = El crédito se aplicará a tu cuenta y se utilizará para facturas futuras.

## $productName (String) - Name of the upgraded product (e.g. Mozilla VPN)
## Daily/Weekly/Monthly/Yearly refers to the subscription interval/amount of time between billing occurrences

upgrade-purchase-details-new-plan-daily = { $productName } (Diario)
upgrade-purchase-details-new-plan-weekly = { $productName } (Semanal)
upgrade-purchase-details-new-plan-monthly = { $productName } (Mensual)
upgrade-purchase-details-new-plan-halfyearly = { $productName } (6 meses)
upgrade-purchase-details-new-plan-yearly = { $productName } (Anual)

## Page Metadata Information
## $productTitle (String) - The name of the product to create subscription, e.g. Mozilla VPN

# Checkout start
metadata-title-checkout-start = Finalizar compra | { $productTitle }
metadata-description-checkout-start = Ingresá tus detalles de pago para completar la compra.
# Checkout processing
metadata-title-checkout-processing = Procesando | { $productTitle }
metadata-description-checkout-processing = Esperá mientras terminamos de procesar tu pago.
# Checkout error
metadata-title-checkout-error = Error | { $productTitle }
metadata-description-checkout-error = Hubo un error procesando tu suscripción. Si este problema persiste, contactá a soporte.
# Checkout success
metadata-title-checkout-success = Éxito | { $productTitle }
metadata-description-checkout-success = ¡Felicitaciones! Has completado exitosamente tu compra.
# Checkout needs_input
metadata-title-checkout-needs-input = Acción requerida | { $productTitle }
metadata-description-checkout-needs-input = Completá la acción requerida para proceder con tu pago.
# Upgrade start
metadata-title-upgrade-start = Actualizar | { $productTitle }
metadata-description-upgrade-start = Ingresá tus detalles de pago para completar la actualización.
# Upgrade processing
metadata-title-upgrade-processing = Procesando | { $productTitle }
metadata-description-upgrade-processing = Esperá mientras terminamos de procesar tu pago.
# Upgrade error
metadata-title-upgrade-error = Error | { $productTitle }
metadata-description-upgrade-error = Hubo un error procesando la actualización. Si este problema persiste, contactá a soporte.
# Upgrade success
metadata-title-upgrade-success = Éxito | { $productTitle }
metadata-description-upgrade-success = ¡Felicitaciones! Has completado exitosamente la actualización.
# Upgrade needs_input
metadata-title-upgrade-needs-input = Acción requerida | { $productTitle }
metadata-description-upgrade-needs-input = Completá la acción requerida para proceder con tu pago.
# Default
metadata-title-default = Página no encontrada | { $productTitle }
metadata-description-default = La página solicitada no fue encontrada.

## Coupon Error Messages

next-coupon-error-cannot-redeem = El código que ingresaste no puede canjearse — tu cuenta tiene una suscripción previa a uno de nuestros servicios.
next-coupon-error-expired = El código que ingresaste ya caducó.
next-coupon-error-generic = Ocurrió un error al procesar el código. Volvé a probar.
next-coupon-error-invalid = El código que ingresaste es inválido.
# "Limit" refers to the maximum number of times a coupon can be redeemed.
next-coupon-error-limit-reached = El código que ingresaste ya llegó a su límite.

## Stay Subscribed Error Messages

stay-subscribed-error-expired = Esta oferta ya caducó.
stay-subscribed-error-discount-used = Código de descuento ya aplicado.
# $productTitle (String) - The name of the product
stay-subscribed-error-not-current-subscriber = Este descuento solo está disponible para suscriptores actuales de { $productTitle }.
stay-subscribed-error-still-active = Tu suscripción de { $productTitle } todavía está activa.
stay-subscribed-error-general = Hubo un problema con la renovación de la suscripción.

## Manage Payment Method Error Messages

manage-payment-method-intent-error-card-declined = La transacción no pudo ser procesada. Verificá la información de la tarjeta de crédito y probá nuevamente.
manage-payment-method-intent-error-expired-card-error = Parece que la tarjeta de crédito ha expirado. Probá con otra tarjeta.
manage-payment-method-intent-error-try-again = Hmm. Hubo un problema al autorizar el pago. Probá nuevamente o ponete en contacto con el emisor de tu tarjeta.
manage-payment-method-intent-error-get-in-touch = Hmm. Hubo un problema al autorizar el pago. Ponete en contacto con el emisor de tu tarjeta.
manage-payment-method-intent-error-insufficient-funds = Parece que la tarjeta no tiene fondos suficientes. Probá otra tarjeta.
manage-payment-method-intent-error-generic = Ocurrió un error inesperado al procesar tu pago. Intentá nuevamente.
manage-payment-method-tax-address-required = No pudimos determinar tu ubicación de facturación. Verificá la información de tu método de pago y probá de nuevo.

## $currentPeriodEnd (Date) - The date of the next charge.
## $discountPercent (Number) - The discount amount between 1 and 100 as an integer (e.g. "You will save 10% on your next charge of $12.00 on December 25, 2025.", discountPercent = 10)
## $last4 (String) - The last four digits of the default payment method card.
## $nextInvoiceTotal (String) - The total amount of the next invoice, formatted according to the user's locale and currency.
## $paymentMethod (String) - The name of the default payment method - "Google Pay", "Apple Pay", "PayPal", "Link".
## $taxDue (String) - The tax amount of the next invoice, formatted according to the user's locale and currency.

next-charge-with-discount-and-tax-card = Ahorrarás { $discountPercent }% en tu próximo cargo de { $nextInvoiceTotal } + { $taxDue } de impuestos a la tarjeta que termina en { $last4 } el { $currentPeriodEnd }.
next-charge-with-discount-and-tax-payment-method = Ahorrarás { $discountPercent }% en tu próximo cargo de { $nextInvoiceTotal } + { $taxDue } impuestos a tu método de pago { $paymentMethod } el { $currentPeriodEnd }.
next-charge-next-charge-with-discount-and-tax = Ahorrarás { $discountPercent }% en tu próximo cargo de { $nextInvoiceTotal } + { $taxDue } de impuestos el { $currentPeriodEnd }.
next-charge-with-discount-no-tax-card = Ahorrarás { $discountPercent }% en tu próximo cargo de { $nextInvoiceTotal } a la tarjeta que termina en { $last4 } el { $currentPeriodEnd }.
next-charge-with-discount-no-tax-payment-method = Ahorrarás { $discountPercent }% en tu próximo cargo de { $nextInvoiceTotal } a tu método de pago { $paymentMethod } el { $currentPeriodEnd }.
next-charge-with-discount-no-tax = Ahorrarás { $discountPercent }% en tu próxima cargo de { $nextInvoiceTotal } el { $currentPeriodEnd }.
next-charge-with-tax-card = Tu próximo cargo será de { $nextInvoiceTotal } + { $taxDue } de impuestos a la tarjeta que termina en { $last4 } el { $currentPeriodEnd }.
next-charge-with-tax-payment-method = Tu próximo cargo será de { $nextInvoiceTotal } + { $taxDue } impuestos a tu método de pago { $paymentMethod } el { $currentPeriodEnd }.
next-charge-with-tax = El próximo cargo será de { $nextInvoiceTotal } + { $taxDue } de impuestos el { $currentPeriodEnd }.
next-charge-no-tax-card = Tu próximo cargo será de { $nextInvoiceTotal } a la tarjeta que termina en { $last4 } el { $currentPeriodEnd }.
next-charge-no-tax-payment-method = Tu próximo cargo será de { $nextInvoiceTotal } a tu método de pago { $paymentMethod } el { $currentPeriodEnd }.
next-charge-no-tax = Tu próximo cargo será de { $nextInvoiceTotal } el { $currentPeriodEnd }.
