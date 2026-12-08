



-brand-mozilla = Mozilla
-brand-firefox = Firefox
-product-firefox-accounts = Contas Firefox
-product-mozilla-account = Conta Mozilla
-product-mozilla-accounts =
    { $capitalization ->
        [uppercase] Contas Mozilla
       *[lowercase] contas Mozilla
    }
-product-firefox-account = Conta Firefox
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

app-something-went-wrong-heading = Algo correu mal
app-something-went-wrong-message = Fomos notificados do problema. Reatualize a página para tentar novamente.
app-error-id = ID do erro: { $errorId }
app-error-details-summary = Detalhes do erro
app-query-parameter-err-heading = Pedido inválido: parâmetros de consulta inválidos


app-footer-mozilla-logo-label = Logótipo da { -brand-mozilla }
app-footer-privacy-notice = Nota de privacidade do site
app-footer-terms-of-service = Condições de utilização


app-default-title-2 = { -product-mozilla-accounts }
app-page-title-3 = { $title } – { -product-mozilla-accounts }


link-sr-new-window = Abre numa nova janela


app-loading-spinner-aria-label-loading = A carregar…


app-logo-alt-3 =
    .alt = Logótipo m da { -brand-mozilla }



resend-code-success-banner-heading = Foi enviado um novo código para o seu e-mail.
resend-link-success-banner-heading = Foi enviada uma nova ligação para o seu e-mail.
resend-success-banner-description = Adicione { $accountsEmail } aos seus contactos para garantir uma entrega sem problemas.


button-back-aria-label = Retroceder
button-back-title = Retroceder


recovery-key-download-button-v4 = Transferir e continuar
recovery-key-pdf-download-error = Pedimos desculpa, mas ocorreu um problema ao transferir a sua chave de recuperação da conta.


button-passkey-signin = Iniciar sessão com chave-passe
button-passkey-signin-loading = A iniciar sessão com segurança…


dark-mode-toggle-light = Claro
dark-mode-toggle-dark = Escuro
dark-mode-toggle-system = Sistema
dark-mode-toggle-label = Alternar tema


datablock-download =
    .message = Transferido
datablock-copy =
    .message = Copiado
datablock-print =
    .message = Impresso


datablock-copy-success =
    { $count ->
        [one] Código copiado
       *[other] Códigos copiados
    }
datablock-download-success =
    { $count ->
        [one] Código transferido
       *[other] Códigos transferidos
    }
datablock-print-success =
    { $count ->
        [one] Código impresso
       *[other] Códigos impressos
    }


datablock-inline-copy =
    .message = Copiada


device-info-block-location-city-region-country = { $city }, { $region }, { $country } (estimado)
device-info-block-location-region-country = { $region }, { $country } (estimado)
device-info-block-location-city-country = { $city }, { $country } (estimado)
device-info-block-location-country = { $country } (estimado)
device-info-block-location-unknown = Localização desconhecida
device-info-browser-os = { $browserName } em { $genericOSName }
device-info-browser-device = { $browserName } em { $deviceName }
device-info-ip-address = Endereço de IP: { $ipAddress }


firefox-promo-banner-mobile-heading = Obtenha o { -brand-firefox } onde quer que esteja
firefox-promo-banner-mobile-description = Sincronize os seus separadores, marcadores, e palavras-passe entre os seus dispositivos. Adicionalmente, tudo permanece encriptado com segurança.
firefox-promo-banner-mobile-cta = Ligar um dispositivo
firefox-promo-banner-switch-heading = Rápido para mudar. Fácil de instalar.
firefox-promo-banner-switch-description = Ao mudar para { -brand-firefox }, pode trazer os seus marcadores, palavras-passe, histórico e muito mais, para que possa navegar sem perder o ritmo.
firefox-promo-banner-switch-cta = Mudar para { -brand-firefox }


footer-nav-label = Rodapé
footer-help-link = Ajuda
footer-preferences-button = Idioma e tema
footer-preferences-button-language = Idioma
footer-preferences-button-theme = Tema
footer-theme-legend = Tema


form-password-with-inline-criteria-signup-new-password-label =
    .label = Palavra-passe
form-password-with-inline-criteria-signup-confirm-password-label =
    .label = Repetir palavra-passe
form-password-with-inline-criteria-signup-submit-button = Criar conta
form-password-with-inline-criteria-reset-new-password =
    .label = Nova palavra-passe
form-password-with-inline-criteria-confirm-password =
    .label = Confirmar palavra-passe
form-password-with-inline-criteria-reset-submit-button = Criar nova palavra-passe
form-password-with-inline-criteria-old-password-label =
    .label = Palavra-passe antiga
form-password-with-inline-criteria-change-password-submit-button = Alterar palavra-passe
form-password-with-inline-criteria-set-password-new-password-label =
    .label = Palavra-passe
form-password-with-inline-criteria-set-password-confirm-password-label =
    .label = Repetir palavra-passe
form-password-with-inline-criteria-set-password-submit-button = Iniciar sincronização
form-password-with-inline-criteria-match-error = As palavras-passe não coincidem
form-password-with-inline-criteria-sr-too-short-message = A palavra-passe deve conter, pelo menos, 8 caracteres.
form-password-with-inline-criteria-sr-not-email-message = A palavra-passe não pode conter o seu endereço de e-mail.
form-password-with-inline-criteria-sr-not-common-message = A palavra-passe não pode ser uma palavra-passe habitualmente utilizada.
form-password-with-inline-criteria-sr-requirements-met = A palavra-passe introduzida respeita todos os requisitos de palavra-passe.
form-password-with-inline-criteria-sr-passwords-match = As palavras-passe introduzidas coincidem.


form-verify-code-default-error = Este campo é obrigatório


form-verify-totp-disabled-button-title-numeric = Introduza o código de { $codeLength } dígitos para continuar
form-verify-totp-disabled-button-title-alphanumeric = Introduza o código de { $codeLength } caracteres para continuar
get-data-trio-title-firefox = { -brand-firefox }
get-data-trio-title-firefox-recovery-key = Chave de recuperação da conta { -brand-firefox }
get-data-trio-title-backup-verification-codes = Códigos de autenticação de recuperação
get-data-trio-download-2 =
    .aria-label = Transferir
    .title = Transferir
get-data-trio-copy-2 =
    .aria-label = Copiar
    .title = Copiar
get-data-trio-print-2 =
    .aria-label = Imprimir
    .title = Imprimir


alert-icon-aria-label =
    .aria-label = Alerta
icon-attention-aria-label =
    .aria-label = Atenção
icon-warning-aria-label =
    .aria-label = Aviso
authenticator-app-aria-label =
    .aria-label = Aplicação de Autenticação
backup-codes-icon-aria-label-v2 =
    .aria-label = Códigos de autenticação de recuperação ativados
backup-codes-disabled-icon-aria-label-v2 =
    .aria-label = Códigos de autenticação de recuperação desativados
backup-recovery-sms-icon-aria-label =
    .aria-label = SMS de recuperação ativado
backup-recovery-sms-disabled-icon-aria-label =
    .aria-label = SMS de recuperação desativado
canadian-flag-icon-aria-label =
    .aria-label = Bandeira canadiana
checkmark-icon-aria-label =
    .aria-label = Verificado
checkmark-success-icon-aria-label =
    .aria-label = Sucesso
checkmark-enabled-icon-aria-label =
    .aria-label = Ativado
chevron-right-icon-aria-label =
    .aria-label = Chevron à direita
close-icon-aria-label =
    .aria-label = Fechar mensagem
code-icon-aria-label =
    .aria-label = Código
edit-icon-aria-label =
    .aria-label = Editar
error-icon-aria-label =
    .aria-label = Erro
info-icon-aria-label =
    .aria-label = Informação
usa-flag-icon-aria-label =
    .aria-label = Bandeira dos Estados Unidos
icon-loading-arrow-aria-label =
    .aria-label = A carregar
icon-passkey-aria-label =
    .aria-label = Chave-passe
hearts-broken-image-aria-label =
    .aria-label = Um computador e um telemóvel, e a imagem de um coração quebrado em cada um
hearts-verified-image-aria-label =
    .aria-label = Um computador, um telemóvel e um tablet, com um coração a pulsar em cada um
signin-recovery-code-image-description =
    .aria-label = Documento que contém texto oculto.
signin-totp-code-image-label =
    .aria-label = Um dispositivo com um código oculto de 6 dígitos.
security-shield-aria-label =
    .aria-label = Ilustração para representar uma chave de recuperação da conta.
recovery-key-image-aria-label =
    .aria-label = Ilustração para representar uma chave de recuperação da conta.
password-image-aria-label =
    .aria-label = Uma ilustração para representar a escrita de uma palavra-passe.
lightbulb-aria-label =
    .aria-label = Ilustração para representar a criação de uma dica de armazenamento.
email-code-image-aria-label =
    .aria-label = Imagem para representar um e-mail que contém um código.
recovery-phone-image-description =
    .aria-label = Dispositivo móvel que recebe um código por mensagem de texto.
recovery-phone-code-image-description =
    .aria-label = Código recebido num dispositivo móvel.
backup-recovery-phone-image-aria-label =
    .aria-label = Dispositivo móvel com capacidades de mensagem de texto SMS
backup-authentication-codes-image-aria-label =
    .aria-label = Ecrã de dispositivo com códigos
sync-clouds-image-aria-label =
    .aria-label = Nuvens com um ícone de sincronização
confetti-falling-image-aria-label =
    .aria-label = Animação de confetes a cair
vpn-welcome-image-aria-label =
    .aria-label = Janela { -brand-firefox } com um emblema circular que apresenta uma marca de verificação verde e “VPN,” a mostrar que a VPN está ativa.
sync-devices-image-aria-label =
    .aria-label = Uma janela de navegador de computador e um telemóvel, ambos a sincronizar, com a mascote { -brand-firefox } ao lado deles
firefox-wordmark-image-aria-label =
    .aria-label = Logótipo do { -brand-firefox }
password-success-image-aria-label =
    .aria-label = Imagem para representar uma alteração de palavra-passe com sucesso.


inline-recovery-key-setup-signed-in-firefox-2 = Está autenticado no { -brand-firefox }.
inline-recovery-key-setup-create-header = Proteja a sua conta
inline-recovery-key-setup-create-subheader = Tem um minuto para proteger os seus dados?
inline-recovery-key-setup-info = Crie uma chave da recuperação de conta para que possa restaurar os seus dados de navegação sincronizados se algum dia se esquecer da sua palavra-passe.
inline-recovery-key-setup-start-button = Criar chave de recuperação da conta
inline-recovery-key-setup-later-button = Fazer mais tarde


input-password-hide = Ocultar palavra-passe
input-password-show = Mostrar palavra-passe
input-password-hide-aria-2 = A sua palavra-passe está atualmente visível no ecrã.
input-password-show-aria-2 = A sua palavra-passe está atualmente oculta.
input-password-sr-only-now-visible = A sua palavra-passe está agora visível no ecrã.
input-password-sr-only-now-hidden = A sua palavra-passe está agora oculta.


input-phone-number-country-list-aria-label = Selecione o país
input-phone-number-enter-number = Inserir número de telefone
input-phone-number-country-united-states = Estados Unidos da América
input-phone-number-country-canada = Canadá


reset-pwd-link-damaged-header = A ligação de redefinição da palavra-passe está danificada
signin-link-damaged-header = Ligação de confirmação danificada
report-signin-link-damaged-header = Ligação danificada
report-signin-link-damaged-page-title = Reportar ligação danificada
reset-pwd-link-damaged-message = A ligação que clicou tem carateres em falta e pode ter sido corrompida pelo seu cliente de e-mail. Copie cuidadosamente o endereço e tente novamente.


link-expired-new-link-button = Receber nova ligação


remember-password-text = Memorizar a sua palavra-passe?
remember-password-passkey-text = Tem uma chave-passe ou lembra-se da sua palavra-passe?
remember-password-signin-link = Iniciar sessão


locale-toggle-select-label = Selecionar idioma
locale-toggle-browser-default = Predefinição do navegador
error-bad-request = Pedido inválido
error-bad-request-page-title = Pedido inválido


pair-unsupported-hint-heading = Concluir emparelhamento na aplicação
pair-unsupported-hint-step-close-page = Fechar esta página
pair-unsupported-hint-step-app-menu = Toque no <b>menu da aplicação</b>
pair-unsupported-hint-step-sign-in = <b>Inicie sessão</b>, depois digitalize o código
pair-unsupported-hint-learn-more-link = Saber mais


password-strength-long-instruction = Escolha uma palavra-passe forte que não tenha utilizado noutros sites. Certifique-se que cumpre os requisitos de segurança:
password-strength-short-instruction = Escolha uma palavra-passe forte:
password-strength-inline-min-length = Pelo menos 8 caracteres
password-strength-inline-not-email = Não é o seu endereço de e-mail
password-strength-inline-not-common = Não é uma palavra-passe habitualmente utilizada
password-strength-inline-confirmed-must-match = A confirmação corresponde à nova palavra-passe
password-strength-inline-passwords-match = As palavras-passe coincidem


promo-qr-mobile-heading = O seu telefone. As suas regras.
promo-qr-mobile-heading-treatment-a = Continue de onde ficou, onde quer que vá
promo-qr-mobile-heading-treatment-b = Os seus separadores e muito mais, prontos no seu telemóvel
promo-qr-mobile-heading-treatment-c = O navegador que confia, no seu telemóvel
promo-qr-mobile-heading-treatment-d = O mesmo { -brand-firefox }. Ecrã diferente.
promo-qr-mobile-heading-treatment-e = A sua privacidade não deve parar aqui
promo-qr-mobile-heading-treatment-f = Mantenha mais da sua navegação para si
promo-qr-mobile-heading-treatment-g = O seu telemóvel merece ter um pouco menos de distrações
promo-qr-mobile-heading-treatment-h = Tenha uma forma mais calma de navegar consigo
promo-qr-mobile-description-v2 = Digitalize para transferir a app para telemóvel
promo-qr-mobile-qr-alt =
    .alt = Código QR para transferir a aplicação móvel { -brand-firefox }. Posicione a câmara do seu telemóvel no canto inferior direito do seu ecrã para o digitalizar.


account-recovery-notification-cta = Criar
account-recovery-notification-header-value = Não perca os seus dados se se esquecer da sua palavra-passe
account-recovery-notification-header-description = Crie uma chave de recuperação da conta para restaurar os seus dados de navegação sincronizados caso se esqueça da sua palavra-passe.
recovery-phone-promo-cta = Adicionar telefone de recuperação
recovery-phone-promo-heading = Adicione uma proteção adicional à sua conta, com um telefone de recuperação
recovery-phone-promo-description = Agora pode iniciar sessão com uma palavra-passe de utilização única enviada por SMS se não conseguir usar a sua app de autenticação de dois passos.
recovery-phone-promo-info-link = Saber mais acerca da recuperação e risco de troca de SIM
promo-banner-dismiss-button =
    .aria-label = Dispensar banner


ready-complete-set-up-instruction = Complete a configuração ao introduzir a sua nova palavra-passe nos seus outros dispositivos { -brand-firefox }.
manage-your-account-button = Gerir a sua conta
ready-use-service = Está pronto(a) para utilizar { $serviceName }
ready-use-service-default = Agora está pronto para utilizar as definições da conta
ready-account-ready = A sua conta está pronta!
ready-continue = Continuar
sign-in-complete-header = Início de sessão confirmado
sign-up-complete-header = Conta confirmada
primary-email-verified-header = E-mail primário confirmado
sign-in-complete-page-title = Início de sessão confirmado
sign-up-complete-page-title = Conta confirmada
primary-email-verified-page-title = E-mail primário confirmado


flow-recovery-key-download-storage-ideas-heading-v2 = Locais para guardar a sua chave:
flow-recovery-key-download-storage-ideas-folder-v2 = Pasta num dispositivo seguro
flow-recovery-key-download-storage-ideas-cloud = Armazenamento de confiança na nuvem
flow-recovery-key-download-storage-ideas-print-v2 = Cópia física impressa
flow-recovery-key-download-storage-ideas-pwd-manager = Gestor de palavras-passe


flow-recovery-key-hint-header-v2 = Adicione uma dica para ajudar a encontrar a sua chave
flow-recovery-key-hint-message-v3 = Esta dica deveria ajudar a lembrar onde guardou a sua chave de recuperação da conta. Nós podemos mostrar a mesma durante a redefinição da palavra-passe para recuperar os seus dados.
flow-recovery-key-hint-input-v2 =
    .label = Digite uma dica (opcional)
flow-recovery-key-hint-cta-text = Terminar
flow-recovery-key-hint-char-limit-error = A dica deve conter menos de 255 carateres.
flow-recovery-key-hint-unsafe-char-error = A dica não pode conter carateres Unicode inseguros. É permitido apenas letras, números, sinais de pontuação e símbolos.


password-reset-warning-icon = Aviso
password-reset-chevron-expanded = Colapsar aviso
password-reset-chevron-collapsed = Expandir aviso
password-reset-warning-review-sign-in-options = Rever as opções de início de sessão para manter os dados do navegador
password-reset-warning-have-key = Tem uma chave de recuperação da conta?
password-reset-warning-use-key-link-v2 = Use-o para repor a sua palavra-passe e manter os seus dados do navegador
password-reset-warning-signed-in-device = Ainda com sessão iniciada noutro dispositivo?
password-reset-warning-signed-in-device-description = Os dados do seu navegador podem estar disponíveis. Redefina a sua palavra-passe, depois inicie sessão nesse dispositivo para restaurar e sincronizar os seus dados.
password-reset-warning-restore-data-link = Saiba como restaurar os dados do navegador a partir de um dispositivo autenticado
password-reset-warning-new-device = Está a usar um dispositivo novo mas não pode aceder aos seus antigos?
password-reset-warning-new-device-description = Depois de repor a sua palavra-passe, os dados encriptados do navegador nos servidores { -brand-firefox } não estarão disponíveis neste dispositivo.


alert-bar-close-message = Fechar mensagem


avatar-your-avatar =
    .alt = O seu avatar
avatar-default-avatar =
    .alt = Avatar predefinido


bento-menu-title-3 = Produtos da { -brand-mozilla }
bento-menu-tagline = Mais produtos da { -brand-mozilla } que protegem a sua privacidade
bento-menu-vpn-2 = { -product-mozilla-vpn }
bento-menu-monitor-3 = { -product-mozilla-monitor }
bento-menu-firefox-relay-2 = { -product-firefox-relay }
bento-menu-firefox-desktop = Navegador { -brand-firefox } para computador
bento-menu-firefox-mobile = Navegador { -brand-firefox } para dispositivos móveis
bento-menu-made-by-mozilla = Criado pela { -brand-mozilla }


connect-another-fx-mobile = Obtenha o { -brand-firefox } para telemóvel ou tablet
connect-another-find-fx-mobile-2 = Encontre o { -brand-firefox } na { -google-play } e na { -app-store }.
connect-another-play-store-image-2 =
    .alt = Transfira o { -brand-firefox } da { -google-play }
connect-another-app-store-image-3 =
    .alt = Transfira o { -brand-firefox } na { -app-store }


cs-heading = Serviços associados
cs-description = Tudo que o que está a utilizar e a que está ligado.
cs-cannot-refresh =
    Pedimos desculpa, mas acorreu um erro ao atualizar a lista 
    de serviços associados.
cs-cannot-disconnect = Cliente não encontrado, não foi possível desassociar
cs-logged-out-2 = Desligado de { $service }
cs-refresh-button =
    .title = Atualizar serviços associados
cs-connect-device-button = Ligar um dispositivo
cs-missing-device-help = Itens em falta ou duplicados?
cs-disconnect-sync-heading = Desassociar do Sync


cs-disconnect-sync-content-3 = Os seus dados de navegação irão manter-se em <span>{ $device }</span>, mas deixarão de ser mais sincronizados com a sua conta.
cs-disconnect-sync-reason-3 = Qual é o principal motivo para desassociar <span>{ $device }</span>?


cs-disconnect-sync-opt-prefix = O dispositivo está:
cs-disconnect-sync-opt-suspicious = Suspeito
cs-disconnect-sync-opt-lost = Perdido ou roubado
cs-disconnect-sync-opt-old = Antigo ou substituído
cs-disconnect-sync-opt-duplicate = Duplicado
cs-disconnect-sync-opt-not-say = Prefiro não dizer


cs-disconnect-advice-confirm = OK, percebi
cs-disconnect-lost-advice-heading = Dispositivo perdido ou roubado desassociado
cs-disconnect-lost-advice-content-3 = Porque o seu dispositivo foi perdido ou roubado, para manter a sua informação segura, deveria alterar a sua palavra-passe do { -product-mozilla-account } nas suas definições da conta. Também deveria procurar por informação do fabricante do seu dispositivo sobre como eliminar os seus dados remotamente.
cs-disconnect-suspicious-advice-heading = Dispositivo suspeito desassociado
cs-disconnect-suspicious-advice-content-2 = Se o dispositivo desassociado é, de facto, suspeito, para manter a sua informação segura, deveria alterar a sua palavra-passe do { -product-mozilla-account } nas suas definições da conta. Também deveria alterar quaisquer outras palavras-passe que guardou no { -brand-firefox }, digitando about:logins na barra de endereço.
cs-sign-out-button = Terminar sessão


cs-scope-firefox-vpn = VPN integrada do { -brand-firefox }


dc-heading = Recolha e utilização de dados
dc-subheader-moz-accounts = { -product-mozilla-accounts }
dc-subheader-ff-browser = Navegador { -brand-firefox }
dc-subheader-content-2 = Permitir que as { -product-mozilla-accounts } enviem dados técnicos e de interação para a { -brand-mozilla }.
dc-subheader-ff-content = Para rever ou atualizar as definições dos seus dados técnicos e de interação no navegador { -brand-firefox }, abra as configurações do { -brand-firefox } e aceda a Privacidade e Segurança.
dc-opt-out-success-2 = Desativação bem sucedida. As { -product-mozilla-accounts } não irão enviar dados técnicos ou de interação para a { -brand-mozilla }.
dc-opt-in-success-2 = Obrigado! Partilhar estes dados ajuda-nos a melhorar as { -product-mozilla-accounts }.
dc-opt-in-out-error-2 = Pedimos desculpa, mas ocorreu um problema ao alterar a sua preferência de recolha de dados
dc-learn-more = Saber mais


dc-subheader-synced-data = Dados sincronizados
dc-synced-data-content = Apagar os dados sincronizados armazenados nos servidores da { -brand-mozilla }. Isto não irá apagar automaticamente os dados nos seus dispositivos ou desativar a sincronização. Para gerir o que é sincronizado neste dispositivo, <accountSettingsLink>aceda a Conta e sincronize</accountSettingsLink> nas Definições do { -brand-firefox }.
dc-synced-data-delete-button = Apagar dados sincronizados
drop-down-menu-title-2 = Menu { -product-mozilla-account }
drop-down-menu-signed-in-as-v2 = Sessão iniciada como
drop-down-menu-sign-out = Terminar sessão
drop-down-menu-sign-out-error-2 = Pedimos desculpa, mas ocorreu um problema ao terminar a sua sessão


flow-container-back = Voltar


delete-sync-data-step-1 = Passo 1 de 2
delete-sync-data-confirm-pwd-heading = Reinsira a sua palavra-passe para segurança
delete-sync-data-confirm-pwd-input-label = Insira a sua palavra-passe
delete-sync-data-confirm-pwd-submit-button = Continuar


delete-sync-data-step-2 = Passo 2 de 2
delete-sync-data-heading = Apagar dados sincronizados?
delete-sync-data-content = Isto apaga os seus dados sincronizados dos servidores da { -brand-mozilla }, não dos seus dispositivos. Se a sincronização estiver ativada, os dados voltarão a ser sincronizados com os servidores da { -brand-mozilla }. A sincronização continuará em todos os dispositivos onde tenha sessão iniciada.
delete-sync-data-this-device = { $deviceName } (este dispositivo)
delete-sync-data-unknown-device = Dispositivo desconhecido
delete-sync-data-sign-out-heading = Terminar sessão para parar a sincronização de dados
delete-sync-data-sign-out-badge = Terminar sessão
delete-sync-data-cancel = Cancelar
delete-sync-data-delete = Apagar
delete-sync-data-delete-and-sign-out = Apagar e terminar sessão


flow-recovery-key-confirm-pwd-heading-v2 = Reinsira a sua palavra-passe para segurança
flow-recovery-key-confirm-pwd-input-label = Insira a sua palavra-passe
flow-recovery-key-confirm-pwd-submit-button = Criar uma chave de recuperação da conta
flow-recovery-key-confirm-pwd-submit-button-change-key = Criar nova chave de recuperação da conta


flow-recovery-key-download-heading-v2 = Chave de recuperação da conta criada – Transfira e armazene a mesma agora
flow-recovery-key-download-info-v2 = Esta chave permite-lhe recuperar os seus dados caso se esqueça da sua palavra-passe. Transfira e guarde a mesma agora, num lugar que se lembre – não poderá voltar a esta página mais tarde.
flow-recovery-key-download-next-link-v2 = Continuar sem transferir


flow-recovery-key-success-alert = Chave de recuperação da conta criada


flow-recovery-key-info-header = Criar uma chave de recuperação de conta no caso de se esquecer da sua palavra-passe
flow-recovery-key-info-header-change-key = Alterar a sua chave de recuperação de conta
flow-recovery-key-info-shield-bullet-point-v2 = Nós encriptamos os dados de navegação – palavras-passe, marcadores, entre outros. É ótimo para a privacidade, mas pode perder os seus dados se se esquecer da sua palavra-passe.
flow-recovery-key-info-key-bullet-point-v2 = É por isto que criar uma chave de recuperação da conta é tão importante – pode utilizá-la para restaurar os seus dados.
flow-recovery-key-info-cta-text-v3 = Começar
flow-recovery-key-info-cancel-link = Cancelar


flow-setup-2fa-qr-heading = Ligar à sua aplicação de autenticação
flow-setup-2a-qr-instruction = <strong>Passo 1:</strong> Leia este código QR com qualquer app de autenticação, como o Duo ou o Google Authenticator.
flow-setup-2fa-qr-alt-text =
    .alt = Código QR para configurar a autenticação em dois passos. Leia-o, ou selecione “Não consegue ler o QR?” para obter uma chave secreta de configuração.
flow-setup-2fa-cant-scan-qr-button = Não consegue ler o código QR?
flow-setup-2fa-manual-key-heading = Introduzir código manualmente
flow-setup-2fa-manual-key-instruction = <strong>Passo 1:</strong> Insira este código na sua aplicação de autenticação preferida.
flow-setup-2fa-scan-qr-instead-button = Em alternativa, ler o código QR?
flow-setup-2fa-more-info-link = Saber mais sobre aplicações de autenticação
flow-setup-2fa-button = Continuar
flow-setup-2fa-step-2-instruction = <strong>Passo 2:</strong> insira o código da sua aplicação de autenticação.
flow-setup-2fa-input-label = Inserir código de 6 dígitos
flow-setup-2fa-code-error = Código inválido ou expirado. Verifique a sua aplicação de autenticação e tente novamente.


flow-setup-2fa-backup-choice-heading = Escolha um método de recuperação
flow-setup-2fa-backup-choice-description = Isto permite que inicie sessão se não conseguir aceder ao seu dispositivo móvel ou aplicação de autenticação.
flow-setup-2fa-backup-choice-phone-title = Telefone de recuperação
flow-setup-2fa-backup-choice-phone-badge = Mais fácil
flow-setup-2fa-backup-choice-phone-info = Obter um código de recuperação através de mensagem de texto. Atualmente disponível nos EUA e Canadá.
flow-setup-2fa-backup-choice-code-title = Códigos de autenticação
flow-setup-2fa-backup-choice-code-badge = Mais seguro
flow-setup-2fa-backup-choice-code-info = Crie e guarde códigos de autenticação de uso único.
flow-setup-2fa-backup-choice-learn-more-link = Saber mais sobre recuperação e risco de troca de SIM


flow-setup-2fa-backup-code-confirm-heading = Insira o código de autenticação de recuperação
flow-setup-2fa-backup-code-confirm-confirm-saved = Confirme que guardou os seus códigos ao introduzir um. Sem estes códigos, poderá não conseguir iniciar sessão se não tiver a sua aplicação de autenticação.
flow-setup-2fa-backup-code-confirm-code-input = Insera código de 10 caracteres
flow-setup-2fa-backup-code-confirm-button-finish = Concluir


flow-setup-2fa-backup-code-dl-heading = Guardar códigos de autenticação de recuperação
flow-setup-2fa-backup-code-dl-save-these-codes = Mantenha-os num local de que se lembre. Se não tem acesso à sua aplicação de autenticação precisará de introduzir um para iniciar sessão.
flow-setup-2fa-backup-code-dl-button-continue = Continuar


flow-setup-2fa-inline-complete-success-banner = Autenticação de dois passos ativada
flow-setup-2fa-inline-complete-success-banner-description = Para proteger todos os dispositivos ligados, deve terminar sessão em todos os locais onde utiliza esta conta, e depois voltar a iniciar sessão com a sua nova autenticação em dois passos.
flow-setup-2fa-inline-complete-backup-code = Códigos de autenticação de recuperação
flow-setup-2fa-inline-complete-backup-phone = Telefone de recuperação
flow-setup-2fa-inline-complete-backup-code-info =
    { $count ->
        [one] { $count } código restante
       *[other] { $count } códigos restantes
    }
flow-setup-2fa-inline-complete-backup-code-description = Este é o método de recuperação mais seguro se não conseguir iniciar sessão com o seu dispositivo móvel ou aplicação de autenticação.
flow-setup-2fa-inline-complete-backup-phone-description = Este é o método de recuperação mais fácil se não conseguir iniciar sessão com a sua aplicação de autenticação.
flow-setup-2fa-inline-complete-learn-more-link = Como isto protege a sua conta
flow-setup-2fa-inline-complete-continue-button = Continuar para { $serviceName }
flow-setup-2fa-prompt-heading = Configurar autenticação de dois passos
flow-setup-2fa-prompt-description = O { $serviceName } requer que configure a autenticação de dois passos para manter a sua conta segura.
flow-setup-2fa-prompt-passkey-success-banner = Sessão iniciada com sucesso através da chave-passe
flow-setup-2fa-prompt-passkey-description = O { $serviceName } também requer autenticação de dois passos para a sua { -product-mozilla-account }. Depois da configuração, deixará de precisar da mesma quando iniciar sessão com uma chave-passe.
flow-setup-2fa-prompt-use-authenticator-apps = Pode utilizar qualquer uma <authenticationAppsLink>destas aplicações de autenticação</authenticationAppsLink> para continuar.
flow-setup-2fa-prompt-continue-button = Continuar


flow-setup-phone-confirm-code-heading = Inserir código de confirmação
flow-setup-phone-confirm-code-instruction = Foi enviado um código de seis dígitos para <span>{ $phoneNumber }</span> por mensagem de texto. Este código expira após 5 minutos.
flow-setup-phone-confirm-code-input-label = Inserir código de 6 dígitos
flow-setup-phone-confirm-code-button = Confirmar
flow-setup-phone-confirm-code-expired = Código expirado?
flow-setup-phone-confirm-code-resend-code-button = Reenviar código
flow-setup-phone-confirm-code-resend-code-success = Código enviado
flow-setup-phone-confirm-code-success-message-v2 = Telefone de recuperação adicionado
flow-change-phone-confirm-code-success-message = Telefone de recuperação alterado
flow-setup-phone-submit-number-heading = Verifique o seu número de telefone
flow-setup-phone-verify-number-instruction = Irá receber uma mensagem de texto da { -brand-mozilla } com um código para confirmar o seu número. Não partilhe este código com ninguém.
flow-setup-phone-submit-number-info-message-v2 = O telefone de recuperação está disponível apenas nos Estados Unidos e Canadá. Não se recomenda a utilização de números VoIP e máscaras de telefónicas.
flow-setup-phone-submit-number-legal = Ao fornecer o seu número, concorda que o armazenemos para que possamos enviar mensagens de texto apenas para a verificação da conta. Podem ser aplicadas taxas de mensagens e de dados.
flow-setup-phone-submit-number-button = Enviar código


header-menu-open = Fechar menu
header-menu-closed = Menu de navegação do site
header-back-to-top-link =
    .title = Ir para o topo
header-back-to-settings-link =
    .title = Voltar para as definições da { -product-mozilla-account }
header-title-2 = { -product-mozilla-account }
header-help = Ajuda


la-heading = Contas associadas
la-description = Autorizou o acesso às seguintes contas.
la-unlink-button = Desassociar
la-unlink-account-button = Desassociar
la-set-password-button = Definir palavra-passe
la-unlink-heading = Desassociar de uma conta de terceiros
la-unlink-content-3 = Tem certeza que deseja desassociar a sua conta? Desassociar a sua conta não termina sessão automaticamente dos seus Serviços Associados. Para fazer isto precisará de terminar sessão manualmente da secção Serviços Associados.
la-unlink-content-4 = Antes de desassociar a sua conta, deve definir uma palavra-passe. Sem a mesma, não tem como iniciar a sessão depois de desassociar a sua conta.
nav-linked-accounts = { la-heading }


modal-close-title = Fechar
modal-cancel-button = Cancelar
modal-default-confirm-button = Confirmar


modal-mfa-protected-title = Inserir código de confirmação
modal-mfa-protected-subtitle = Ajude-nos a ter a certeza que é você a alterar as informações da sua conta
modal-mfa-protected-instruction =
    { $expirationTime ->
        [one] Digite o código que foi enviado para <email>{ $email }</email> dentro de { $expirationTime } minuto.
       *[other] Digite o código que foi enviado para <email>{ $email }</email> dentro de { $expirationTime } minutos.
    }
modal-mfa-protected-input-label = Inserir código de 6 dígitos
modal-mfa-protected-cancel-button = Cancelar
modal-mfa-protected-confirm-button = Confirmar
modal-mfa-protected-code-expired = Código expirado?
modal-mfa-protected-resend-code-link = Enviar novo código por e-mail.
modal-mfa-protected-clock-skew-error = O relógio do seu dispositivo está errado. Corrija a data e hora do seu dispositivo, e depois tente novamente.


mvs-verify-your-email-2 = Confirmar o seu endereço de correio eletrónico
mvs-enter-verification-code-2 = Introduza o seu código de confirmação
mvs-enter-verification-code-desc-2 = Por favor, insira o código de confirmação que foi enviado para <email>{ $email }</email> dentro de 5 minutos.
msv-cancel-button = Cancelar
msv-submit-button-2 = Confirmar


nav-settings = Definições
nav-profile = Perfil
nav-security = Segurança
nav-connected-services = Serviços associados
nav-data-collection = Recolha e utilização de dados
nav-paid-subs = Subscrições pagas
nav-email-prefs = Preferências de E-mail


page-2fa-change-title = Alterar autenticação de dois passos
page-2fa-change-success = A autenticação de dois passos foi atualizada
page-2fa-change-success-additional-message = Para proteger todos os seus dispositivos associados, deve terminar sessão em todos os lugares em que estiver a usar esta conta, e depois inicie sessão novamente usando a sua nova autenticação de dois passos.
page-2fa-change-totpinfo-error = Ocorreu um erro ao substituir a sua aplicação de autenticação de dois passos. Tente novamente mais tarde.
page-2fa-change-qr-instruction = <strong>Passo 1:</strong> Digitalize este código QR utilizando qualquer aplicação de autenticação, como o Duo ou o Google Authenticator. Isto cria uma nova ligação, quaisquer ligações antigas deixarão de funcionar.


tfa-backup-codes-page-title = Códigos de autenticação de recuperação
tfa-replace-code-error-3 = Ocorreu um problema ao substituir os seus códigos de autenticação de recuperação
tfa-create-code-error = Ocorreu um problema ao criar os seus códigos de autenticação de recuperação
tfa-replace-code-success-alert-4 = Códigos de autenticação de recuperação atualizados
tfa-create-code-success-alert = Códigos de autenticação de recuperação criados
tfa-replace-code-download-description = Mantenha-os num local de que se lembre. Os seus códigos antigos serão substituídos depois de concluir o próximo passo.
tfa-replace-code-confirm-description = Confirme que guardou os seus códigos ao introduzir um. Os seus códigos de autenticação de recuperação antigos serão desativados assim que este passo for concluído.
tfa-incorrect-recovery-code-1 = Código de autenticação de recuperação incorreto


page-2fa-setup-title = Autenticação de dois passos
page-2fa-setup-totpinfo-error = Ocorreu um erro ao configurar a autenticação de dois passos. Tente novamente mais tarde.
page-2fa-setup-incorrect-backup-code-error = Esse código não está correto. Tente novamente.
page-2fa-setup-success = A autenticação de dois passos foi ativada
page-2fa-setup-success-additional-message = Para proteger todos os seus dispositivos ligados, deve terminar sessão em todos os lugares em que estiver a usar esta conta, e depois iniciar sessão novamente utilizando a autenticação de dois passos.


avatar-page-title =
    .title = Foto de perfil
avatar-page-add-photo = Adicionar foto
avatar-page-add-photo-button =
    .title = { avatar-page-add-photo }
avatar-page-take-photo = Tirar foto
avatar-page-take-photo-button =
    .title = { avatar-page-take-photo }
avatar-page-remove-photo = Remover foto
avatar-page-remove-photo-button =
    .title = { avatar-page-remove-photo }
avatar-page-retake-photo = Tirar foto novamente
avatar-page-cancel-button = Cancelar
avatar-page-save-button = Guardar
avatar-page-saving-button = A guardar…
avatar-page-zoom-out-button =
    .title = Reduzir
avatar-page-zoom-in-button =
    .title = Ampliar
avatar-page-rotate-button =
    .title = Rodar
avatar-page-camera-error = Não foi possível iniciar a câmara
avatar-page-new-avatar =
    .alt = nova imagem de perfil
avatar-page-file-upload-error-3 = Ocorreu um problema ao enviar a sua foto de perfil
avatar-page-delete-error-3 = Ocorreu um problema ao eliminar a sua foto de perfil.
avatar-page-image-too-large-error-2 = O tamanho do ficheiro de imagem é muito grande para ser carregado


pw-change-header =
    .title = Alterar palavra-passe
pw-8-chars = Pelo menos 8 caracteres
pw-not-email = Não é o seu endereço de e-mail
pw-change-must-match = Confirmação que a nova palavra-passe corresponde
pw-commonly-used = Não é uma palavra-passe comummente utilizada
pw-tips = Fique seguro — não reutilize palavras-passe. Veja mais dicas para <linkExternal>criar palavras-passe fortes</linkExternal>.
pw-change-cancel-button = Cancelar
pw-change-save-button = Guardar
pw-change-forgot-password-link = Esqueceu-se da palavra-passe?
pw-change-current-password =
    .label = Introduza a palavra-passe atual
pw-change-new-password =
    .label = Insira a nova palavra-passe
pw-change-confirm-password =
    .label = Confirme a nova palavra-passe
pw-change-success-alert-2 = Palavra-passe atualizada


pw-create-header =
    .title = Criar palavra-passe
pw-create-success-alert-2 = Palavra-passe definida
pw-create-error-2 = Pedimos desculpa, mas ocorreu um problema ao definir a sua palavra-passe


delete-account-header =
    .title = Eliminar conta
delete-account-step-1-2 = Passo 1 de 2
delete-account-step-2-2 = Passo 2 de 2
delete-account-confirm-title-4 = Pode ter ligado a sua { -product-mozilla-account } a um ou mais dos seguintes produtos ou serviços da { -brand-mozilla } que o mantêm seguro e produtivo na Internet:
delete-account-product-mozilla-account = { -product-mozilla-account }
delete-account-product-mozilla-vpn = { -product-mozilla-vpn }
delete-account-product-mdn-plus = { -product-mdn-plus }
delete-account-product-mozilla-hubs = { -product-mozilla-hubs }
delete-account-product-mozilla-monitor = { -product-mozilla-monitor }
delete-account-product-firefox-relay = { -product-firefox-relay }
delete-account-product-firefox-sync = A sincronizar os dados do { -brand-firefox }
delete-account-product-firefox-addons = Complementos do { -brand-firefox }
delete-account-acknowledge = Por favor, note que, ao eliminar a sua conta:
delete-account-chk-box-1-v4 =
    .label = Quaisquer subscrições pagas que tenha serão canceladas
delete-account-chk-box-2 =
    .label = Poderá perder informações e funcionalidades guardadas dentro dos produtos da { -brand-mozilla }
delete-account-chk-box-3 =
    .label = A reativação com este e-mail poderá não restaurar a sua informação guardada
delete-account-chk-box-4 =
    .label = Quaisquer extensões e temas que tenha publicado em addons.mozilla.org serão eliminados
delete-account-continue-button = Continuar
delete-account-delete-button-passwordless = Apagar conta
delete-account-password-input =
    .label = Inserir palavra-passe
delete-account-cancel-button = Cancelar
delete-account-delete-button-2 = Eliminar


delete-sync-data-page-title = Apagar dados sincronizados
delete-sync-data-back-button-title = Voltar para as definições
delete-sync-data-success = Os seus dados sincronizados foram apagados dos servidores da { -brand-mozilla }.
delete-sync-data-success-still-signed-in = Os seus dados sincronizados foram apagados dos servidores da { -brand-mozilla }. Os dados voltarão a ser sincronizados onde quer que ainda tenha sessão iniciada.
delete-sync-data-error = Não conseguimos apagar os seus dados sincronizados dos servidores de { -brand-mozilla }. Tente novamente mais tarde.
delete-sync-data-sign-out-error = Os seus dados sincronizados foram apagados dos servidores de { -brand-mozilla }. Não conseguimos terminar sessão em alguns dispositivos. Tente novamente mais tarde.


display-name-page-title =
    .title = Nome de apresentação
display-name-input =
    .label = Insira o nome de apresentação
submit-display-name = Guardar
cancel-display-name = Cancelar
display-name-update-error-2 = Houve um problema ao atualizar o seu nome de apresentação
display-name-success-alert-2 = Nome de apresentação atualizado


page-passkey-add-creating-heading = A criar a chave-passe…
page-passkey-add-follow-prompts = Siga as instruções no seu dispositivo.
page-passkey-add-cancel = Cancelar


page-passkey-add-success = Chave-passe criada
page-passkey-add-error-system-v2 = Ocorreu um problema ao criar a sua chave-passe. Tente novamente mais tarde.


recent-activity-title = Atividade Recente da Conta
recent-activity-show-more-button = Mostrar mais
recent-activity-account-create-v2 = Conta criada
recent-activity-account-disable-v2 = Conta desativada
recent-activity-account-enable-v2 = Conta ativada
recent-activity-account-login-v2 = Início de sessão iniciado
recent-activity-account-reset-v2 = Reposição de palavra-passe iniciada
recent-activity-emails-clearBounces-v2 = Rejeições de e-mail removidas
recent-activity-account-login-failure = Tentativa falhada de início de sessão na conta
recent-activity-account-two-factor-added = Autenticação de dois fatores ativada
recent-activity-account-two-factor-requested = Solicitada autenticação de dois fatores
recent-activity-account-two-factor-failure = Falha na autenticação de dois fatores
recent-activity-account-two-factor-success = Autenticação de dois fatores bem sucedida
recent-activity-account-two-factor-removed = Autenticação de dois fatores removida
recent-activity-account-password-reset-requested = A conta solicitou a redefinição da palavra-passe
recent-activity-account-password-reset-success = Palavra-passe da conta reposta com sucesso
recent-activity-account-recovery-key-added = Chave de recuperação de conta ativada
recent-activity-account-recovery-key-verification-failure = Falha na verificação da chave de recuperação de conta
recent-activity-account-recovery-key-verification-success = Chave de recuperação de conta verificada com sucesso
recent-activity-account-recovery-key-removed = Chave de recuperação de conta removida
recent-activity-account-password-added = Nova palavra-passe adicionada
recent-activity-account-password-changed = Palavra-passe alterada
recent-activity-account-secondary-email-added = Endereço de e-mail secundário adicionado
recent-activity-account-secondary-email-removed = Endereço de e-mail secundário removido
recent-activity-account-emails-swapped = E-mails primários e secundários trocados
recent-activity-session-destroy = Sessão terminada
recent-activity-account-recovery-phone-send-code = Código de telefone de recuperação enviado
recent-activity-account-recovery-phone-setup-complete = Configuração de telefone de recuperação concluída
recent-activity-account-recovery-phone-signin-complete = Início de sessão com o telefone de recuperação concluído
recent-activity-account-recovery-phone-signin-failed = A autenticação com o telefone de recuperação falhou
recent-activity-account-recovery-phone-removed = Telefone de recuperação removido
recent-activity-account-recovery-codes-replaced = Códigos de recuperação substituídos
recent-activity-account-recovery-codes-created = Códigos de recuperação criados
recent-activity-account-recovery-codes-signin-complete = Início de sessão com códigos de recuperação concluídos
recent-activity-password-reset-otp-sent = Código de confirmação de reposição de palavra-passe enviado
recent-activity-password-reset-otp-verified = Código de confirmação da reposição da palavra-passe verificado
recent-activity-must-reset-password = Reposição de palavra-passe requerida
recent-activity-account-recovery-phone-replace-complete = Telefone de recuperação substituído
recent-activity-account-recovery-phone-replace-failure = A substituição do telefone de recuperação falhou
recent-activity-account-two-factor-replace-success = Autenticação de dois passos substituída
recent-activity-account-two-factor-replace-failure = Falha na substituição da autenticação de dois passos
recent-activity-account-recovery-phone-setup-failed = A configuração do telefone de recuperação falhou
recent-activity-account-recovery-phone-reset-password-complete = Reposição da palavra-passe através do telefone de recuperação concluída
recent-activity-account-recovery-phone-reset-password-failed = Falha na reposição da palavra-passe através do telefone de recuperação
recent-activity-account-mfa-otp-sent = Solicitada uma autorização para alterar a conta
recent-activity-account-mfa-otp-verified = Alteração de conta autorizada
recent-activity-account-mfa-otp-failed = A autorização para alterar a conta falhou
recent-activity-account-passkey-registration-success = Chave-passe adicionada
recent-activity-account-passkey-registration-failure = O registo da chave-passe falhou
recent-activity-account-passkey-removed = Chave-passe removida
recent-activity-account-passkey-authentication-success = Início de sessão com chave-passe concluído
recent-activity-account-passkey-authentication-failure = Início de sessão com chave-passe falhou
recent-activity-account-passwordless-login-otp-sent = Código de início de sessão sem palavra-passe enviado
recent-activity-account-passwordless-login-otp-failed = O código de início de sessão sem palavra-passe falhou
recent-activity-account-passwordless-login-otp-verified = Código de início de sessão sem palavra-passe verificado
recent-activity-account-passwordless-registration-complete = Registo de conta sem palavra-passe concluído
recent-activity-account-recovery-codes-set = Códigos de recuperação definidos
recent-activity-account-passkey-wrap-created = Chave-passe ativada para sincronização
recent-activity-account-passkey-wrap-creation-failure = A configuração da sincronização com a chave-passe falhou
recent-activity-account-passkey-wrap-deleted = Removido acesso da chave-passe à sincronização
recent-activity-account-passkey-wrap-deletion-failure = Falha na remoção do acesso da chave-passe à sincronização
recent-activity-account-passkey-wrap-invalidated = Acesso à sincronização da chave-passe removido após a reposição da palavra-passe
recent-activity-unknown = Outra atividade da conta


recovery-key-create-page-title = Chave de Recuperação da Conta
recovery-key-create-back-button-title = Voltar para as definições


recovery-phone-remove-header = Remover número de telefone de recuperação
settings-recovery-phone-remove-info = Isto irá remover <strong>{ $formattedFullPhoneNumber }</strong> como o seu telefone de recuperação.
settings-recovery-phone-remove-recommend = Recomendamos que mantenha este método porque é mais fácil do que guardar códigos de autenticação de recuperação.
settings-recovery-phone-remove-recovery-methods = Caso o elimine, assegure-se de que ainda possui os seus códigos de autenticação de reserva guardados. <linkExternal>Comparar métodos de recuperação</linkExternal>
settings-recovery-phone-remove-button = Remover número de telefone
settings-recovery-phone-remove-cancel = Cancelar
settings-recovery-phone-remove-success = Telefone de recuperação removido


page-setup-recovery-phone-heading = Adicionar telefone de recuperação
page-change-recovery-phone = Alterar telefone de recuperação
page-setup-recovery-phone-back-button-title = Voltar para as definições
page-setup-recovery-phone-step2-back-button-title = Alterar número de telefone


add-secondary-email-step-1 = Passo 1 de 2
add-secondary-email-error-2 = Ocorreu um problema ao criar este e-mail
add-secondary-email-page-title =
    .title = E-mail secundário
add-secondary-email-enter-address =
    .label = Inserir endereço de e-mail
add-secondary-email-cancel-button = Cancelar
add-secondary-email-save-button = Guardar
add-secondary-email-mask = As máscaras de e-mail não podem ser utilizadas como um e-mail secundário


add-secondary-email-step-2 = Passo 2 de 2
verify-secondary-email-page-title =
    .title = E-mail secundário
verify-secondary-email-verification-code-2 =
    .label = Insira o seu código de confirmação
verify-secondary-email-cancel-button = Cancelar
verify-secondary-email-verify-button-2 = Confirmar
verify-secondary-email-please-enter-code-2 = Por favor, insira nos próximos 5 minutos o código de confirmação que foi enviado para <strong>{ $email }</strong>.
verify-secondary-email-success-alert-2 = { $email } adicionado com sucesso
verify-secondary-email-resend-code-button = Reenviar código de confirmação


delete-account-link = Eliminar conta
inactive-update-status-success-alert = Sessão iniciada com sucesso. A sua { -product-mozilla-account } e os respetivos dados vão manter-se ativos.


product-promo-monitor =
    .alt = { -product-mozilla-monitor }
product-promo-monitor-description-v2 = Descubra onde a sua informação privada está exposta e assuma o controlo
product-promo-monitor-cta = Obter verificação gratuita
product-promo-vpn =
    .alt = { -product-mozilla-vpn }
product-promo-vpn-description = Descubra uma camada adicional de navegação anónima e proteção.
product-promo-vpn-cta = Obter { -product-mozilla-vpn-short }


profile-heading = Perfil
profile-picture =
    .header = Imagem
profile-display-name =
    .header = Nome de apresentação
profile-primary-email =
    .header = E-mail primário


progress-bar-aria-label-v2 = Passo { $currentStep } de { $numberOfSteps }.


security-heading = Segurança
security-password =
    .header = Palavra-passe
security-password-created-date = Criado em { $date }
security-not-set = Não definida
security-action-create = Criar
security-set-password = Defina uma palavra-passe para sincronizar e usar determinados recursos de segurança da conta.
security-recent-activity-link = Ver a atividade recente da conta
signout-sync-header = Sessão expirada
signout-sync-session-expired = Desculpe, algo correu mal. Por favor, termine a sessão no menu do navegador e tente novamente.
signout-sync-page-title = A sessão expirou


tfa-row-backup-codes-title = Códigos de autenticação de recuperação
tfa-row-backup-codes-not-available = Não existem códigos disponíveis
tfa-row-backup-codes-available-v2 =
    { $numCodesAvailable ->
        [one] { $numCodesAvailable } código remanescente
       *[other] { $numCodesAvailable } códigos remanescentes
    }
tfa-row-backup-codes-get-new-cta-v2 = Criar novos códigos
tfa-row-backup-codes-add-cta = Adicionar
tfa-row-backup-codes-description-2 = Este é o método de recuperação mais seguro se não puder utilizar o seu dispositivo móvel ou a aplicação de autenticação.
tfa-row-backup-phone-title-v2 = Telefone de recuperação
tfa-row-backup-phone-not-available-v2 = Nenhum número de telefone adicionado
tfa-row-backup-phone-change-cta = Alterar
tfa-row-backup-phone-add-cta = Adicionar
tfa-row-backup-phone-delete-button = Remover
tfa-row-backup-phone-delete-title-v2 = Remover telefone de recuperação
tfa-row-backup-phone-delete-restriction-v2 = Se quiser remover o seu telefone de recuperação, adicione códigos de autenticação de recuperação ou desative primeiro a autenticação de dois passos para evitar que fique sem acesso à sua conta.
tfa-row-backup-phone-description-v2 = Este é o método de recuperação mais fácil, se não conseguir utilizar a sua aplicação de autenticação.
tfa-row-backup-phone-sim-swap-risk-link = Saber mais sobre o risco de troca de SIM
passkey-sub-row-created-date = Criado: { $createdDate }
passkey-sub-row-last-used-date = Última utilização: { $lastUsedDate }
passkey-sub-row-delete-title = Apagar chave-passe
passkey-sub-row-delete-label = Apagar { $nickname }
passkey-sub-row-remove-button = Remover
passkey-delete-modal-heading = Apagar a sua chave-passe?
passkey-delete-modal-content-v3 = Esta chave-passe será removida da sua conta. Terá de iniciar sessão com uma palavra-passe, outra chave-passe, ou uma conta associada.
passkey-delete-modal-cancel-button = Cancelar
passkey-delete-modal-confirm-button = Apagar chave-passe
passkey-delete-success = Chave-passe apagada
passkey-delete-error = Ocorreu um problema ao apagar a sua chave-passe. Tente novamente dentro de alguns minutos.
passkey-sub-row-rename-title = Renomear chave-passe
passkey-sub-row-rename-label = Renomear { $nickname }
passkey-rename-modal-heading = Renomear chave-passe
passkey-rename-modal-description = Digite um novo nome para esta chave-passe.
passkey-rename-input-label = Nome da chave-passe
passkey-rename-save-button = Guardar
passkey-rename-cancel-button = Cancelar
passkey-rename-error-empty = Digite um nome para esta chave-passe
passkey-rename-error-too-long = O nome deve conter menos de 256 caracteres.
passkey-rename-error-invalid = Apenas letras, números, sinais de pontuação e símbolos são permitidos.
passkey-rename-error-duplicate = Já existe uma chave-passe com este nome
passkey-rename-success = Chave-passe renomeada
passkey-rename-error = Ocorreu um problema ao renomear a sua chave-passe. Tente novamente dentro de alguns minutos.


switch-turn-off = Desligar
switch-turn-on = Ligar
switch-submitting = A submeter…
switch-is-on = ligado
switch-is-off = desligado


row-defaults-action-add = Adicionar
row-defaults-action-change = Alterar
row-defaults-action-disable = Desativar
row-defaults-status = Nenhum


passkey-row-header = Chaves-passe
passkey-row-enabled = Ativado
passkey-row-not-set = Não definida
passkey-row-action-create = Criar
passkey-row-action-create-label = Criar chave-passe
passkey-row-description = Torne o início de sessão mais fácil e mais seguro ao utilizar o seu telefone ou outro dispositivo suportado para aceder à sua conta.
passkey-row-info-link-2 = Saber mais
passkey-row-max-limit-banner =
    { $count ->
        [one] Usou todas as { $count } chaves-passe. Apague uma chave-passe para criar uma nova.
       *[other] Usou todas as { $count } chaves-passe. Apague uma chave-passe para criar uma nova.
    }
passkey-row-max-limit-disabled-reason = Atingiu o número máximo de chaves-passe.


rk-header-1 = Chave de recuperação da conta
rk-enabled = Ativada
rk-not-set = Não definida
rk-action-create = Criar
rk-action-change-button = Alterar
rk-action-remove = Remover
rk-key-removed-2 = Chave de recuperação de conta removida
rk-cannot-remove-key = Não foi possível remover a sua chave de recuperação de conta.
rk-refresh-key-1 = Recarregar chave de recuperação da conta
rk-content-explain = Restaurar os seus dados quando se esquecer da sua palavra-passe.
rk-cannot-verify-session-4 = Desculpe, mas ocorreu um problema ao confirmar a sua sessão
rk-remove-modal-heading-1 = Remover a chave de recuperação da conta?
rk-remove-modal-content-1 =
    Na eventualidade de redefinir a sua palavra-passe, não conseguirá
    utilizar a sua chave de recuperação para aceder aos seus dados. Não pode anular esta ação.
rk-remove-error-2 = Não foi possível remover a sua chave de recuperação da conta
unit-row-recovery-key-delete-icon-button-title = Eliminar a chave de recuperação da conta


se-heading = E-mail secundário
    .header = E-mail secundário
se-cannot-refresh-email = Pedimos desculpa, mas ocorreu um problema ao atualizar esse e-mail.
se-cannot-resend-code-3 = Desculpe, ocorreu um problema ao reenviar o código de confirmação
se-set-primary-successful-2 = { $email } é agora o seu e-mail principal
se-set-primary-error-2 = Pedimos desculpa, mas ocorreu um problema ao alterar o seu e-mail principal
se-delete-email-successful-2 = { $email } eliminado com sucesso
se-delete-email-error-2 = Pedimos desculpa, mas ocorreu um problema ao eliminar este e-mail
se-verify-session-3 = Precisa de confirmar a sua sessão atual para realizar esta ação
se-verify-session-error-3 = Desculpe, mas ocorreu um problema ao confirmar a sua sessão
se-remove-email =
    .title = Remover e-mail
se-refresh-email =
    .title = Atualizar e-mail
se-unverified-2 = não confirmado
se-resend-code-2 =
    Confirmação necessária. <button>Reenvie o código de confirmação</button> 
    se não estiver na sua caixa de entrada ou na pasta de correio não-solicitado.
se-make-primary = Tornar principal
se-default-content = Aceda à sua conta se não conseguir iniciar sessão no seu e-mail principal.
se-content-note-1 =
    Nota: um e-mail secundário não irá restaurar os seus dados — irá 
    precisar de uma <a>chave de recuperação</a> para isso.
se-secondary-email-none = Nenhum


tfa-row-header = Autenticação de dois fatores
tfa-row-enabled = Ativado
tfa-row-disabled-status = Desativada
tfa-row-action-add = Adicionar
tfa-row-action-disable = Desativar
tfa-row-action-change = Alterar
tfa-row-button-refresh =
    .title = Atualizar a autenticação de dois fatores
tfa-row-cannot-refresh =
    Pedimos desculpa, mas ocorreu um problema ao atualizar 
    a autenticação de dois fatores.
tfa-row-enabled-description = A sua conta está protegida por uma autenticação em dois passos. Irá precisar de inserir um código de utilização única da sua aplicação de autenticação ao iniciar sessão na sua { -product-mozilla-account }.
tfa-row-enabled-info-link = Como isto protege a sua conta
tfa-row-disabled-description-v2 = Ajude a proteger a sua conta utilizando uma aplicação de autenticação de terceiros como um segundo passo para iniciar sessão.
tfa-row-cannot-verify-session-4 = Desculpe, mas ocorreu um problema ao confirmar a sua sessão
tfa-row-disable-modal-heading = Desativar a autenticação de dois fatores?
tfa-row-disable-modal-confirm = Desativar
tfa-row-disable-modal-explain-1 = Não poderá anular esta ação. Tem também a opção de <linkExternal>substituir os seus códigos de autenticação de recuperação</linkExternal>.
tfa-row-disabled-2 = Autenticação de dois fatores desativada
tfa-row-cannot-disable-2 = Não foi possível desativar a autenticação de dois fatores
tfa-row-verify-session-info = Precisa de confirmar a sua sessão atual para configurar a autenticação de dois passos


terms-privacy-agreement-intro-3 = Ao continuar, concorda com o seguinte:
terms-privacy-agreement-customized-terms = { $serviceName }: <termsLink>Termos do Serviço</termsLink> e <privacyLink>Aviso de Privacidade</privacyLink>
terms-privacy-agreement-mozilla-2 = { -product-mozilla-accounts(capitalization: "uppercase") }: <mozillaAccountsTos>Termos do Serviço</mozillaAccountsTos> e <mozillaAccountsPrivacy>Informação de Privacidade</mozillaAccountsPrivacy>
terms-privacy-agreement-default-2 = Ao continuar, concorda com os <mozillaAccountsTos>Termos do Serviço</mozillaAccountsTos> e com a <mozillaAccountsPrivacy>Informação de Privacidade</mozillaAccountsPrivacy>.


third-party-auth-options-or = Ou
continue-with-google-button = Continue com { -brand-google }
continue-with-apple-button = Continue com { -brand-apple }


auth-error-102 = Conta desconhecida
auth-error-103 = Palavra-passe incorreta
auth-error-105-2 = Código de confirmação inválido
auth-error-110 = Código inválido
auth-error-114-generic = Tentou demasiadas vezes. Por favor, tente novamente mais tarde.
auth-error-114 = Tentou demasiadas vezes. Tente novamente { $retryAfter }.
auth-error-125 = O pedido foi bloqueado por questões de segurança
auth-error-129-2 = Introduziu um número de telefone inválido. Por favor verifique-o e tente novamente.
auth-error-138-2 = Sessão não confirmada
auth-error-139 = O e-mail secundário tem de ser diferente do e-mail da sua conta
auth-error-144 = Este e-mail está reservado por outra conta. Tente novamente mais tarde ou utilize um endereço de e-mail diferente.
auth-error-155 = Código TOTP não encontrado
auth-error-156 = Código de autenticação de recuperação não encontrado
auth-error-159 = Chave de recuperação da conta inválida
auth-error-183-2 = Código de confirmação inválido ou expirado
auth-error-202 = Funcionalidade não ativada
auth-error-203 = Sistema indisponível, tente mais tarde
auth-error-206 = Não foi possível criar a palavra-passe: a palavra-passe já foi definida
auth-error-214 = O número de telefone de recuperação já existe
auth-error-215 = O número de telefone de recuperação não existe
auth-error-216 = Limite de mensagens de texto atingido
auth-error-218 = Não foi possível remover o telefone de recuperação. Códigos de autenticação de recuperação em falta.
auth-error-219 = Este número de telefone foi registado com demasiadas contas. Por favor, tente um número diferente.
auth-error-224 = Chave-passe não encontrada
auth-error-225 = Chave-passe já registada
auth-error-226 = Limite de chaves-passe atingido
auth-error-227 = Falha na autenticação da chave-passe
auth-error-228 = O registo da chave-passe falhou
auth-error-233 = Para criar uma chave-passe, configure um bloqueio de ecrã, PIN, impressão digital, ou reconhecimento facial no seu dispositivo ou chave de segurança. Depois tente novamente.
auth-error-238 = Falha no desafio da chave-passe
auth-error-239 = Desculpe, não conseguimos apagar a sua conta. Por favor tente novamente, ou contacte o suporte se o problema persistir.
auth-error-240 = Esta conta foi desativada
auth-error-999 = Erro inesperado
auth-error-1001 = Tentativa de início de sessão cancelada
auth-error-1002 = A sessão expirou. Inicie sessão para continuar.
auth-error-1003 = O armazenamento local ou os cookies ainda estão desativados
auth-error-1008 = A sua nova palavra-passe tem de ser diferente
auth-error-1010 = Palavra-passe válida necessária
auth-error-1011 = É necessário um e-mail válido
auth-error-1018 = A sua mensagem de confirmação foi devolvida. Enganou-se ao digitar o e-mail?
auth-error-1020 = E-mail mal digitado? firefox.com não é um serviço de e-mail válido
auth-error-1031 = Deve inserir a sua idade para se registar
auth-error-1032 = Deve inserir uma idade válida para se registar
auth-error-1054 = Código de autenticação de dois passos inválido
auth-error-1056 = Código de autenticação de recuperação inválido
auth-error-1062 = Redirecionamento inválido
auth-error-1064 = E-mail mal digitado? { $domain } não é um serviço de e-mail válido
auth-error-1066 = Não podem ser utilizadas máscaras de e-mail para criar uma conta.
auth-error-1067 = E-mail mal digitado?
recovery-phone-number-ending-digits = Número que termina em { $lastFourPhoneNumber }
oauth-error-1000 = Ocorreu um erro. Feche este separador e tente novamente.


passkey-registration-error-not-allowed = A configuração da chave-passe falhou ou está indisponível. Tente novamente ou escolha outro método.
passkey-registration-error-not-allowed-existing = A configuração da chave-passe não está disponível com este dispositivo. Ou o dispositivo já está registado ou o processo de configuração foi cancelado.
passkey-registration-error-timeout = A configuração da chave-passe foi cancelada. Tente novamente.
passkey-registration-canceled-v2 = A configuração da chave-passe expirou ou foi cancelada.
passkey-registration-canceled-link = Saber mais
passkey-registration-error-not-supported-v2 = O seu navegador ou dispositivo não suporta chaves-passe.
passkey-registration-error-not-supported-link = Saber mais
passkey-registration-error-could-not-complete = Não foi possível concluir a configuração da chave-passe. Experimente um método ou dispositivo diferente.
passkey-registration-error-could-not-complete-link = Saber mais
passkey-registration-error-security = Não podem ser configuradas chaves-passe nesta página. Use o site seguro e tente novamente.
passkey-registration-error-invalid-state = Esta chave-passe já está registada. Use-a para iniciar sessão ou adicionar uma chave-passe diferente.
passkey-registration-error-not-readable = Não conseguimos aceder ao autenticador. Tente novamente ou escolha outro método.
passkey-registration-error-constraint = A configuração por chave-passe não está disponível com este dispositivo. Tente outro método ou dispositivo.
passkey-registration-error-unexpected = A configuração da chave-passe falhou. Tente novamente ou escolha outro método.
passkey-authentication-trouble-heading = Não foi possível iniciar sessão com uma chave-passe
passkey-authentication-trouble-description = Tente novamente ou utilize outra opção de início de sessão.
passkey-authentication-trouble-link = Como utilizar chaves-passe
passkey-authentication-error-not-allowed = A autenticação com a chave-passe falhou ou está indisponível. Tente novamente ou escolha outro método.
passkey-authentication-error-not-allowed-existing = A configuração por chave-passe não está disponível com este dispositivo. Por favor tente novamente ou escolha outro método.
passkey-authentication-error-timeout = O pedido de chave-passe expirou. Por favor tente novamente.
passkey-authentication-error-timeout-v2 = O início de sessão com chave-passe expirou. Tente novamente.
passkey-authentication-error-not-supported-v2 = O seu navegador ou dispositivo não suporta chaves-passe.
passkey-authentication-error-security = Não podem ser utilizadas chaves-passe nesta página. Verifique se está no site seguro correto e tente novamente.
passkey-authentication-error-invalid-state = Algo não correu bem com a sua chave-passe. Tente novamente ou utilize outro método de início de sessão.
passkey-authentication-error-not-readable = Não conseguimos aceder ao autenticador. Tente novamente ou utilize outro método de início de sessão.
passkey-authentication-error-unexpected = Algo correu mal. Tente novamente ou escolha outro método de início de sessão.
passkey-authentication-error-not-found = Chave-passe não reconhecida. Use outro método de início de sessão.


connect-another-device-signed-in-header = Está autenticado com o { -brand-firefox }
connect-another-device-email-confirmed-banner = E-mail confirmado
connect-another-device-signin-confirmed-banner = Início de sessão confirmado
connect-another-device-signin-to-complete-message = Inicie a sessão neste { -brand-firefox } para concluir a configuração
connect-another-device-signin-link = Iniciar a sessão
connect-another-device-still-adding-devices-message = Ainda a adicionar dispositivos? Inicie sessão no { -brand-firefox } noutro dispositivo para concluir a configuração
connect-another-device-signin-another-device-to-complete-message = Inicie sessão no { -brand-firefox } noutro dispositivo para concluir a configuração
connect-another-device-get-data-on-another-device-message = Pretende ter os seus separadores, marcadores e as palavras-passe noutro dispositivo?
connect-another-device-cad-link = Ligar outro dispositivo
connect-another-device-not-now-link = Agora não
connect-another-device-android-complete-setup-message = Inicie a sessão no { -brand-firefox } para Android para concluir a configuração
connect-another-device-ios-complete-setup-message = Inicie sessão no { -brand-firefox } para iOS para concluir a configuração
connect-another-device-page-title = Ligar outro dispositivo


cookies-disabled-header = O armazenamento local e os cookies são obrigatórios
cookies-disabled-enable-prompt-2 = Por favor, ative os cookies e armazenamento local no seu navegador para aceder à sua { -product-mozilla-account }. Ao fazê-lo irá ativar funcionalidades tais a memória entre sessões.
cookies-disabled-button-try-again = Tentar novamente
cookies-disabled-learn-more = Saber mais
cookies-disabled-page-title = Cookies e armazenamento local requeridos


index-page-title = Iniciar sessão ou criar uma conta
index-header = Introduza o seu email
index-sync-header = Continuar para a sua { -product-mozilla-account }
index-sync-subheader = Sincronize as suas palavras-passe, separadores, marcadores e muito mais, em qualquer sítio que utilize o { -brand-firefox }.
index-relay-header = Criar uma máscara de e-mail
index-relay-subheader = Por favor, forneça o endereço de e-mail para o qual deseja encaminhar as mensagens do seu e-mail mascarado.
index-subheader-with-servicename = Continuar para { $serviceName }
index-subheader-default = Continuar para as definições da conta
index-cta = Criar conta ou iniciar sessão
index-account-info = Uma { -product-mozilla-account } também desbloqueia o acesso a mais produtos de proteção de privacidade da { -brand-mozilla }.
index-email-input =
    .label = Introduza o seu email
index-account-delete-success = Conta eliminada com sucesso
index-delete-sync-data-success = Os seus dados sincronizados foram apagados dos servidores da { -brand-mozilla }.
index-delete-sync-data-success-still-signed-in = Os seus dados sincronizados foram apagados dos servidores da { -brand-mozilla }. Os dados voltarão a ser sincronizados onde quer que ainda tenha sessão iniciada.
index-email-bounced = A sua mensagem de confirmação foi devolvida. Digitou mal o e-mail?


inline-passwordless-sync-setup-page-title = Saltar a palavra-passe da próxima vez?
inline-passwordless-sync-setup-success-banner-v2 = Tem sessão iniciada, e a sincronização está ligada
inline-passwordless-sync-setup-heading = Saltar a palavra-passe da próxima vez?
inline-passwordless-sync-setup-description = Use esta chave-passe para iniciar sessão mais rapidamente.
inline-passwordless-sync-setup-enable-button = Ativar chave-passe
inline-passwordless-sync-setup-enabling = A ativar…
inline-passwordless-sync-setup-not-now-button = Agora não
inline-passwordless-sync-setup-success-alert-v2 = Esta chave-passe está ativada para iniciar sessão e sincronizar dados
inline-passwordless-sync-setup-error-cancelled = A confirmação da palavra-chave não foi concluída
inline-passwordless-sync-setup-error-cancelled-description = Confirme com a sua palavra-chave para saltar a palavra-passe da próxima vez.
inline-passwordless-sync-setup-error-generic-v2 = Não conseguimos ativar esta chave-passe para o início de sessão de sincronização. Irá precisar da sua palavra-passe da próxima vez.


inline-recovery-key-setup-create-error = Ups! Não conseguimos criar a sua chave de recuperação da conta. Por favor, tente novamente mais tarde.
inline-recovery-key-setup-recovery-created = Chave de recuperação da conta criada
inline-recovery-key-setup-download-header = Proteja a sua conta
inline-recovery-key-setup-download-subheader = Transferir e guardar agora
inline-recovery-key-setup-download-info = Guarde esta chave num sítio onde se lembre — não irá conseguir regressar a esta página mais tarde.
inline-recovery-key-setup-hint-header = Recomendação de segurança
inline-recovery-key-setup-create-page-title = Criar uma chave de recuperação da conta
inline-recovery-key-setup-download-page-title = Transferir a sua chave de recuperação da conta
inline-recovery-key-setup-hint-page-title = Adicionar uma dica da chave de recuperação
inline-recovery-setup-choice-page-title = Escolha um método de recuperação
inline-recovery-setup-download-codes-page-title = Guarde os seus códigos de segurança
inline-recovery-setup-confirm-code-page-title = Confirmar um código de segurança
inline-recovery-setup-phone-number-page-title = Adicionar um telefone de recuperação
inline-recovery-setup-phone-code-page-title = Confirmar o seu telefone de recuperação
inline-recovery-setup-complete-page-title = Autenticação de dois passos ativada


inline-totp-setup-cancel-setup-button = Cancelar configuração
inline-totp-setup-continue-button = Continuar
inline-totp-setup-add-security-link = Adicione uma camada de segurança à sua conta ao requerer códigos de autenticação de uma das <authenticationAppsLink>aplicações de autenticação</authenticationAppsLink>.
inline-totp-setup-enable-two-step-authentication-default-header-2 = Ative a autenticação de dois fatores <span>para continuar para as definições da conta</span>
inline-totp-setup-enable-two-step-authentication-custom-header-2 = Ative a autenticação de dois fatores <span>para continuar para { $serviceName }</span>
inline-totp-setup-ready-button = Pronto
inline-totp-setup-show-qr-custom-service-header-2 = Digitalize o código de autenticação <span>para continuar para { $serviceName }</span>
inline-totp-setup-no-qr-custom-service-header-2 = Introduza o código manualmente <span>para continuar para { $serviceName }</span>
inline-totp-setup-show-qr-default-service-header-2 = Digite o código de autenticação <span>para continuar para as definições da conta</span>
inline-totp-setup-no-qr-default-service-header-2 = Insira o código manualmente <span>para continuar para as definições da conta</span>
inline-totp-setup-enter-key-or-use-qr-instructions = Digite esta chave secreta na sua aplicação de autenticação. <toggleToQRButton>Alternativamente digitalizar código QR?</toggleToQRButton>
inline-totp-setup-use-qr-or-enter-key-instructions = Digitalize o código QR na sua aplicação de autenticação e depois introduza o código de autenticação que esta lhe fornecer. <toggleToManualModeButton>Não consegue digitalizar o código?</toggleToManualModeButton>
inline-totp-setup-on-completion-description = Depois de concluído, esta começará a gerar os códigos de autenticação para você introduzir.
inline-totp-setup-security-code-placeholder = Código de autenticação
inline-totp-setup-code-required-error = Código de autenticação obrigatório
tfa-qr-code-alt =
    Utilize o código { $code } para configurar a autenticação de dois fatores nas 
    aplicações suportadas.
inline-totp-setup-page-title = Autenticação de dois passos
inline-totp-setup-intro-page-title = Configurar autenticação de dois passos
inline-totp-setup-enrol-page-title = Ligar a sua aplicação de autenticação


page-not-found-heading = Página não encontrada
page-not-found-description = A página que solicitou não foi encontrada. Fomos notificados e iremos corrigir todas as ligações que possam estar quebradas.
page-not-found-home-button = Início
page-not-found-page-title = Página não encontrada


pair-auth-allow-heading-text = Acabou de iniciar a sessão no { -brand-firefox }?
pair-auth-allow-confirm-button = Sim, aprovar dispositivo
pair-auth-allow-refuse-device-link = Se não foi você, <a>altere a sua palavra-passe</a>
pair-auth-allow-page-title = Aprovar início de sessão no { -brand-firefox }


pair-auth-complete-heading = Dispositivo ligado
pair-auth-complete-now-syncing-device-text = Agora está a sincronizar com: { $deviceFamily } em { $deviceOS }
pair-auth-complete-sync-benefits-text = Agora pode aceder aos seus separadores abertos, palavras-passe e marcadores em todos os seus dispositivos.
pair-auth-complete-see-tabs-button = Ver separadores dos dispositivos sincronizados
pair-auth-complete-manage-devices-link = Gerir dispositivos


pair-auth-complete-send-tab-heading = Está pronto para enviar alguns separadores
pair-auth-complete-send-tab-device-connected = O { $deviceFamily } para { $deviceOS } está ligado.
pair-auth-complete-send-tab-benefits = Sinta-se livre para enviar instantaneamente separadores abertos, palavras-passe, e marcadores entre dispositivos.
pair-auth-complete-page-title = Dispositivo ligado
pair-auth-complete-send-tab-page-title = Pronto para enviar separadores


auth-totp-heading-w-default-service = Insira o código de autenticação <span>para continuar para as definições da conta</span>
auth-totp-heading-w-custom-service = Introduza o código de autenticação <span>para continuar para { $serviceName }</span>
auth-totp-instruction = Abra a sua aplicação de autenticação e introduza o código de autenticação fornecido.
auth-totp-input-label = Inserir código de 6 dígitos
auth-totp-confirm-button = Confirmar
auth-totp-code-required-error = Código de autenticação obrigatório
auth-totp-page-title = Emparelhar com autenticação de dois passos


pair-wait-for-supp-heading-text = A aprovação agora é obrigatória <span>do seu outro dispositivo</span>
pair-wait-for-supp-page-title = Aprove no seu outro dispositivo


pair-failure-header-v2 = O emparelhamento do dispositivo falhou
pair-failure-message-v2 = Não foi possível concluir a configuração. Por favor inicie sessão com o seu e-mail.
pair-failure-try-again-link = Tentar novamente
pair-failure-page-title = O emparelhamento do dispositivo falhou


pair-sync-header = Sincronizar o { -brand-firefox } no seu telemóvel ou tablet
pair-cad-header-v2 = Ligar outro dispositivo
pair-already-have-firefox-paragraph = Já tem o { -brand-firefox } num telefone ou tablet?
pair-sync-your-device-button = Sincronizar o seu dispositivo
pair-or-download-subheader = Ou transferir
pair-scan-to-download-message = Digitalize para transferir o { -brand-firefox } para um dispositivo móvel, ou envie para si mesmo uma <linkExternal>ligação de transferência</linkExternal>.
pair-not-now-button = Agora não
pair-take-your-data-message = Leve os seus separadores, marcadores e palavras-passe para qualquer sítio onde utilize o { -brand-firefox }.
pair-get-started-button = Começar
pair-qr-code-aria-label = Código QR


pair-choice-subheader = Sincronize a sua experiência { -brand-firefox }
pair-choice-description = Veja as suas palavras-passe guardadas, separadores, histórico de navegação e muito mais — em todos os seus dispositivos.
pair-choice-header-send-tab = Transfira ou abra o { -brand-firefox } no dispositivo para onde deseja enviar separadores
pair-choice-legend = Selecione uma opção para continuar:
pair-choice-has-mobile-title = Já tenho o { -brand-firefox } para telemóvel
pair-choice-has-mobile-description = Comece a sua sincronização agora se já tem o { -brand-firefox } no seu dispositivo móvel.
pair-choice-needs-mobile-title = Não tenho o { -brand-firefox } para telemóvel
pair-choice-needs-mobile-description = Transfira o { -brand-firefox } para o seu dispositivo móvel, depois inicie a sua sincronização.
pair-choice-continue-button = Continuar
pair-signed-in-successfully = Sessão iniciada com sucesso!
pair-account-created-now-syncing = Criada conta. Está agora a sincronizar.
pair-password-created-now-syncing = Palavra-passe criada. Está agora a sincronizar.


pair-download-subheader = Transferir o { -brand-firefox } para telemóvel
pair-download-description = Para sincronizar o { -brand-firefox } no seu telefone ou tablet, primeiro precisa de transferir o { -brand-firefox } para telemóvel. Eis como:
pair-download-step-scan-qr = <b>Passo { $stepNumber }</b>: Transfira o { -brand-firefox } ao digitalizar este código QR com a câmara do seu dispositivo móvel:
pair-download-step-continue-sync = <b>Passo { $stepNumber }</b>: Selecione “Continuar para sincronizar” para sincronizar a sua experiência { -brand-firefox } no seu dispositivo móvel.
pair-continue-to-sync-button = Continuar para sincronizar
pair-choice-page-title = Ligar outro dispositivo
pair-choice-send-tab-page-title = Enviar separadores para outro dispositivo
pair-download-page-title = Transferir o { -brand-firefox } para telemóvel


pair-success-header-2 = Dispositivo ligado
pair-success-message-2 = O emparelhamento foi bem-sucedido.
pair-success-tab-close-message = Este separador será fechado automaticamente pelo { -brand-firefox }.
pair-success-page-title = Dispositivo ligado


pair-supp-allow-heading-text = Confirme o emparelhamento <span>para { $email }</span>
pair-supp-allow-confirm-button = Confirmar emparelhamento
pair-supp-allow-cancel-link = Cancelar
pair-supp-allow-page-title = Confirmar emparelhamento


pair-wait-for-auth-heading-text = A aprovação agora é necessária <span>do seu outro dispositivo</span>
pair-wait-for-auth-page-title = Aprove no seu outro dispositivo


pair-unsupported-header = Emparelhar usando uma aplicação
pair-unsupported-message = Utilizou a câmara do sistema? Deve emparelhar a partir de uma aplicação { -brand-firefox }.
pair-unsupported-oops-header = Oops! Parece que não está a usar o { -brand-firefox }.
pair-unsupported-switch-to-firefox = Mude para o { -brand-firefox } e abra esta página para ligar outro dispositivo.
pair-unsupported-oops-mobile = Oops! Parece que não está a usar o { -brand-firefox }.
pair-unsupported-connecting-mobile-header-v2 = A ligar o seu dispositivo móvel à sua { -product-mozilla-account }
pair-unsupported-connecting-mobile-instructions-v2 = Abra o { -brand-firefox } no seu computador, visite <b>firefox.com/pair</b>, e siga as instruções no ecrã para ligar o seu dispositivo móvel.
pair-unsupported-learn-more-link-v2 = Saber mais
pair-unsupported-desktop-firefox-fallback-header-v2 = Oops! Algo correu mal.
pair-unsupported-desktop-firefox-fallback-message-v2 = Por favor feche este separador e tente novamente.
pair-unsupported-desktop-non-firefox-page-title = { -brand-firefox } requerido
pair-unsupported-system-camera-page-title = Emparelhar usando uma aplicação
pair-unsupported-mobile-page-title = Ligue o seu dispositivo móvel
pair-unsupported-desktop-firefox-fallback-page-title = Algo correu mal


pair2-authority-approve-sign-in-heading = Aprovar início de sessão?
pair2-authority-approve-sign-in-confirm-button = Sim, aprovar início de sessão
pair2-authority-approve-sign-in-change-password = Não é você? <changePassword>Altere a sua palavra-passe</changePassword>
pair2-authority-approve-sign-in-page-title = Aprovar início de sessão


pair2-authority-continue-on-mobile-heading = Continue no seu dispositivo móvel
pair2-authority-continue-on-mobile-description = Siga os passos no seu telefone ou tablet.
pair2-authority-continue-on-mobile-cancel-button = Cancelar
pair2-authority-continue-on-mobile-page-title = Continue no seu dispositivo móvel


pair2-authority-download-firefox-heading = Abrir o { -brand-firefox } para sincronizar
pair2-authority-download-firefox-instruction-v2 = Para configurar a sincronização entre dispositivos, abra o { -brand-firefox } neste dispositivo e visite <b>firefox.com/pair</b>.
pair2-authority-download-firefox-cta = Transferir { -brand-firefox }
pair2-authority-download-firefox-page-title = Abrir o { -brand-firefox } para sincronizar


pair2-authority-scan-qr-heading = Digitalize para ligar o seu dispositivo móvel
pair2-authority-scan-qr-instruction = Digitalize o código QR com o seu telemóvel ou tablet para sincronizar os seus { -brand-firefox } marcadores, separadores, e muito mais.
pair2-authority-scan-qr-code-aria-label = Código QR para ligar o seu dispositivo móvel
pair2-authority-scan-qr-other-ways-link = Outras formas de iniciar sessão
pair2-authority-scan-qr-skip-button = Saltar por agora
pair2-authority-scan-qr-page-title = Digitalize para ligar o seu dispositivo móvel


pair2-authority-sync-success-heading-v2 = O seu dispositivo está ligado
pair2-authority-sync-success-description-v2 = A sincronização está em curso. Pode demorar algum tempo para os seus dados sincronizados aparecerem. Sinta-se à vontade para continuar a navegar.
pair2-authority-sync-success-sync-settings-button-v2 = Gerir definições de sincronização
pair2-authority-sync-success-page-title = Dispositivo ligado


pair2-authority-timeout-and-cancel-timeout-heading = Ainda quer ligar um dispositivo?
pair2-authority-timeout-and-cancel-timeout-description = Parece que expirámos. Tente novamente se ainda quiser ligar o seu dispositivo móvel e sincronizar os seus dados do { -brand-firefox }.
pair2-authority-timeout-and-cancel-cancelled-heading = Cancelado
pair2-authority-timeout-and-cancel-canceled-description = Se mudar de ideias ou quiser ligar um dispositivo diferente, tente novamente.
pair2-authority-timeout-and-cancel-try-again-button = Tentar novamente
pair2-authority-timeout-and-cancel-sync-settings-button = Definições de sincronização
pair2-authority-timeout-and-cancel-timeout-page-title = A ligação expirou
pair2-authority-timeout-and-cancel-cancelled-page-title = Emparelhamento cancelado


pair2-supplicant-approve-sign-in-heading = Um último passo para sincronizar
pair2-supplicant-approve-sign-in-instruction = Aprove o início de sessão no seu computador.
pair2-supplicant-approve-sign-in-cancel-button = Cancelar
pair2-supplicant-approve-sign-in-page-title = Um último passo para sincronizar


pair2-supplicant-connect-this-device-heading = Ligar este dispositivo à sua conta?
pair2-supplicant-connect-this-device-connect-button = Ligar
pair2-supplicant-connect-this-device-cancel-button = Cancelar
pair2-supplicant-connect-this-device-page-title = Ligar este dispositivo


pair2-supplicant-download-firefox-heading-v2 = Abrir o { -brand-firefox } neste dispositivo
pair2-supplicant-download-firefox-description-v2 = Transfira o { -brand-firefox } para sincronizar marcadores, histórico, e muito mais entre dispositivos.
pair2-supplicant-download-firefox-continue-button = Continuar no { -brand-firefox }
pair2-supplicant-download-firefox-opening-button = A abrir { -brand-firefox }…
pair2-supplicant-download-firefox-download-button = Transferir o { -brand-firefox }
pair2-supplicant-download-firefox-have-firefox-button = Eu já tenho o { -brand-firefox }
pair2-supplicant-download-firefox-learn-more-link = Saber mais
pair2-supplicant-download-firefox-page-title = Abrir o { -brand-firefox } neste dispositivo


pair2-supplicant-connect-hint-page-title = Concluir emparelhamento na aplicação


pair2-supplicant-ready-to-scan-heading = Para ligar um dispositivo
pair2-supplicant-ready-to-scan-instruction = No seu computador, abra o { -brand-firefox } e aceda a <b>firefox.com/pair</b>, e siga as instruções no ecrã para ligar este dispositivo móvel.
pair2-supplicant-ready-to-scan-learn-more-link = Saber mais
pair2-supplicant-ready-to-scan-page-title = Pronto para digitalizar


pair2-supplicant-sync-success-heading = O seu dispositivo está ligado
pair2-supplicant-sync-success-description-v2 = A sincronização está em curso. Pode demorar algum tempo para os seus dados sincronizados aparecerem. Sinta-se à vontade para continuar a navegar.
pair2-supplicant-sync-success-page-title = Dispositivo ligado


pair2-supplicant-timeout-and-cancel-timeout-heading = Parece que expirámos
pair2-supplicant-timeout-and-cancel-timeout-description = Para ligar o seu dispositivo móvel e sincronizar os seus dados do { -brand-firefox }, visite <b>firefox.com/pair</b> no seu computador.
pair2-supplicant-timeout-and-cancel-cancelled-heading = Cancelado
pair2-supplicant-timeout-and-cancel-canceled-description = Para ligar um dispositivo a qualquer momento, visite <b>firefox.com/pair</b> no seu computador.
pair2-supplicant-timeout-and-cancel-signed-in-heading = Este dispositivo já tem sessão iniciada
pair2-supplicant-timeout-and-cancel-signed-in-description = Para ligar à sua conta de computador, termine sessão no { -brand-firefox } neste dispositivo e visite <b>firefox.com/pair</b> no seu computador para concluir o início de sessão.
pair2-supplicant-timeout-and-cancel-timeout-page-title = A ligação expirou
pair2-supplicant-timeout-and-cancel-cancelled-page-title = Emparelhamento cancelado
pair2-supplicant-timeout-and-cancel-signed-in-page-title = Dispositivo já autenticado


permissions-heading = { $serviceName } pretende aceder a:
permissions-label-email = Endereço de e-mail
permissions-label-display-name = Nome de apresentação
permissions-label-avatar = Imagem da conta
permissions-continue-button = Continuar
permissions-cancel-button = Cancelar
permissions-page-title = Rever permissões


force-password-change-heading = Por favor altere a sua palavra-passe
force-password-change-info = Detetámos um comportamento suspeito na sua { -product-mozilla-account }. Para proteger a sua conta, por favor crie uma nova palavra-passe. Irá utilizar esta palavra-passe para iniciar sessão novamente em todos os seus serviços da { -product-mozilla-account }.
force-password-change-data-info = O histórico, marcadores, credenciais, e outros dados pessoais sincronizados não serão perdidos.
force-password-change-page-title = Alterar a sua palavra-passe


service-welcome-signup-success-banner = { -product-mozilla-account } confirmada
service-welcome-signin-success-banner = Sessão iniciada com sucesso!
service-welcome-vpn-heading = Seguinte: Ligar a VPN
service-welcome-vpn-description = Mais um passo para melhorar a privacidade do seu navegador. Aceda ao painel aberto e ative-a.
service-welcome-vpn-page-title = Ativar VPN


set-password-heading-v2 = Criar palavra-passe para sincronizar
set-password-info-v2 = Isto encripta os seus dados. Tem de ser diferente da palavra-passe da sua conta { -brand-google } ou { -brand-apple }.


set-password-passwordless-info = Esta palavra-passe encripta os seus dados sincronizados mantém-os seguros.
set-password-page-title = Criar uma palavra-passe para sincronizar


third-party-auth-callback-message = Por favor, aguarde. Está a ser reencaminhado para uma aplicação autorizada.


account-recovery-confirm-key-heading = Introduza a sua chave de recuperação da conta
account-recovery-confirm-key-instruction = Esta chave recupera os seus dados de navegação encriptados, tais como palavras-passe e marcadores, dos servidores { -brand-firefox }.
account-recovery-confirm-key-input-label =
    .label = Introduza a sua chave de recuperação da conta de 32 caracteres
account-recovery-confirm-key-hint = A sua dica de armazenamento é:
account-recovery-confirm-key-button-2 = Continuar
account-recovery-lost-recovery-key-link-2 = Não consegue encontrar a sua chave de recuperação da conta?
account-recovery-confirm-key-page-title = Repor palavra-passe com chave de recuperação


complete-reset-pw-header-v2 = Criar uma nova palavra-passe
complete-reset-password-success-alert = Palavra-passe definida
complete-reset-password-error-alert = Desculpe, ocorreu um problema ao definir a sua palavra-passe
complete-reset-pw-recovery-key-link = Utilizar uma chave de recuperação da conta
reset-password-complete-banner-heading = A sua palavra-passe foi redefinida.
reset-password-complete-banner-message = Não se esqueça de gerar uma nova chave de recuperação de conta a partir das definições da sua { -product-mozilla-account } para evitar futuros problemas de início de sessão.
complete-reset-password-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.
complete-reset-password-page-title = Criar uma nova palavra-passe
confirm-backup-code-reset-password-input-label = Inserir código de 10 caracteres
confirm-backup-code-reset-password-confirm-button = Confirmar
confirm-backup-code-reset-password-subheader = Insira o código de autenticação de recuperação
confirm-backup-code-reset-password-instruction = Insira um dos códigos de utilização única que guardou ao configurar a autenticação de dois passos.
confirm-backup-code-reset-password-locked-out-link = Está bloqueado?
confirm-backup-code-reset-password-page-title = Repor palavra-passe com um código de recuperação


confirm-reset-password-with-code-heading = Verifique o seu e-mail
confirm-reset-password-with-code-instruction = Enviámos um código de confirmação para <span>{ $email }</span>.
confirm-reset-password-code-input-group-label = Introduza o código de 8 dígitos em 10 minutos
confirm-reset-password-otp-submit-button = Continuar
confirm-reset-password-otp-resend-code-button = Reenviar código
confirm-reset-password-otp-different-account-link = Utilizar uma conta diferente
confirm-reset-password-with-code-page-title = Consulte o seu email para repor a sua palavra-passe


confirm-totp-reset-password-header = Redefinir a sua palavra-passe
confirm-totp-reset-password-subheader-v2 = Inserir código de autenticação de dois passos
confirm-totp-reset-password-instruction-v2 = Verifique a sua <strong>aplicação de autenticação</strong> para repor a sua palavra-passe.
confirm-totp-reset-password-trouble-code = Problemas ao introduzir o código?
confirm-totp-reset-password-confirm-button = Confirmar
confirm-totp-reset-password-input-label-v2 = Inserir código de 6 dígitos
confirm-totp-reset-password-use-different-account = Utilizar uma conta diferente
confirm-totp-reset-password-page-title = Redefinir palavra-passe com autenticação de dois passos


password-reset-flow-heading = Redefinir a sua palavra-passe
password-reset-forgot-heading = Esqueceu-se da sua palavra-passe?
password-reset-alternatives-body = <signInLink>Experimente iniciar sessão com { -brand-google }, { -brand-apple } ou uma chave-passe.</signInLink> Ou introduza o seu e-mail e iremos enviar-lhe um código para repor a sua palavra-passe.
password-reset-email-input =
    .label = Inserir o seu e-mail
password-reset-submit-button-2 = Continuar
password-reset-data-recovery-warning = A reposição da sua palavra-passe pode afetar se consegue recuperar os dados sincronizados do navegador. <learnMoreLink>Saber mais</learnMoreLink>
password-reset-flow-page-title = Repor a sua palavra-passe


reset-password-complete-header = A sua palavra-passe foi reposta
reset-password-confirmed-cta = Continuar para { $serviceName }
reset-password-confirmed-page-title = Reposição de palavra-passe concluída


password-reset-recovery-method-header = Repor a sua palavra-passe
password-reset-recovery-method-subheader = Escolha um método de recuperação
password-reset-recovery-method-details = Vamos ter a certeza de que é você a utilizar os seus métodos de recuperação.
password-reset-recovery-method-phone = Telefone de recuperação
password-reset-recovery-method-code = Códigos de autenticação de recuperação
password-reset-recovery-method-code-info =
    { $numBackupCodes ->
        [one] { $numBackupCodes } código restante
       *[other] { $numBackupCodes } códigos restantes
    }
password-reset-recovery-method-send-code-error-heading = Ocorreu um problema ao enviar um código para o seu telefone de recuperação
password-reset-recovery-method-send-code-error-description = Por favor tente novamente mais tarde ou utilize os seus códigos de autenticação de recuperação.
password-reset-recovery-method-page-title = Repor palavra-passe com um método de recuperação


reset-password-recovery-phone-flow-heading = Repor a sua palavra-passe
reset-password-recovery-phone-heading = Introduza o código de recuperação
reset-password-recovery-phone-instruction-v3 = Foi enviado um código de 6 dígitos para o número de telefone que termina em <span>{ $lastFourPhoneDigits }</span> por mensagem de texto. Este código expira após 5 minutos. Não partilhe este código com ninguém.
reset-password-recovery-phone-input-label = Introduza código de 6 dígitos
reset-password-recovery-phone-code-submit-button = Confirmar
reset-password-recovery-phone-resend-code-button = Reenviar código
reset-password-recovery-phone-resend-success = Código enviado
reset-password-recovery-phone-locked-out-link = Está bloqueado?
reset-password-recovery-phone-send-code-error-heading = Ocorreu um problema ao enviar o código
reset-password-recovery-phone-code-verification-error-heading = Ocorreu um problema ao verificar o seu código
reset-password-recovery-phone-general-error-description = Por favor tente mais tarde.
reset-password-recovery-phone-invalid-code-error-description = O código é inválido ou expirou.
reset-password-recovery-phone-invalid-code-error-link = Em vez disso, usar códigos de autenticação de recuperação?
reset-password-recovery-phone-page-title = Repor palavra-passe com telefone de recuperação
reset-password-with-recovery-key-verified-page-title = Palavra-passe redefinida com sucesso
reset-password-complete-new-password-saved = Nova palavra-passe guardada!
reset-password-complete-recovery-key-created = Nova chave de recuperação da conta criada. Transferir e guardar agora.
reset-password-complete-recovery-key-download-info = Esta chave é essencial para a recuperação dos dados, caso se esqueça da sua palavra-passe. <b>Faça a transferência e guarde a mesma em segurança agora, pois não poderá aceder novamente a esta página mais tarde.</b>
reset-password-with-recovery-key-verified-hint-page-title = Adicionar uma dica da chave de recuperação


server-error-heading = Erro 500
server-error-description = Oh não, algo correu mal aqui. Nós fomos notificados e iremos trabalhar numa correção.
server-error-home-button = Início
server-error-page-title = Erro do servidor


error-label = Erro:
validating-signin = A validar o início de sessão…
complete-signin-error-header = Erro de confirmação
signin-link-expired-header = A ligação de confirmação expirou
signin-link-expired-message-2 = A ligação que clicou expirou ou já foi utilizada.
complete-signin-error-page-title = Erro de confirmação de início de sessão
complete-signin-validating-page-title = A confirmar início de sessão


signin-password-page-title = Introduza a sua palavra-passe
signin-cached-page-title = Iniciar sessão
signin-alternative-auth-page-title = Escolha um método de início de sessão
signin-password-needed-header-2 = Insira a sua palavra-passe <span>para a sua { -product-mozilla-account }</span>
signin-button-start-syncing = Iniciar sincronização
signin-subheader-without-logo-with-servicename = Continuar para { $serviceName }
signin-subheader-without-logo-default = Continuar para as definições da conta
signin-button = Iniciar a sessão
signin-header = Iniciar a sessão
signin-use-a-different-account-link = Utilizar uma conta diferente
signin-forgot-password-link = Esqueceu-se da palavra-passe?
signin-password-button-label = Palavra-passe
signin-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.
signin-code-expired-error = O código expirou. Por favor inicie sessão novamente.
signin-recovery-error = Algo correu mal. Por favor inicie sessão novamente.
signin-account-locked-banner-heading = Repor a sua palavra-passe
signin-account-locked-banner-description = Bloqueámos a sua conta para a manter segura de atividades suspeitas.
signin-account-locked-banner-link = Reponha a sua palavra-passe para iniciar sessão


report-signin-link-damaged-body = A ligação que clicou tem caracteres em falta e pode ter sido quebrada pelo seu cliente de e-mail. Copie cuidadosamente o endereço e tente novamente.
report-signin-header = Denunciar início de sessão não autorizado?
report-signin-body = Recebeu um e-mail sobre de uma tentativa de acesso à sua conta. Deseja denunciar esta atividade como suspeita?
report-signin-submit-button = Denunciar atividade
report-signin-support-link = Porque é que isto está a acontecer?
report-signin-error = Pedimos desculpa, mas ocorreu um problema ao submeter o relatório.
report-signin-page-title = Reportar início de sessão não autorizado
signin-bounced-header = Desculpe. Nós bloqueámos a sua conta.
signin-bounced-message = O e-mail de confirmação que enviámos para { $email } foi devolvido e bloqueámos a sua conta para proteger os seus dados do { -brand-firefox }.
signin-bounced-help = Se este é um endereço de e-mail válido, <linkExternal>informe-nos</linkExternal> e podemos ajudar a desbloquear a sua conta.
signin-bounced-create-new-account = Já não tem este e-mail? Crie uma nova conta
back = Voltar
signin-bounced-page-title = Conta bloqueada


signin-passkey-fallback-header = Concluir início de sessão
signin-passkey-fallback-heading = Introduza a sua palavra-passe para sincronizar
signin-passkey-fallback-body = Para manter os seus dados seguros, tem de introduzir a sua palavra-passe ao usar esta chave-passe.
signin-passkey-fallback-password-label = Palavra-passe
signin-passkey-fallback-continue = Continuar
signin-passkey-fallback-forgot-password-link = Esqueceu-se da palavra-passe?
signin-passkey-fallback-no-prf-heading = É necessária uma palavra-passe neste dispositivo
signin-passkey-fallback-no-prf-description = Este navegador ou dispositivo não consegue usar a sua chave-passe para iniciar sessão para sincronizar por si próprio..
signin-passkey-fallback-unwrap-failed-heading = A sua chave-passe não conseguiu desbloquear a sincronização
signin-passkey-fallback-unwrap-failed-description = Algo correu mal, por isso desta vez irá precisar da sua palavra-passe.
signin-passkey-fallback-wrap-unusable-link = Saber mais
signin-passkey-fallback-page-title = Introduza a sua palavra-passe para sincronizar


signin-passwordless-code-heading = Insira código de confirmação
signin-passwordless-code-subheading = O início de sessão é feito num único passo quando se utiliza este código.
signin-passwordless-code-instruction =
    { $expirationMinutes ->
        [one] Digite o código que foi enviado para <email>{ $email }</email> dentro de { $expirationMinutes } minuto.
       *[other] Digite o código que foi enviado para <email>{ $email }</email> dentro de { $expirationMinutes } minutos.
    }
signin-passwordless-code-input-label-v2 = Insera código de 6 dígitos
signin-passwordless-code-confirm-button = Confirmar
signin-passwordless-code-required-error = É necessário o código de confirmação
signin-passwordless-code-expired = Código expirado?
signin-passwordless-code-resend-countdown =
    { $seconds ->
        [one] Enviar novo código por e-mail em { $seconds } segundos
       *[other] Enviar novo código por e-mail em { $seconds } segundos
    }
signin-passwordless-code-resend-link = Enviar novo código por e-mail.
signin-passwordless-code-resend-error = Algo correu mal. Não foi possível enviar um novo código.
signin-passwordless-code-other-account-link = Usar uma conta diferente


signup-passwordless-code-subheading = Quando usa este código basta um único passo para se registar.


signin-passwordless-totp-required = A autenticação de dois passos está ativada na sua conta. Por favor inicie sessão com a sua palavra-passe.
signin-passwordless-code-page-title = Iniciar sessão com o código de email
signup-passwordless-code-page-title = Registar com código de email


signin-recovery-method-header = Iniciar sessão
signin-recovery-method-subheader = Escolha um método de recuperação
signin-recovery-method-details = Vamos ter a certeza de que é você a utilizar os seus métodos de recuperação.
signin-recovery-method-phone = Telefone de recuperação
signin-recovery-method-code-v2 = Códigos de autenticação de recuperação
signin-recovery-method-code-info-v2 =
    { $numBackupCodes ->
        [one] { $numBackupCodes } código remanescente
       *[other] { $numBackupCodes } códigos remanescentes
    }
signin-recovery-method-send-code-error-heading = Ocorreu um problema ao enviar um código para o seu telefone de recuperação
signin-recovery-method-send-code-error-description = Por favor, tente mais tarde ou utilize os seus códigos de autenticação de recuperação.
signin-recovery-method-page-title = Iniciar sessão com um método de recuperação


signin-recovery-code-heading = Iniciar sessão
signin-recovery-code-sub-heading = Insira o código de autenticação de recuperação
signin-recovery-code-instruction-v3 = Insira um dos códigos de utilização única que guardou ao configurar a autenticação de dois passos.
signin-recovery-code-input-label-v2 = Inserir código de 10 caracteres
signin-recovery-code-confirm-button = Confirmar
signin-recovery-code-phone-link = Utilizar telefone de recuperação
signin-recovery-code-support-link = Está bloqueado?
signin-recovery-code-required-error = É necessário o código de recuperação de autenticação
signin-recovery-code-use-phone-failure = Ocorreu um problema ao enviar um código para o seu telefone de recuperação
signin-recovery-code-use-phone-failure-description = Por favor, tente novamente mais tarde.
signin-recovery-code-page-title = Iniciar sessão com um código de segurança


signin-recovery-phone-flow-heading = Iniciar sessão
signin-recovery-phone-heading = Introduza o código de recuperação
signin-recovery-phone-instruction-v3 = Foi enviado um código de seis dígitos por mensagem de texto para o número de telefone que termina em <span>{ $lastFourPhoneDigits }</span>. Este código expira em 5 minutos. Não partilhe este código com ninguém.
signin-recovery-phone-input-label = Inserir código de 6 dígitos
signin-recovery-phone-code-submit-button = Confirmar
signin-recovery-phone-resend-code-button = Reenviar código
signin-recovery-phone-resend-success = Código enviado
signin-recovery-phone-locked-out-link = Está bloqueado?
signin-recovery-phone-send-code-error-heading = Ocorreu um problema ao enviar o código
signin-recovery-phone-code-verification-error-heading = Ocorreu um problema ao confirmar o seu código
signin-recovery-phone-general-error-description = Por favor, tente novamente mais tarde.
signin-recovery-phone-invalid-code-error-description = O código é inválido ou expirou.
signin-recovery-phone-invalid-code-error-link = Em vez disso, utilizar códigos de autenticação de recuperação?
signin-recovery-phone-success-message = Sessão iniciada com sucesso. Podem ser aplicados limites se utilizar novamente o seu telefone de recuperação.
signin-recovery-phone-page-title = Iniciar sessão com telefone de recuperação


signin-reported-header = Obrigado pela sua vigilância
signin-reported-message = A nossa equipa foi notificada. As denúncias como esta ajudam-nos a afastar os intrusos.
signin-reported-page-title = Início de sessão reportado


signin-token-code-heading-2 = Introduza o código de confirmação <span>para a sua { -product-mozilla-account }</span>
signin-token-code-instruction-v2 = Digite o código que foi enviado para <email>{ $email }</email> nos próximos 5 minutos.
signin-token-code-input-label-v2 = Inserir código de 6 dígitos
signin-token-code-confirm-button = Confirmar
signin-token-code-code-expired = Código expirado?
signin-token-code-resend-code-link = Enviar novo código por e-mail.
signin-token-code-resend-code-countdown =
    { $seconds ->
        [one] Enviar novo código por e-mail em { $seconds } segundo
       *[other] Enviar novo código por e-mail em { $seconds } segundos
    }
signin-token-code-required-error = É necessário o código de confirmação
signin-token-code-resend-error = Algo correu mal. Não foi possível enviar um novo código.
signin-token-code-instruction-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.
signin-token-code-page-title = Confirmar início de sessão com código de e-mail


signin-totp-code-header = Iniciar sessão
signin-totp-code-subheader-v2 = Inserir código de autenticação de dois passos
signin-totp-code-instruction-v4 = Consulte a sua <strong>aplicação de autenticação</strong> para confirmar o seu início de sessão.
signin-totp-code-input-label-v4 = Inserir código de 6 dígitos
signin-totp-code-aal-banner-header = Porque lhe está a ser pedido para autenticar?
signin-totp-code-aal-banner-content = Configurou a autenticação em dois passos na sua conta, mas ainda não iniciou sessão com um código neste dispositivo.
signin-totp-code-aal-sign-out = Terminar sessão neste dispositivo
signin-totp-code-aal-sign-out-error = Desculpe, ocorreu um problema ao terminar a sua sessão
signin-totp-code-confirm-button = Confirmar
signin-totp-code-other-account-link = Utilizar uma conta diferente
signin-totp-code-recovery-code-link = Problemas ao inserir o código?
signin-totp-code-required-error = É necessário o código de autenticação
signin-totp-code-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.
signin-totp-code-page-title = Iniciar sessão com autenticação de dois passos


signin-unblock-header = Autorizar este início de sessão
signin-unblock-body = Verifique o seu e-mail para o código de autorização enviado para { $email }.
signin-unblock-code-input = Introduzir o código de autorização
signin-unblock-submit-button = Continuar
signin-unblock-code-required-error = Código de autorização necessário
signin-unblock-code-incorrect-length = O código de autorização tem de conter 8 caracteres
signin-unblock-code-incorrect-format-2 = O código de autorização só pode conter letras e/ou números
signin-unblock-resend-code-button = Não está na caixa de entrada ou pasta de lixo? Reenviar
signin-unblock-support-link = Porque é que isto está a acontecer?
signin-unblock-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.
signin-unblock-page-title = Autorizar este início de sessão


confirm-signup-code-page-title-2 = Confirmar o seu e-mail
confirm-signup-code-heading-2 = Introduza o código de confirmação <span>para a sua { -product-mozilla-account }</span>
confirm-signup-code-instruction-v2 = Digite o código que foi enviado para <email>{ $email }</email> nos próximos 5 minutos.
confirm-signup-code-input-label = Inserir código de 6 dígitos
confirm-signup-code-confirm-button = Confirmar
confirm-signup-code-sync-button = Iniciar sincronização
confirm-signup-code-code-expired = Código expirado?
confirm-signup-code-resend-code-link = Enviar novo código por e-mail.
confirm-signup-code-resend-code-countdown =
    { $seconds ->
        [one] Enviar novo código por e-mail em { $seconds } segundo
       *[other] Enviar novo código por e-mail em { $seconds } segundos
    }
confirm-signup-code-success-alert = Conta confirmada com sucesso
confirm-signup-code-is-required-error = É necessário o código de confirmação
confirm-signup-code-desktop-relay = O { -brand-firefox } vai tentar redirecionar para a utilização de uma máscara de e-mail após o seu início de sessão.


signup-heading-v2 = Criar uma palavra-passe
signup-relay-info = É necessária uma palavra-passe para gerir com segurança os seus e-mails mascarados e aceder às ferramentas de segurança da { -brand-mozilla }.
signup-sync-info = Sincronize as suas palavras-passe, marcadores, e muito mais onde quer que use o { -brand-firefox }.
signup-sync-info-with-payment = Sincronize as suas palavras-passe, métodos de pagamento, marcadores, e muito mais onde quer que use o { -brand-firefox }.
signup-change-email-link = Alterar e-mail
signup-page-title = Criar a sua conta


signup-confirmed-sync-header = A sincronização está ativada
signup-confirmed-sync-success-banner = { -product-mozilla-account } confirmada
signup-confirmed-sync-button = Começar a navegar
signup-confirmed-sync-description-with-payment-v2 = As suas palavras-passe, métodos de pagamento, endereços, marcadores, histórico, e muito mais podem ser sincronizados em qualquer lado onde use o { -brand-firefox }.
signup-confirmed-sync-description-v2 = As suas palavras-passe, endereços, marcadores, histórico, e muito mais podem ser sincronizados em qualquer lado onde use o { -brand-firefox }.
signup-confirmed-sync-add-device-link = Adicionar outro dispositivo
signup-confirmed-sync-manage-sync-button = Gerir sincronização
signup-confirmed-sync-set-password-success-banner = Palavra-passe de sincronização criada
signup-confirmed-sync-page-title = A sincronização está ativada


update-firefox-heading = Atualização do { -brand-firefox } requerida
update-firefox-description = A sua conta { -product-mozilla-account } faz uso de funcionalidades que não são suportadas na sua versão do { -brand-firefox }. Por favor transfira e instale a última versão do { -brand-firefox } para continuar.
update-firefox-download-button = Transferir a mais recente
update-firefox-page-title = Atualização do { -brand-firefox } requerida
