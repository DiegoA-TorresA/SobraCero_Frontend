export type Idioma = 'es-419' | 'en-US';

export const TRADUCCIONES: Record<Idioma, Record<string, string>> = {
  'es-419': {
    // Landing header
    'nav.propuesta': 'Propuesta de valor',
    'nav.comoFunciona': 'Cómo funciona',
    'nav.paraQuien': 'Para quién',
    'nav.diferenciadores': 'Por qué SobraCero',
    'nav.impacto': 'Impacto',
    'nav.panel': 'Ir a mi panel',
    'nav.login': 'Iniciar sesión',
    'nav.registro': 'Registrarse',
    'nav.abrirMenu': 'Abrir menú',
    'nav.menuPrincipal': 'Menú principal',

    // Hero
    'hero.eyebrow': 'Rescate de alimentos en Lima',
    'hero.titulo1': 'Lo que sobra hoy, ',
    'hero.tituloResaltado': 'alimenta a alguien',
    'hero.sub':
      'Compra excedentes de panaderías, restaurantes y minimarkets cerca de ti con descuento. Y si nadie los compra, se donan automáticamente a una organización social.',
    'hero.nadaSePierde': 'Nada se pierde.',
    'hero.ctaConsumidor': 'Pide tu oferta',
    'hero.ctaComercio': 'Tengo un comercio',
    'hero.garantia1': '✓ Producto identificado, sin cajas sorpresa',
    'hero.garantia2': '✓ Fecha y hora exactas de vencimiento',

    // CTA Final
    'cta.titulo': 'Ahorra hoy y evita que se pierda comida.',
    'cta.sub': 'Crear tu cuenta toma menos de un minuto.',
    'cta.crear': 'Crear mi cuenta gratis',
    'cta.yaTengo': 'Ya tengo cuenta',

    // Landing Footer
    'footer.mision':
      'Hacemos que rescatar un alimento sea más fácil que desecharlo. Lima Metropolitana.',
    'footer.plataforma': 'Plataforma',
    'footer.comoFunciona': 'Cómo funciona',
    'footer.nuestroImpacto': 'Nuestro impacto',
    'footer.login': 'Iniciar sesión',
    'footer.terminos': 'Términos y condiciones',
    'footer.terminosLargo': 'Términos y condiciones de servicio',
    'footer.unete': 'Únete',
    'footer.soyConsumidor': 'Soy consumidor',
    'footer.tengoComercio': 'Tengo un comercio',
    'footer.soyOng': 'Soy una organización social',
    'footer.legal': 'SobraCero · Proyecto académico UPC',

    // App Shell & Roles
    'rol.CONSUMIDOR': 'Consumidor',
    'rol.COMERCIO': 'Comercio',
    'rol.ORGANIZACION': 'Organización social',
    'rol.ADMINISTRADOR': 'Administrador',
    'shell.notificaciones': 'Notificaciones',
    'shell.verPerfil': 'Ver mi perfil',
    'shell.menuMovil': 'Menú móvil',
    'shell.infoLegal': 'Información legal',

    // Menu items por ruta
    'menu./consumidor/ofertas': 'Ofertas cercanas',
    'menu./consumidor/reservas': 'Mis reservas',
    'menu./comercio/publicar': 'Publicar oferta',
    'menu./comercio/mis-ofertas': 'Mis ofertas',
    'menu./comercio/canjear': 'Canjear código',
    'menu./comercio/donaciones': 'Donaciones',
    'menu./impacto/comercio': 'Impacto',
    'menu./impacto/prediccion': 'Plan Premium',
    'menu./organizacion/donaciones': 'Donaciones disponibles',
    'menu./organizacion/recojos': 'Mis recojos',
    'menu./organizacion/registro': 'Registro de donaciones',
    'menu./organizacion/perfil': 'Mi organización',
    'menu./admin/comercios': 'Comercios',
    'menu./admin/organizaciones': 'Organizaciones',
    'menu./impacto/plataforma': 'Impacto de la plataforma',

    // Términos y Condiciones
    'legal.eyebrow': 'Marco legal y compromiso ético',
    'legal.titulo': 'Términos y Condiciones de Servicio',
    'legal.actualizacion':
      'Última actualización: noviembre de 2026 · Plataforma SobraCero (Lima Metropolitana, Perú)',
    'legal.s1.titulo': '1. Propósito de la plataforma y alcance',
    'legal.s1.p':
      'SobraCero es una plataforma web orientada a reducir el desperdicio de alimentos en Lima Metropolitana mediante un canal dual: permite a comercios validados vender excedentes aptos para consumo con descuento y, si no se reservan dentro de la ventana establecida, derivarlos automáticamente a organizaciones sociales verificadas.',
    'legal.s2.titulo': '2. Responsabilidad de los usuarios y seguridad alimentaria',
    'legal.s2.li1Label': 'Comercios:',
    'legal.s2.li1':
      'garantizan que todo alimento publicado se encuentra en buen estado, apto para el consumo humano y con información veraz sobre cantidad, precio original, precio con descuento y fecha exacta de vencimiento.',
    'legal.s2.li2Label': 'Consumidores:',
    'legal.s2.li2':
      'se comprometen a recoger las reservas confirmadas dentro de la ventana horaria indicada presentando su código único de reserva.',
    'legal.s2.li3Label': 'Organizaciones sociales:',
    'legal.s2.li3':
      'validan su identidad institucional y confirman la recepción efectiva de las donaciones mediante el código de recojo, en concordancia con la Ley N.° 30498 (Ley que promueve la donación de alimentos).',
    'legal.s3.titulo': '3. Compromiso ético profesional (ACM/IEEE y CIP)',
    'legal.s3.p':
      'El diseño, desarrollo y operación de SobraCero se rigen por los principios del Código de Ética y Práctica Profesional de Ingeniería de Software ACM/IEEE y del Código de Ética del Colegio de Ingenieros del Perú (CIP):',
    'legal.s3.li1Label': 'Interés público y sostenibilidad:',
    'legal.s3.li1':
      'priorizar el bienestar social, la inocuidad alimentaria y la reducción verificable de desperdicios y emisiones de CO₂.',
    'legal.s3.li2Label': 'Transparencia e integridad:',
    'legal.s3.li2':
      'mostrar información exacta y sin engaños (sin paquetes ocultos sin descripción), métricas reales y trazabilidad auditable de cada transacción y donación.',
    'legal.s3.li3Label': 'Calidad, accesibilidad e inclusión:',
    'legal.s3.li3':
      'diseñar interfaces accesibles (estándares ARIA) e internacionalizadas (es_419 / en_US) para todos los segmentos de usuarios.',
    'legal.s4.titulo': '4. Protección de datos personales y seguridad',
    'legal.s4.p':
      'Los datos personales proporcionados durante el registro y uso de la plataforma son tratados conforme a la Ley N.° 29733 (Ley de Protección de Datos Personales del Perú). El acceso se protege mediante contraseñas cifradas y tokens JWT, aplicando control de acceso por roles.',
    'legal.s5.titulo': '5. Pagos simulados y carácter académico',
    'legal.s5.p':
      'La pasarela de pagos integrada en el entorno actual opera en modo de demostración académica y no realiza cargos financieros reales. Al utilizar SobraCero, el usuario declara conocer estas condiciones y hacer un uso responsable de la plataforma.',
    'legal.volver': 'Volver al inicio',
    'legal.crearCuenta': 'Crear cuenta',

    // Aviso de servidor despertando
    'servidor.despertando': 'Despertando el servidor…',
    'servidor.despertandoSub': 'La primera vez puede tardar hasta un minuto. No cierres la página.',
    'servidor.listo': '¡Servidor listo!',
    'servidor.sinConexion': 'No pudimos conectar con el servidor',
    'servidor.sinConexionSub': 'Revisa tu conexión e inténtalo otra vez.',
    'servidor.reintentar': 'Reintentar',
  },
  'en-US': {
    // Landing header
    'nav.propuesta': 'Value proposition',
    'nav.comoFunciona': 'How it works',
    'nav.paraQuien': 'Who is it for',
    'nav.diferenciadores': 'Why SobraCero',
    'nav.impacto': 'Impact',
    'nav.panel': 'Go to dashboard',
    'nav.login': 'Sign in',
    'nav.registro': 'Sign up',
    'nav.abrirMenu': 'Open menu',
    'nav.menuPrincipal': 'Main navigation',

    // Hero
    'hero.eyebrow': 'Food rescue in Lima',
    'hero.titulo1': "Today's surplus ",
    'hero.tituloResaltado': 'feeds someone',
    'hero.sub':
      'Buy discounted surplus food from bakeries, restaurants, and minimarkets near you. And if nobody buys it, it is automatically donated to a verified social organization.',
    'hero.nadaSePierde': 'Nothing goes to waste.',
    'hero.ctaConsumidor': 'Explore offers',
    'hero.ctaComercio': 'I own a business',
    'hero.garantia1': '✓ Identified products, no mystery bags',
    'hero.garantia2': '✓ Exact expiration date and pickup window',

    // CTA Final
    'cta.titulo': 'Save money today and prevent food waste.',
    'cta.sub': 'Creating your account takes less than a minute.',
    'cta.crear': 'Create free account',
    'cta.yaTengo': 'I already have an account',

    // Landing Footer
    'footer.mision':
      'We make rescuing food easier than throwing it away. Metropolitan Lima, Peru.',
    'footer.plataforma': 'Platform',
    'footer.comoFunciona': 'How it works',
    'footer.nuestroImpacto': 'Our impact',
    'footer.login': 'Sign in',
    'footer.terminos': 'Terms & Conditions',
    'footer.terminosLargo': 'Terms & Conditions of Service',
    'footer.unete': 'Join us',
    'footer.soyConsumidor': 'I am a consumer',
    'footer.tengoComercio': 'I own a business',
    'footer.soyOng': 'I am a social organization',
    'footer.legal': 'SobraCero · UPC Academic Project',

    // App Shell & Roles
    'rol.CONSUMIDOR': 'Consumer',
    'rol.COMERCIO': 'Merchant',
    'rol.ORGANIZACION': 'Social organization',
    'rol.ADMINISTRADOR': 'Administrator',
    'shell.notificaciones': 'Notifications',
    'shell.verPerfil': 'View my profile',
    'shell.menuMovil': 'Mobile navigation',
    'shell.infoLegal': 'Legal information',

    // Menu items por ruta
    'menu./consumidor/ofertas': 'Nearby offers',
    'menu./consumidor/reservas': 'My reservations',
    'menu./comercio/publicar': 'Publish offer',
    'menu./comercio/mis-ofertas': 'My offers',
    'menu./comercio/canjear': 'Redeem code',
    'menu./comercio/donaciones': 'Donations',
    'menu./impacto/comercio': 'Impact',
    'menu./impacto/prediccion': 'Premium Plan',
    'menu./organizacion/donaciones': 'Available donations',
    'menu./organizacion/recojos': 'My pickups',
    'menu./organizacion/registro': 'Donation ledger',
    'menu./organizacion/perfil': 'My organization',
    'menu./admin/comercios': 'Merchants',
    'menu./admin/organizaciones': 'Organizations',
    'menu./impacto/plataforma': 'Platform impact',

    // Terms & Conditions
    'legal.eyebrow': 'Legal framework & ethical commitment',
    'legal.titulo': 'Terms & Conditions of Service',
    'legal.actualizacion':
      'Last updated: November 2026 · SobraCero Platform (Metropolitan Lima, Peru)',
    'legal.s1.titulo': '1. Platform purpose and scope',
    'legal.s1.p':
      'SobraCero is a web platform designed to reduce food waste in Metropolitan Lima through a dual channel: verified merchants sell safe surplus food at a discount, and unreserved items are automatically routed as donations to verified social organizations.',
    'legal.s2.titulo': '2. User responsibilities and food safety',
    'legal.s2.li1Label': 'Merchants:',
    'legal.s2.li1':
      'guarantee that every listed item is safe for human consumption and includes truthful quantity, original price, discounted price, and exact expiration date.',
    'legal.s2.li2Label': 'Consumers:',
    'legal.s2.li2':
      'commit to picking up confirmed reservations within the pickup window by presenting their unique reservation code.',
    'legal.s2.li3Label': 'Social organizations:',
    'legal.s2.li3':
      'verify their institutional identity and confirm donation delivery using the pickup code in accordance with Peruvian Law No. 30498 (Food Donation Promotion Law).',
    'legal.s3.titulo': '3. Professional ethical commitment (ACM/IEEE & CIP)',
    'legal.s3.p':
      'The design, engineering, and operation of SobraCero adhere to the ACM/IEEE Software Engineering Code of Ethics and the Code of Ethics of the College of Engineers of Peru (CIP):',
    'legal.s3.li1Label': 'Public interest and sustainability:',
    'legal.s3.li1':
      'prioritizing social welfare, food safety, and verifiable reduction of waste and CO₂ emissions.',
    'legal.s3.li2Label': 'Transparency and integrity:',
    'legal.s3.li2':
      'providing exact, non-deceptive product details (no undisclosed mystery boxes), real metrics, and auditable traceability.',
    'legal.s3.li3Label': 'Quality, accessibility, and inclusion:',
    'legal.s3.li3':
      'building accessible (ARIA) and internationalized (es_419 / en_US) interfaces for every user segment.',
    'legal.s4.titulo': '4. Personal data protection and security',
    'legal.s4.p':
      'Personal data collected during registration and usage is processed under Peruvian Personal Data Protection Law No. 29733. Access is secured with hashed passwords, JWT tokens, and role-based authorization.',
    'legal.s5.titulo': '5. Simulated payments and academic scope',
    'legal.s5.p':
      'The integrated payment gateway runs in academic sandbox mode and does not process real financial charges. By using SobraCero, users acknowledge these conditions and agree to responsible use.',
    'legal.volver': 'Back to home',
    'legal.crearCuenta': 'Create account',
    // Server wake-up notice
    'servidor.despertando': 'Waking up the server…',
    'servidor.despertandoSub': 'The first time can take up to a minute. Please keep this page open.',
    'servidor.listo': 'Server ready!',
    'servidor.sinConexion': "We couldn't reach the server",
    'servidor.sinConexionSub': 'Check your connection and try again.',
    'servidor.reintentar': 'Try again',
  },
};
