## Page

# This string appears as a separation between the two sign-in options, "Enter your email"(signin-form-email-input) "or"(this string) "Continue with Google"(continue-signin-with-google-button) / "Continue with Apple"(continue-signin-with-apple-button)
checkout-signin-options-or = o
continue-signin-with-google-button = Continuar con { -brand-google }
continue-signin-with-apple-button = Continuar con { -brand-apple }
next-payment-method-header = Elige tu método de pago
# This message is used to indicate the second step in a multi step process.
payment-method-header-second-step-next = 2. { next-payment-method-header }

## Page - Upgrade page

upgrade-page-acknowledgment-from-trial = Al cambiar de plan, se terminará de inmediato tu prueba gratuita activa y se aplicará el cobro el nuevo plan hoy.

## Authentication Error page

checkout-error-boundary-retry-button = Intentar de nuevo

## Error pages - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-error-manage-subscription-button = Administrar mi suscripción
next-payment-error-retry-button = Intentar de nuevo
next-basic-error-message = Algo salió mal. Por favor, inténtalo de nuevo más tarde.

## Processing page and Needs Input page - /checkout and /upgrade
## Common strings used in multiple pages

next-payment-processing-message = Por favor, espera mientras procesamos tu pago…

## Success page - /checkout and /upgrade
## Common strings used in multiple checkout pages

next-payment-confirmation-thanks-heading-account-exists = ¡Gracias, ahora revisa tu correo electrónico!
next-payment-confirmation-order-heading = Detalles del pedido
# $invoiceNumber (String) - Invoice number of the successful payment
next-payment-confirmation-invoice-number = Factura #{ $invoiceNumber }
# $invoiceDate (Date) - Start date of the latest invoice
next-payment-confirmation-invoice-date = { $invoiceDate }
next-payment-confirmation-details-heading-2 = Información de pago

## Success pages (/checkout and /upgrade)
## Common strings used in multiple checkout pages

next-payment-confirmation-download-button = Continuar para descargar

## Success pages (/checkout and /upgrade), Start page (/upgrade)
## Common strings used in multiple checkout pages

# $last4 (Number) - Last four numbers of credit card
next-payment-confirmation-cc-card-ending-in = Tarjeta que termina en { $last4 }

## Not found page

not-found-title-subscriptions = Suscripción no encontrada

## Error page - churn cancel flow

churn-cancel-flow-error-offer-expired-message = Actualmente no hay descuentos disponibles para esta suscripción. Si lo deseas, puedes proceder con la cancelación.

## Page - Subscription Management

subscription-management-page-banner-warning-title-no-payment-method = No se ha agregado ningún método de pago
subscription-management-button-add-payment-method = Agregar
subscription-management-button-manage-payment-method-1 = Administrar método de pago

## Checkout Form

next-new-user-submit = Suscribirse ahora
next-pay-with-heading-paypal = Pagar con { -brand-paypal }

## Component - CouponForm

next-coupon-enter-code =
    .placeholder = Ingresar código
# Title of container where a user can input a coupon code to get a discount on a subscription.
next-coupon-promo-code = Código promocional
# Title of container showing discount coupon code applied to a subscription.
next-coupon-promo-code-applied = Código promocional aplicado
next-coupon-remove = Eliminar
next-coupon-submit = Aplicar

##

payments-header-help =
    .alt = Ayuda
    .aria-label = Ayuda
    .title = Ayuda
payments-header-bento =
    .alt = Logo de { -brand-mozilla }
    .aria-label = Productos de { -brand-mozilla }
    .title = Productos de { -brand-mozilla }
payments-header-bento-tagline = Más productos de { -brand-mozilla } que protegen tu privacidad

##

payments-client-loading-spinner =
    .alt = Cargando…
    .aria-label = Cargando…

## Component - PurchaseDetails

next-plan-details-header = Detalles del producto
next-plan-details-list-price = Precio de lista
next-plan-details-tax = Impuestos y comisiones
next-plan-details-total-label = Total
next-plan-details-hide-button = Ocultar detalles
next-plan-details-show-button = Mostrar detalles

##

next-coupon-success = Tu plan se renovará automáticamente al precio de la lista.
# $couponDurationDate (Date) - The date at which the coupon is no longer valid, and the subscription is billed the list price.
next-coupon-success-repeating = Tu plan se renovará automáticamente después del { $couponDurationDate } al precio de lista.

## Select Tax Location

select-tax-location-title = Ubicación
select-tax-location-edit-button = Editar
select-tax-location-save-button = Guardar
select-tax-location-country-code-label = País
select-tax-location-country-code-placeholder = Selecciona tu país
select-tax-location-error-missing-country-code = Por favor selecciona tu país
select-tax-location-postal-code-label = Código postal
select-tax-location-postal-code =
    .placeholder = Ingresa tu código postal
select-tax-location-error-missing-postal-code = Por favor, ingresa tu código postal
select-tax-location-error-invalid-postal-code = Por favor, ingresa un código postal válido
select-tax-location-successfully-updated = Tu ubicación ha sido actualizada.
select-tax-location-error-location-not-updated = No se pudo actualizar tu ubicación. Por favor, intenta de nuevo.
signin-form-continue-button = Continuar
signin-form-email-input = Ingresa tu correo electrónico
signin-form-email-input-missing = Por favor ingresa tu correo electrónico
signin-form-email-input-invalid = Por favor proporciona un correo electrónico válido
next-new-user-subscribe-product-updates-mdnplus = Me gustaría recibir novedades y actualizaciones de productos de { -product-mdn-plus } y { -brand-mozilla }
next-new-user-subscribe-product-updates-mozilla = Me gustaría recibir novedades y actualizaciones de productos de { -brand-mozilla }
next-new-user-subscribe-product-updates-snp = Me gustaría recibir noticias y actualizaciones sobre seguridad y privacidad de { -brand-mozilla }
next-new-user-subscribe-product-assurance = Utilizamos tu dirección únicamente para crear tu cuenta. Jamás la venderemos a terceros.

## PriceInterval - shared by multiple components, including Details and PurchaseDetails
## $amount (Number) - The amount billed. It will be formatted as currency.

plan-price-interval-daily = { $amount } diario
plan-price-interval-weekly = { $amount } semanal
plan-price-interval-monthly = { $amount } mensual
plan-price-interval-yearly = { $amount } anual

## Component - SubscriptionTitle

next-subscription-create-title = Configurar tu suscripción
next-subscription-success-title = Confirmación de la suscripción
next-subscription-processing-title = Confirmando suscripción…
next-subscription-error-title = Error al confirmar la suscripción…
next-sub-guarantee = 30 días de garantía de devolución de dinero

## Component - TermsAndPrivacy

# "Mozilla Accounts" is capitalized in this instance for title case in English
# This heading is followed by links to Terms of Service and Privacy Notice
next-subplat-mozilla-accounts-legal-heading = { -product-mozilla-accounts(capitalization: "uppercase") }
next-terms = Términos del servicio
next-privacy = Aviso de privacidad
