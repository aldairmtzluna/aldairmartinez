(function () {
  "use strict";

  const translations = {
    es: {
      "meta.title": "Aldair Martinez — Senior Engineer",
      "meta.description":
        "Portafolio de Aldair Martinez, Senior Engineer. Productos web y móviles, APIs, datos y experiencias digitales. Backend Senior en PROMASS.",

      "a11y.skip": "Saltar al contenido",
      "brand.role": "SENIOR ENGINEER",
      "nav.aria": "Navegación principal",
      "nav.ariaMobile": "Navegación móvil",
      "nav.home": "Inicio",
      "nav.about": "Perfil",
      "nav.experience": "Experiencia",
      "nav.work": "Proyectos",
      "nav.stack": "Stack",
      "nav.contact": "Contacto",
      "nav.cta": "Hablemos",

      "controls.langTarget": "Cambiar a inglés",
      "controls.themeToLight": "Activar tema claro",
      "controls.themeToDark": "Activar tema oscuro",
      "controls.openMenu": "Abrir menú",
      "controls.closeMenu": "Cerrar menú",
      "controls.copyEmail": "Copiar correo electrónico",

      "hero.eyebrow": "Senior Engineer · Backend @ PROMASS",
      "hero.titleA": "Software que se siente",
      "hero.titleAccent": "simple.",
      "hero.intro":
        "Interfaces cuidadas, APIs sólidas y datos que sostienen operaciones reales. Hoy trabajo como Backend Senior en PROMASS, construyendo para Liverpool y Suburbia.",
      "hero.ctaWork": "Explorar proyectos",
      "hero.ctaContact": "Hablemos",
      "hero.statProjects": "proyectos seleccionados",
      "hero.statEndToEnd": "de la interfaz a los datos",
      "hero.statCurrent": "backend senior, hoy",
      "hero.scroll": "Desliza para explorar",
      "hero.photoAlt": "Retrato de Aldair Martinez",
      "hero.photoRole": "Senior Engineer",

      "about.kicker": "Perfil",
      "about.titleA": "Ingeniería con",
      "about.titleAccent": "criterio de producto.",
      "about.lead": "Disfruto convertir problemas complejos en productos que se sienten obvios.",
      "about.bodyOne":
        "Construyo de punta a punta: entiendo el flujo, modelo los datos, diseño la API y cuido la interfaz. Esa visión completa es lo que más aporta a un equipo.",
      "about.bodyTwo":
        "Trabajo con autonomía, comunicación clara y foco en lo que de verdad mueve el producto.",
      "about.cv": "Descargar CV",
      "about.principleOneTitle": "Pienso en producto",
      "about.principleOneBody":
        "La tecnología solo importa si mejora la experiencia y el negocio.",
      "about.principleTwoTitle": "Ownership real",
      "about.principleTwoBody":
        "Del esquema de datos al deploy; me hago cargo del resultado, no solo del ticket.",
      "about.principleThreeTitle": "Sistemas claros",
      "about.principleThreeBody":
        "Prefiero soluciones simples, mantenibles y fáciles de evolucionar.",
      "about.track": "Trayectoria",
      "about.trackNote": "Una línea, distintas escalas.",
      "about.now": "Ahora",
      "about.until2025": "Hasta 2025",
      "about.before": "Antes",
      "about.origin": "Origen",
      "about.rolePromass": "Backend Senior",
      "about.roleTelat": "Programador Web",
      "about.roleSiapco": "Programador Full Stack",
      "about.roleSict": "Full Stack Engineer · SOAD & PAM",
      "about.roleSodigital": "Backend Developer · Scalper Studio",

      "experience.kicker": "Enterprise",
      "experience.titleA": "Escala real.",
      "experience.titleAccent": "Sin capturas.",
      "experience.intro":
        "En PROMASS desarrollo plataformas de retail para Liverpool y Suburbia. Comparto el contexto de mi rol y el tipo de problemas que resuelvo.",
      "experience.secure": "Confidencial",
      "experience.currentRole": "Rol actual",
      "experience.promassRole": "Backend Senior",
      "experience.promassDesc":
        "APIs, integraciones y mantenimiento evolutivo para sistemas de operación retail.",
      "experience.liverpoolDesc":
        "Productos digitales para operación a gran escala, con foco en estabilidad y continuidad.",
      "experience.suburbiaDesc":
        "Evolución de sistemas que conectan la experiencia de compra con la operación.",
      "experience.noteTitle": "Ingeniería.",
      "experience.noteBody":
        "La experiencia está en las decisiones de ingeniería.",

      "changing.kicker": "Caso destacado",
      "changing.status": "En desarrollo · 2026",
      "changing.brand": "Changing by Lighting",
      "changing.tagline": "La jornada, en un solo punto.",
      "changing.desc":
        "Control de asistencias para operaciones reales. Un panel web para administrar personas, horarios y reportes; un kiosco QR para registrar cada movimiento sin fricción.",
      "changing.pointWebTitle": "Panel web",
      "changing.pointWebDesc": "Empleados, roles, horarios y reportes.",
      "changing.pointKioskTitle": "Kiosco QR",
      "changing.pointKioskDesc": "Checadas rápidas con cámara y feedback.",
      "changing.pointOpsTitle": "Operación",
      "changing.pointOpsDesc": "Llamados, tolerancias y sustituciones.",
      "changing.pointDataTitle": "Datos",
      "changing.pointDataDesc": "Auditoría, historial y exportables.",
      "changing.cta": "Ver caso completo",
      "changing.demoNote": "Interfaz y datos de demostración.",
      "changing.imageWebAria": "Abrir captura del panel web de Changing",
      "changing.imageKioskAria": "Abrir captura del kiosco QR de Changing",
      "changing.imageWebAlt": "Panel administrativo de Changing",
      "changing.imageKioskAlt": "Interfaz del kiosco QR de Changing",

      "work.kicker": "Proyectos",
      "work.titleA": "Soluciones tecnológicas,",
      "work.titleAccent": "de punta a punta.",
      "work.intro":
        "Aplicaciones web/móviles y sistemas internos.",
      "work.filterAria": "Filtrar proyectos",
      "work.filterAll": "Todos",
      "work.filterFullstack": "Full stack",
      "work.filterWeb": "Web",
      "work.filterMobile": "Mobile",
      "work.viewCase": "Ver caso",
      "work.showing": "Mostrando {count} proyectos.",

      "projects.changing.type": "Destacado · Full stack",
      "projects.changing.meta": "Asistencias, horarios y QR en una sola plataforma.",
      "projects.changing.alt": "Vista general de Changing, panel web y kiosco QR.",
      "projects.dalton.type": "Full stack · Web",
      "projects.dalton.meta": "Catálogo, financiamiento y compra de seminuevos.",
      "projects.dalton.alt": "Sitio de DaltonSeminuevos.",
      "projects.enfabebe.type": "Web · Experiencia",
      "projects.enfabebe.meta": "Contenido y comunidad para acompañar la crianza.",
      "projects.enfabebe.alt": "Sitio de Club EnfaBebe.",
      "projects.siapco.type": "Mobile · RH",
      "projects.siapco.meta": "RH en el bolsillo: evidencias, nómina y firma digital.",
      "projects.siapco.alt": "Aplicación móvil de SIAPCO.",
      "projects.gps.type": "Mobile · Logística",
      "projects.gps.meta": "Rastreo, viajes y operación de flotillas desde el móvil.",
      "projects.gps.alt": "Aplicación móvil GpsAnywhere.",
      "projects.pam.type": "Web · Sector público",
      "projects.pam.meta": "Acuerdos, minutas y oficios con flujo administrativo.",
      "projects.pam.alt": "Plataforma PAM SICT.",
      "projects.soad.type": "Full stack · Datos",
      "projects.soad.meta": "Protege datos sensibles en ambientes de desarrollo.",
      "projects.soad.alt": "Sistema SOAD de ofuscación de datos.",
      "projects.scalper.type": "Web · E-commerce",
      "projects.scalper.meta": "E-commerce y agendado para una barbería.",
      "projects.scalper.alt": "Sitio e-commerce Scalper Studio.",

      "stack.kicker": "Stack",
      "stack.titleA": "Herramientas con",
      "stack.titleAccent": "criterio.",
      "stack.intro":
        "Elijo la tecnología que hace al producto más claro, rápido y mantenible.",
      "stack.coreBadge": "Mi núcleo",
      "stack.coreTitle": "Donde llego más profundo.",
      "stack.coreDesc": "El stack con el que llevo productos de la idea a producción.",
      "stack.coreStatus": "Producción, no diapositivas",
      "stack.frontLabel": "Interfaces & mobile",
      "stack.frontTitle": "Claridad en cada pantalla.",
      "stack.frontDesc":
        "Web y apps que priorizan velocidad, accesibilidad y una experiencia que se entiende.",
      "stack.backLabel": "Backend & frameworks",
      "stack.backTitle": "Servicios con estructura.",
      "stack.backDesc":
        "APIs y aplicaciones backend pensadas para crecer sin volverse un laberinto.",
      "stack.dataLabel": "Data",
      "stack.dataTitle": "Datos que responden.",
      "stack.dataDesc":
        "Modelos y consultas diseñados alrededor de las preguntas que el negocio necesita contestar.",
      "stack.cloudLabel": "Cloud & delivery",
      "stack.cloudTitle": "De local a producción.",
      "stack.cloudDesc":
        "Contenedores, despliegue y operación para que entregar no sea un evento heroico.",
      "stack.note":
        "La herramienta correcta no es la más nueva: es la que hace al producto más claro y al equipo más autónomo.",

      "contact.kicker": "Contacto",
      "contact.titleA": "¿Construimos algo que se sienta",
      "contact.titleAccent": "simple?",
      "contact.intro":
        "Cuéntame del producto o la idea. Si hay un reto, quiero escucharlo.",
      "contact.emailLabel": "Escríbeme",
      "contact.copy": "Copiar",
      "contact.copyAria": "Copiar correo electrónico",
      "contact.status": "Senior Engineer · México",
      "contact.cv": "Descargar CV",
      "contact.socialLabel": "Encuéntrame",
      "contact.toastCopied": "Correo copiado al portapapeles.",
      "contact.toastError": "No se pudo copiar. Selecciona el correo manualmente.",

      "footer.tagline": "Interfaces, APIs y sistemas que se sienten simples.",
      "footer.socialAria": "Redes sociales",
      "footer.top": "Volver arriba",
      "footer.made": "Todos los derechos reservados",

      "modal.close": "Cerrar proyecto",
      "modal.galleryLabel": "Galería",
      "modal.galleryAria": "Galería del proyecto",
      "modal.thumbsAria": "Miniaturas de la galería",
      "modal.prev": "Imagen anterior",
      "modal.next": "Imagen siguiente",
      "modal.imageOf": "Imagen {current} de {total}",
      "modal.role": "Rol",
      "modal.stack": "Stack"
    },

    en: {
      "meta.title": "Aldair Martinez — Senior Engineer",
      "meta.description":
        "Aldair Martinez's portfolio. Senior Engineer building web and mobile products, APIs and data-driven experiences. Senior Backend at PROMASS.",

      "a11y.skip": "Skip to content",
      "brand.role": "SENIOR ENGINEER",
      "nav.aria": "Primary navigation",
      "nav.ariaMobile": "Mobile navigation",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.work": "Work",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "nav.cta": "Let's talk",

      "controls.langTarget": "Switch to Spanish",
      "controls.themeToLight": "Switch to light mode",
      "controls.themeToDark": "Switch to dark mode",
      "controls.openMenu": "Open menu",
      "controls.closeMenu": "Close menu",
      "controls.copyEmail": "Copy email address",

      "hero.eyebrow": "Senior Engineer · Backend @ PROMASS",
      "hero.titleA": "Software that feels",
      "hero.titleAccent": "simple.",
      "hero.intro":
        "Thoughtful interfaces, solid APIs and data that keep real operations running. Right now I'm a Senior Backend Engineer at PROMASS, building for Liverpool and Suburbia.",
      "hero.ctaWork": "Explore my work",
      "hero.ctaContact": "Let's talk",
      "hero.statProjects": "selected projects",
      "hero.statEndToEnd": "from interface to data",
      "hero.statCurrent": "current backend senior role",
      "hero.scroll": "Scroll to explore",
      "hero.photoAlt": "Portrait of Aldair Martinez",
      "hero.photoRole": "Senior Engineer",

      "about.kicker": "About",
      "about.titleA": "Engineering with a",
      "about.titleAccent": "product mindset.",
      "about.lead": "I enjoy turning complex problems into products that feel obvious.",
      "about.bodyOne":
        "I build end to end: I understand the flow, model the data, design the API and care about the interface. That complete view is what I bring to a team.",
      "about.bodyTwo":
        "I work with autonomy, clear communication and a focus on what actually moves the product.",
      "about.cv": "Download résumé",
      "about.principleOneTitle": "Product-first",
      "about.principleOneBody":
        "Technology only matters when it improves the experience and the business.",
      "about.principleTwoTitle": "Real ownership",
      "about.principleTwoBody":
        "From data schema to deploy; I own the outcome, not just the ticket.",
      "about.principleThreeTitle": "Clear systems",
      "about.principleThreeBody":
        "I prefer simple, maintainable solutions that are easy to evolve.",
      "about.track": "Track record",
      "about.trackNote": "One path, different scales.",
      "about.now": "Now",
      "about.until2025": "Until 2025",
      "about.before": "Before",
      "about.origin": "Origin",
      "about.rolePromass": "Senior Backend Engineer",
      "about.roleTelat": "Web Developer",
      "about.roleSiapco": "Full Stack Programmer",
      "about.roleSict": "Full Stack Engineer · SOAD & PAM",
      "about.roleSodigital": "Backend Developer · Scalper Studio",

      "experience.kicker": "Enterprise",
      "experience.titleA": "Real scale.",
      "experience.titleAccent": "No screenshots.",
      "experience.intro":
        "At PROMASS I build retail platforms for Liverpool and Suburbia. I share the context of my role and the kind of problems I solve.",
      "experience.secure": "Confidential",
      "experience.currentRole": "Current role",
      "experience.promassRole": "Senior Backend Engineer",
      "experience.promassDesc":
        "APIs, integrations and continuous evolution for retail operations.",
      "experience.liverpoolDesc":
        "Digital products for large-scale operations, focused on stability and continuity.",
      "experience.suburbiaDesc":
        "Evolving systems that connect the shopping experience with operations.",
      "experience.noteTitle": "Engineering.",
      "experience.noteBody":
        "The experience is in the engineering decisions.",

      "changing.kicker": "Featured build",
      "changing.status": "In development · 2026",
      "changing.brand": "Changing by Lighting",
      "changing.tagline": "The workday, in a single place.",
      "changing.desc":
        "Attendance control built for real operations. A web panel to manage people, schedules and reports; a QR kiosk that captures every check-in without friction.",
      "changing.pointWebTitle": "Web panel",
      "changing.pointWebDesc": "Employees, roles, schedules and reports.",
      "changing.pointKioskTitle": "QR kiosk",
      "changing.pointKioskDesc": "Fast check-ins with camera and feedback.",
      "changing.pointOpsTitle": "Operations",
      "changing.pointOpsDesc": "Calls, tolerances and substitutions.",
      "changing.pointDataTitle": "Data",
      "changing.pointDataDesc": "Audit trail, history and exports.",
      "changing.cta": "View full case",
      "changing.demoNote": "Demo interface and data.",
      "changing.imageWebAria": "Open screenshot of the Changing web panel",
      "changing.imageKioskAria": "Open screenshot of the Changing QR kiosk",
      "changing.imageWebAlt": "Changing admin panel",
      "changing.imageKioskAlt": "Changing QR kiosk interface",

      "work.kicker": "Work",
      "work.titleA": "Technology solutions,",
      "work.titleAccent": "end to end.",
      "work.intro":
        "Web/mobile applications and internal systems.",
      "work.filterAria": "Filter projects",
      "work.filterAll": "All",
      "work.filterFullstack": "Full stack",
      "work.filterWeb": "Web",
      "work.filterMobile": "Mobile",
      "work.viewCase": "View case",
      "work.showing": "Showing {count} projects.",

      "projects.changing.type": "Featured · Full stack",
      "projects.changing.meta": "Attendance, schedules and QR in one platform.",
      "projects.changing.alt": "Overview of Changing, web panel and QR kiosk.",
      "projects.dalton.type": "Full stack · Web",
      "projects.dalton.meta": "Catalog, financing and used-car sales.",
      "projects.dalton.alt": "DaltonSeminuevos website.",
      "projects.enfabebe.type": "Web · Experience",
      "projects.enfabebe.meta": "Content and community for the parenting journey.",
      "projects.enfabebe.alt": "Club EnfaBebe website.",
      "projects.siapco.type": "Mobile · HR",
      "projects.siapco.meta": "HR in your pocket: evidence, payroll and e-signatures.",
      "projects.siapco.alt": "SIAPCO mobile application.",
      "projects.gps.type": "Mobile · Logistics",
      "projects.gps.meta": "Fleet tracking, trips and operations from mobile.",
      "projects.gps.alt": "GpsAnywhere mobile application.",
      "projects.pam.type": "Web · Public sector",
      "projects.pam.meta": "Agreements, minutes and documents with an admin workflow.",
      "projects.pam.alt": "PAM SICT platform.",
      "projects.soad.type": "Full stack · Data",
      "projects.soad.meta": "Protect sensitive data in development environments.",
      "projects.soad.alt": "SOAD data-obfuscation system.",
      "projects.scalper.type": "Web · E-commerce",
      "projects.scalper.meta": "E-commerce and booking for a barbershop.",
      "projects.scalper.alt": "Scalper Studio e-commerce website.",

      "stack.kicker": "Stack",
      "stack.titleA": "Tools with",
      "stack.titleAccent": "judgement.",
      "stack.intro":
        "I choose the technology that makes the product clearer, faster and more maintainable.",
      "stack.coreBadge": "My core",
      "stack.coreTitle": "Where I go deepest.",
      "stack.coreDesc": "The stack I use to take products from idea to production.",
      "stack.coreStatus": "Production, not slides",
      "stack.frontLabel": "Interfaces & mobile",
      "stack.frontTitle": "Clarity on every screen.",
      "stack.frontDesc":
        "Web and apps that prioritise speed, accessibility and an experience that makes sense.",
      "stack.backLabel": "Backend & frameworks",
      "stack.backTitle": "Services with structure.",
      "stack.backDesc":
        "APIs and backend applications designed to grow without becoming a maze.",
      "stack.dataLabel": "Data",
      "stack.dataTitle": "Data that answers.",
      "stack.dataDesc":
        "Models and queries designed around the questions the business actually needs to answer.",
      "stack.cloudLabel": "Cloud & delivery",
      "stack.cloudTitle": "From local to production.",
      "stack.cloudDesc":
        "Containers, deployment and operations so shipping is not a heroic event.",
      "stack.note":
        "The right tool is not the newest one: it is the one that makes the product clearer and the team more autonomous.",

      "contact.kicker": "Contact",
      "contact.titleA": "Let's build something that feels",
      "contact.titleAccent": "simple?",
      "contact.intro":
        "Tell me about the product or the idea. If there is a challenge, I want to hear it.",
      "contact.emailLabel": "Email me",
      "contact.copy": "Copy",
      "contact.copyAria": "Copy email address",
      "contact.status": "Senior Engineer · Mexico",
      "contact.cv": "Download résumé",
      "contact.socialLabel": "Find me",
      "contact.toastCopied": "Email copied to clipboard.",
      "contact.toastError": "Couldn't copy. Please select the email manually.",

      "footer.tagline": "Interfaces, APIs and systems that feel simple.",
      "footer.socialAria": "Social media",
      "footer.top": "Back to top",
      "footer.made": "All rights reserved",

      "modal.close": "Close project",
      "modal.galleryLabel": "Gallery",
      "modal.galleryAria": "Project gallery",
      "modal.thumbsAria": "Gallery thumbnails",
      "modal.prev": "Previous image",
      "modal.next": "Next image",
      "modal.imageOf": "Image {current} of {total}",
      "modal.role": "Role",
      "modal.stack": "Stack"
    }
  };

  const projectData = {
    changing: {
      title: "Changing",
      type: {
        es: "Producto destacado · Full stack",
        en: "Featured product · Full stack"
      },
      status: {
        es: "En desarrollo · 2026",
        en: "In development · 2026"
      },
      tagline: {
        es: "La jornada, en un solo punto.",
        en: "The workday, in a single place."
      },
      description: {
        es: "Plataforma de control de asistencias que combina un panel web administrativo y un kiosco QR para piso. Empleados, horarios, llamados, gafetes y reportes en un mismo flujo.",
        en: "An attendance platform that combines a web admin panel with an on-site QR kiosk. Employees, schedules, substitutions, badges and reports in one flow."
      },
      role: {
        es: "Desarrollador Full Stack",
        en: "Full Stack Developer"
      },
      highlights: {
        es: [
          "Panel web para empleados, roles, horarios y reportes.",
          "Kiosco QR con cámara y feedback inmediato.",
          "Auditoría, historial y control de gafetes."
        ],
        en: [
          "Web panel for employees, roles, schedules and reports.",
          "QR kiosk with camera and instant feedback.",
          "Audit trail, history and badge lifecycle."
        ]
      },
      stack: ["React 19", "TypeScript", "Vite", "Node.js", "SQL Server", "React Native"],
      note: {
        es: "Interfaz y datos de demostración.",
        en: "Demo interface and data."
      },
      images: [
        {
          src: "assets/imgs/changing/dashboard.png",
          alt: { es: "Panel de administración de Changing.", en: "Changing admin dashboard." },
          caption: { es: "Vista administrativa", en: "Admin dashboard" }
        },
        {
          src: "assets/imgs/changing/kiosk.png",
          alt: { es: "Pantalla del kiosco de asistencias de Changing.", en: "Changing attendance kiosk screen." },
          caption: { es: "Kiosco de checadas QR", en: "QR check-in kiosk" }
        },
        {
          src: "assets/imgs/changing/schedule.png",
          alt: { es: "Configuración de horarios y tolerancias de Changing.", en: "Changing schedule and tolerance settings." },
          caption: { es: "Horarios y tolerancias", en: "Schedules and tolerances" }
        },
        {
          src: "assets/imgs/changing/login.png",
          alt: { es: "Pantalla de acceso web de Changing.", en: "Changing web sign-in screen." },
          caption: { es: "Acceso web", en: "Web sign-in" }
        },
        {
          src: "assets/imgs/changing/import.png",
          alt: { es: "Diálogo de importación masiva de empleados de Changing.", en: "Changing bulk employee import dialog." },
          caption: { es: "Importación masiva desde Excel", en: "Bulk import from Excel" }
        }
      ]
    },

    dalton: {
      title: "DaltonSeminuevos",
      type: {
        es: "Full stack · Retail automotriz",
        en: "Full stack · Automotive retail"
      },
      status: {
        es: "Mantenimiento y evolución",
        en: "Maintenance & evolution"
      },
      tagline: {
        es: "Todo el proceso, de la búsqueda a la compra.",
        en: "The whole journey, from search to purchase."
      },
      description: {
        es: "Plataforma de compra y venta de autos seminuevos con catálogo, búsqueda, simulador de crédito y captación de prospectos. Mantenimiento y evolución sobre una operación activa.",
        en: "A used-car platform with catalog, search, credit simulator and lead capture. Maintenance and continuous evolution for a live operation."
      },
      role: {
        es: "Desarrollador Full Stack",
        en: "Full Stack Developer"
      },
      highlights: {
        es: [
          "Catálogo y búsqueda de inventario.",
          "Simulador de financiamiento y cotización.",
          "Mantenimiento evolutivo y despliegue con Docker."
        ],
        en: [
          "Inventory catalog and search.",
          "Financing simulator and quote flow.",
          "Continuous maintenance and Docker deployment."
        ]
      },
      stack: ["Next.js", "Node.js", "PostgreSQL", "Docker"],
      images: [
        {
          src: "assets/imgs/daltonseminuevos/2.png",
          alt: { es: "Página de inicio de DaltonSeminuevos.", en: "DaltonSeminuevos landing page." },
          caption: { es: "Inicio y búsqueda", en: "Landing & search" }
        },
        {
          src: "assets/imgs/daltonseminuevos/7.png",
          alt: { es: "Simulador de crédito de DaltonSeminuevos.", en: "DaltonSeminuevos credit simulator." },
          caption: { es: "Simulador de crédito", en: "Auto credit simulator" }
        },
        {
          src: "assets/imgs/daltonseminuevos/3.png",
          alt: { es: "Catálogo de autos seminuevos.", en: "Used-car catalog." },
          caption: { es: "Inventario de seminuevos", en: "Used-car inventory" }
        },
        {
          src: "assets/imgs/daltonseminuevos/8.png",
          alt: { es: "Búsqueda y filtros de DaltonSeminuevos.", en: "DaltonSeminuevos search and filters." },
          caption: { es: "Búsqueda y filtros", en: "Search & filters" }
        }
      ]
    },

    enfabebe: {
      title: "EnfaBebe",
      type: {
        es: "Web · Experiencia",
        en: "Web · Experience"
      },
      status: {
        es: "Experiencia web",
        en: "Web experience"
      },
      tagline: {
        es: "Acompañar cada etapa.",
        en: "Support every stage."
      },
      description: {
        es: "Experiencia digital para una comunidad de mamás y papás: contenido por etapa, campañas de producto, recursos y registro de nuevos usuarios.",
        en: "A digital experience for a parenting community: stage-based content, product campaigns, resources and new-member registration."
      },
      role: {
        es: "Desarrollador Frontend",
        en: "Frontend Developer"
      },
      highlights: {
        es: [
          "Home enfocada en campañas y contenido.",
          "Exploración por etapas del bebé.",
          "Registro y continuidad de la comunidad."
        ],
        en: [
          "Campaign and content-focused landing page.",
          "Exploration by baby stage.",
          "Registration and community continuity."
        ]
      },
      stack: ["Web", "UX", "Responsive"],
      images: [
        {
          src: "assets/imgs/enfabebe/1.png",
          alt: { es: "Inicio y campaña de EnfaBebe.", en: "EnfaBebe landing page and campaign." },
          caption: { es: "Inicio y campaña", en: "Landing & campaign" }
        },
        {
          src: "assets/imgs/enfabebe/2.png",
          alt: { es: "Contenido por etapa de EnfaBebe.", en: "EnfaBebe stage-based content." },
          caption: { es: "Contenido por etapa", en: "Stage-based content" }
        },
        {
          src: "assets/imgs/enfabebe/3.png",
          alt: { es: "Bloque de etapas del bebé.", en: "Baby-stage section." },
          caption: { es: "Etapas del bebé", en: "Baby stages" }
        },
        {
          src: "assets/imgs/enfabebe/4.png",
          alt: { es: "Registro de nuevos usuarios de EnfaBebe.", en: "EnfaBebe new-user registration." },
          caption: { es: "Registro de la comunidad", en: "Community registration" }
        }
      ]
    },

    siapco: {
      title: "SIAPCO",
      type: {
        es: "Mobile · Recursos Humanos",
        en: "Mobile · Human Resources"
      },
      status: {
        es: "Aplicación móvil",
        en: "Mobile app"
      },
      tagline: {
        es: "RH en el bolsillo.",
        en: "HR in your pocket."
      },
      description: {
        es: "Aplicación móvil de RH para colaboradores de SIAPCO: evidencias de actividades, recibos de nómina, firma digital y acceso con Google.",
        en: "An HR mobile app for SIAPCO employees: activity evidence, payroll receipts, digital signatures and Google sign-in."
      },
      role: {
        es: "Programador Full Stack",
        en: "Full Stack Programmer"
      },
      highlights: {
        es: [
          "Acceso seguro con Google.",
          "Evidencias fotográficas de actividades.",
          "Recibos de nómina, firma y descarga."
        ],
        en: [
          "Secure Google sign-in.",
          "Photo evidence for daily activities.",
          "Payroll receipts, signature and download."
        ]
      },
      stack: ["React Native", "TypeScript", "PHP", "Google API"],
      images: [
        {
          src: "assets/imgs/SIAPCO/1.png",
          alt: { es: "Inicio de sesión de la app SIAPCO.", en: "SIAPCO app sign-in." },
          caption: { es: "Acceso con Google", en: "Google sign-in" }
        },
        {
          src: "assets/imgs/SIAPCO/4.png",
          alt: { es: "Selección de tienda y fecha en la app SIAPCO.", en: "Store and date selection in the SIAPCO app." },
          caption: { es: "Selección de tienda y fecha", en: "Store and date selection" }
        },
        {
          src: "assets/imgs/SIAPCO/3.png",
          alt: { es: "Listado de tiendas en la app SIAPCO.", en: "Store list in the SIAPCO app." },
          caption: { es: "Selección de tienda", en: "Store selection" }
        },
        {
          src: "assets/imgs/SIAPCO/10.png",
          alt: { es: "Registro de evidencias de actividades en la app SIAPCO.", en: "Activity evidence capture in the SIAPCO app." },
          caption: { es: "Evidencias de actividades", en: "Activity evidence" }
        }
      ]
    },

    gps: {
      title: "GpsAnywhere",
      type: {
        es: "Mobile · Logística",
        en: "Mobile · Logistics"
      },
      status: {
        es: "Aplicación móvil",
        en: "Mobile app"
      },
      tagline: {
        es: "La operación, en movimiento.",
        en: "Operations in motion."
      },
      description: {
        es: "App móvil para conductores y flotillas: viajes, mapas, inspecciones, mensajería y cálculo de combustible, con administración de usuarios, unidades y rutas.",
        en: "A mobile app for drivers and fleets: trips, maps, inspections, messaging and fuel calculations, with administration for users, vehicles and routes."
      },
      role: {
        es: "Desarrollador Móvil",
        en: "Mobile Developer"
      },
      highlights: {
        es: [
          "Asignación de viajes y seguimiento GPS.",
          "Inspección y registro de unidades.",
          "Calculadora de combustible y operación diaria."
        ],
        en: [
          "Trip assignment and GPS tracking.",
          "Vehicle inspection and records.",
          "Fuel calculator and daily operations."
        ]
      },
      stack: ["Mobile", "GPS", "Maps", "REST API"],
      images: [
        {
          src: "assets/imgs/projects/gps/menu.jpg",
          alt: { es: "Panel principal del conductor en GpsAnywhere.", en: "GpsAnywhere driver dashboard." },
          caption: { es: "Panel del conductor", en: "Driver dashboard" }
        },
        {
          src: "assets/imgs/projects/gps/tracking.jpg",
          alt: { es: "Asignación de viaje y mapa en GpsAnywhere.", en: "GpsAnywhere trip assignment and map." },
          caption: { es: "Asignación y mapa", en: "Assignment & map" }
        },
        {
          src: "assets/imgs/projects/gps/fuel.jpg",
          alt: { es: "Calculadora de combustible en GpsAnywhere.", en: "GpsAnywhere fuel calculator." },
          caption: { es: "Calculadora de combustible", en: "Fuel calculator" }
        },
        {
          src: "assets/imgs/projects/gps/fleet.jpg",
          alt: { es: "Registro de flotilla en GpsAnywhere.", en: "GpsAnywhere fleet registration." },
          caption: { es: "Registro de flotilla", en: "Fleet registration" }
        }
      ]
    },

    pam: {
      title: "PAM SICT",
      type: {
        es: "Web · Sector público",
        en: "Web · Public sector"
      },
      status: {
        es: "Sistema web",
        en: "Web system"
      },
      tagline: {
        es: "Del acuerdo al seguimiento.",
        en: "From agreement to follow-up."
      },
      description: {
        es: "Plataforma para registrar, consultar y dar seguimiento a minutas y oficios. Incluye gestión de usuarios, cargos, roles y tableros de control.",
        en: "A platform to register, review and follow up on meeting minutes and official documents. It includes users, positions, roles and reporting dashboards."
      },
      role: {
        es: "Desarrollador Full Stack",
        en: "Full Stack Developer"
      },
      highlights: {
        es: [
          "Flujos de captura y validación.",
          "CRUDs y control de usuarios.",
          "Tablero de seguimiento de oficios."
        ],
        en: [
          "Capture and validation workflows.",
          "CRUDs and user management.",
          "Official-document tracking dashboard."
        ]
      },
      stack: ["PHP", "MySQL", "Bootstrap", "jQuery"],
      images: [
        {
          src: "assets/imgs/4.png",
          alt: { es: "Formulario de creación de minuta de PAM.", en: "PAM meeting-minute form." },
          caption: { es: "Alta de minutas", en: "Meeting-minute form" }
        },
        {
          src: "assets/imgs/6.png",
          alt: { es: "Carga de oficio en PAM.", en: "PAM official-document upload." },
          caption: { es: "Carga de oficios", en: "Document upload" }
        },
        {
          src: "assets/imgs/8.png",
          alt: { es: "Estadísticas de oficios en PAM.", en: "PAM document statistics." },
          caption: { es: "Tablero de seguimiento", en: "Tracking dashboard" }
        }
      ]
    },

    soad: {
      title: "SOAD",
      type: {
        es: "Full stack · Seguridad de datos",
        en: "Full stack · Data security"
      },
      status: {
        es: "Herramienta interna",
        en: "Internal tool"
      },
      tagline: {
        es: "Proteger sin detener el desarrollo.",
        en: "Protect without stopping development."
      },
      description: {
        es: "Sistema de ofuscación de datos sensibles en ambientes de desarrollo. Permite usar información segura sin comprometer la privacidad de producción.",
        en: "A data-obfuscation system for development environments. It enables safe data use without compromising production privacy."
      },
      role: {
        es: "Desarrollador Full Stack",
        en: "Full Stack Developer"
      },
      highlights: {
        es: [
          "Ofuscación de datos sensibles.",
          "Soporte para distintos motores de bases de datos.",
          "Construcción desde cero y evolución del sistema."
        ],
        en: [
          "Sensitive-data obfuscation.",
          "Support for multiple database engines.",
          "Built from scratch and evolved over time."
        ]
      },
      stack: ["Django", "PostgreSQL", "Bootstrap", "SCRUM"],
      images: [
        {
          src: "assets/imgs/soad/1.png",
          alt: { es: "Motores de bases de datos soportados por SOAD.", en: "Database engines supported by SOAD." },
          caption: { es: "Motores soportados", en: "Supported engines" }
        },
        {
          src: "assets/imgs/soad/6.png",
          alt: { es: "Constructor de consultas de ofuscación.", en: "Obfuscation query builder." },
          caption: { es: "Constructor de consultas", en: "Query builder" }
        },
        {
          src: "assets/imgs/soad/10.png",
          alt: { es: "Diccionario de datos y tabla de resultados de SOAD.", en: "SOAD data dictionary and result table." },
          caption: { es: "Diccionario de datos", en: "Data dictionary" }
        },
        {
          src: "assets/imgs/soad/9.png",
          alt: { es: "Conexión a base de datos SQLite en SOAD.", en: "SOAD SQLite database connection." },
          caption: { es: "Conexión a base de datos", en: "Database connection" }
        }
      ]
    },

    scalper: {
      title: "Scalper Studio",
      type: {
        es: "Web · E-commerce",
        en: "Web · E-commerce"
      },
      status: {
        es: "Sitio e-commerce",
        en: "E-commerce site"
      },
      tagline: {
        es: "Una marca, toda la experiencia.",
        en: "One brand, the full experience."
      },
      description: {
        es: "Sitio e-commerce para Scalper Barbershop: identidad, catálogo, servicios, sucursales, carrito y checkout con pagos en línea.",
        en: "An e-commerce site for Scalper Barbershop: brand, catalog, services, locations, cart and online-payment checkout."
      },
      role: {
        es: "Desarrollador Backend",
        en: "Backend Developer"
      },
      highlights: {
        es: [
          "Catálogo y detalle de producto.",
          "Carrito y checkout con PayPal.",
          "Servicios y sucursales."
        ],
        en: [
          "Catalog and product detail.",
          "Cart and PayPal checkout.",
          "Services and locations."
        ]
      },
      stack: ["E-commerce", "PayPal", "UX"],
      images: [
        {
          src: "assets/imgs/scalperstudio/1.png",
          alt: { es: "Hero de marca de Scalper Studio.", en: "Scalper Studio brand hero." },
          caption: { es: "Hero de marca", en: "Brand hero" }
        },
        {
          src: "assets/imgs/scalperstudio/2.png",
          alt: { es: "Catálogo de productos de Scalper Studio.", en: "Scalper Studio product catalog." },
          caption: { es: "Productos", en: "Products" }
        },
        {
          src: "assets/imgs/scalperstudio/4.png",
          alt: { es: "Sucursales de Scalper Studio.", en: "Scalper Studio locations." },
          caption: { es: "Sucursales", en: "Locations" }
        },
        {
          src: "assets/imgs/scalperstudio/9.png",
          alt: { es: "Servicios y paquetes de Scalper Studio.", en: "Scalper Studio services and packages." },
          caption: { es: "Servicios y paquetes", en: "Services & packages" }
        }
      ]
    }
  };

  const techIconMap = {
    "React 19": "assets/icons/react.svg",
    "React": "assets/icons/react.svg",
    "React Native": "assets/icons/react.svg",
    "TypeScript": "assets/icons/typescript.svg",
    "Vite": "assets/icons/vite.svg",
    "Node.js": "assets/icons/nodejs.svg",
    "SQL Server": "assets/icons/sqlserver.svg",
    "PostgreSQL": "assets/icons/postgresql.svg",
    "Docker": "assets/icons/docker.svg",
    "PHP": "assets/icons/php.svg",
    "MySQL": "assets/icons/mysql.svg",
    "Bootstrap": "assets/icons/bootstrap.svg",
    "Django": "assets/icons/django.svg",
    "Google API": "assets/icons/googlecloud.svg"
  };

  const state = {
    lang: "es",
    theme: "dark",
    menuOpen: false,
    filter: "all",
    filterInteracted: false,
    activeProject: null,
    slide: 0,
    lastFocused: null
  };

  const root = document.documentElement;
  const body = document.body;
  const $ = (selector, context) => (context || document).querySelector(selector);
  const $$ = (selector, context) => Array.from((context || document).querySelectorAll(selector));

  function t(key) {
    return translations[state.lang][key] ?? translations.es[key] ?? key;
  }

  function localized(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[state.lang] ?? value.es ?? "";
  }

  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* Storage can be blocked; the site should still work. */
    }
  }

  function applyTheme(theme, persist) {
    state.theme = theme === "light" ? "light" : "dark";
    root.dataset.theme = state.theme;
    root.style.colorScheme = state.theme;

    const metaColor = $("#metaThemeColor");
    if (metaColor) {
      metaColor.setAttribute("content", state.theme === "dark" ? "#080808" : "#f3efe5");
    }

    syncInterfaceLabels();

    if (persist !== false) {
      writeStorage("am-theme", state.theme);
    }
  }

  function applyLanguage(lang, persist) {
    state.lang = lang === "en" ? "en" : "es";
    root.lang = state.lang;
    root.dataset.lang = state.lang;

    $$("[data-i18n]").forEach((element) => {
      const value = t(element.dataset.i18n);
      if (value) element.textContent = value;
    });

    $$("[data-i18n-alt]").forEach((element) => {
      const value = t(element.dataset.i18nAlt);
      if (value) element.setAttribute("alt", value);
    });

    $$("[data-i18n-aria]").forEach((element) => {
      const value = t(element.dataset.i18nAria);
      if (value) element.setAttribute("aria-label", value);
    });

    const metaDescription = $('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute("content", t("meta.description"));

    const ogDescription = $('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", t("meta.description"));

    document.title = t("meta.title");
    syncInterfaceLabels();

    if (state.filterInteracted) {
      updateFilterStatus(false);
    }

    if (state.activeProject) {
      const activeSlide = state.slide;
      renderProject(state.activeProject, activeSlide, false);
    }

    if (persist !== false) {
      writeStorage("am-lang", state.lang);
    }
  }

  function syncInterfaceLabels() {
    const langToggle = $("#langToggle");
    const langCurrent = $("#langCurrent");
    const langNext = $("#langNext");
    const themeToggle = $("#themeToggle");
    const menuToggle = $("#menuToggle");
    const copyEmail = $("#copyEmail");
    const modalClose = $("#modalClose");
    const carouselPrev = $("#carouselPrev");
    const carouselNext = $("#carouselNext");
    const modalGallery = $("#modalGallery");
    const carouselThumbs = $("#carouselThumbs");
    const brand = $(".brand");

    if (brand) {
      brand.setAttribute(
        "aria-label",
        state.lang === "es" ? "Aldair Martinez — Inicio" : "Aldair Martinez — Home"
      );
    }

    if (langToggle) {
      const targetLabel = t("controls.langTarget");
      langToggle.setAttribute("aria-label", targetLabel);
      langToggle.setAttribute("title", targetLabel);
    }

    if (langCurrent) langCurrent.textContent = state.lang.toUpperCase();
    if (langNext) langNext.textContent = state.lang === "es" ? "EN" : "ES";

    if (themeToggle) {
      const themeLabel = state.theme === "dark" ? t("controls.themeToLight") : t("controls.themeToDark");
      themeToggle.setAttribute("aria-label", themeLabel);
      themeToggle.setAttribute("title", themeLabel);
    }

    if (menuToggle) {
      const menuLabel = state.menuOpen ? t("controls.closeMenu") : t("controls.openMenu");
      menuToggle.setAttribute("aria-label", menuLabel);
    }

    if (copyEmail) {
      copyEmail.setAttribute("aria-label", t("contact.copyAria"));
      copyEmail.setAttribute("title", t("contact.copyAria"));
    }

    if (modalClose) modalClose.setAttribute("aria-label", t("modal.close"));
    if (carouselPrev) carouselPrev.setAttribute("aria-label", t("modal.prev"));
    if (carouselNext) carouselNext.setAttribute("aria-label", t("modal.next"));
    if (modalGallery) modalGallery.setAttribute("aria-label", t("modal.galleryAria"));
    if (carouselThumbs) carouselThumbs.setAttribute("aria-label", t("modal.thumbsAria"));
  }

  function setMenu(open, restoreFocus) {
    const mobileMenu = $("#mobileMenu");
    const menuToggle = $("#menuToggle");
    const pageMain = $("main");
    const pageFooter = $(".site-footer");
    if (!mobileMenu || !menuToggle) return;

    state.menuOpen = Boolean(open);
    body.classList.toggle("menu-open", state.menuOpen);
    mobileMenu.classList.toggle("is-open", state.menuOpen);
    mobileMenu.setAttribute("aria-hidden", String(!state.menuOpen));
    mobileMenu.inert = !state.menuOpen;
    if (pageMain) pageMain.inert = state.menuOpen;
    if (pageFooter) pageFooter.inert = state.menuOpen;
    menuToggle.setAttribute("aria-expanded", String(state.menuOpen));
    menuToggle.setAttribute("aria-label", state.menuOpen ? t("controls.closeMenu") : t("controls.openMenu"));

    if (state.menuOpen) {
      window.requestAnimationFrame(() => {
        const firstLink = mobileMenu.querySelector("a");
        if (firstLink) firstLink.focus({ preventScroll: true });
      });
    } else if (restoreFocus !== false) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  function setupHeaderAndNavigation() {
    const header = $("#siteHeader");
    const progress = $("#scrollProgress");
    const navLinks = $$("[data-nav-link]");
    const mobileNavLinks = $$(".mobile-nav-link");
    const sections = $$("main section[id]");
    const navMap = {
      home: "home",
      about: "about",
      experience: "experience",
      changing: "work",
      work: "work",
      stack: "stack",
      contact: "contact"
    };
    let activeNav = "";
    let frame = 0;

    const update = () => {
      frame = 0;
      const scrollTop = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, scrollTop / maxScroll) : 0;

      header.classList.toggle("is-scrolled", scrollTop > 18);
      progress.style.transform = `scaleX(${ratio})`;

      const marker = window.innerHeight * 0.42;
      let current = "home";

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          current = navMap[section.id] || current;
        }
      });

      if (current !== activeNav) {
        activeNav = current;
        navLinks.forEach((link) => {
          const active = link.dataset.navLink === current;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
        mobileNavLinks.forEach((link) => {
          const target = link.getAttribute("href")?.replace("#", "");
          const active = target === current;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
  }

  function setupMobileMenu() {
    const menuToggle = $("#menuToggle");
    const mobileMenu = $("#mobileMenu");
    if (!menuToggle || !mobileMenu) return;

    menuToggle.addEventListener("click", () => {
      setMenu(!state.menuOpen, true);
    });

    $$(".mobile-nav-link, .mobile-menu-foot a", mobileMenu).forEach((link) => {
      link.addEventListener("click", () => setMenu(false, false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && state.menuOpen) {
        setMenu(false, true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1180 && state.menuOpen) {
        setMenu(false, false);
      }
    });
  }

  function setupReveal() {
    const reveals = $$(".reveal");

    $$(".principles-grid, .project-grid, .stack-grid, .enterprise-grid").forEach((group) => {
      $$(".reveal", group).forEach((element, index) => {
        if (!element.style.getPropertyValue("--reveal-delay")) {
          element.style.setProperty("--reveal-delay", `${Math.min(index, 3) * 65}ms`);
        }
      });
    });

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    reveals.forEach((element) => observer.observe(element));
  }

  function setupHeroGlow() {
    const hero = $(".hero");
    const glow = $("#heroGlow");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!hero || !glow || !finePointer || reducedMotion) return;

    hero.addEventListener(
      "pointermove",
      (event) => {
        const rect = hero.getBoundingClientRect();
        glow.style.left = `${event.clientX - rect.left}px`;
        glow.style.top = `${event.clientY - rect.top}px`;
      },
      { passive: true }
    );
  }

  function setupCardSpotlight() {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    $$(".project-card").forEach((card) => {
      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
          card.style.setProperty("--my", `${event.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });
  }

  function setupFilter() {
    const buttons = $$(".filter-btn");
    const cards = $$(".project-card");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        state.filter = button.dataset.filter || "all";
        state.filterInteracted = true;

        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });

        let visibleCount = 0;

        cards.forEach((card) => {
          const matches = state.filter === "all" || card.dataset.category === state.filter;
          card.classList.remove("is-filter-in");

          if (!matches) {
            card.hidden = true;
            return;
          }

          card.hidden = false;
          card.classList.add("is-visible");
          visibleCount += 1;

          void card.offsetWidth;
          card.classList.add("is-filter-in");
        });

        updateFilterStatus(false, visibleCount);
      });
    });
  }

  function updateFilterStatus(announce, countOverride) {
    const status = $("#workStatus");
    if (!status) return;

    const count =
      typeof countOverride === "number"
        ? countOverride
        : $$(".project-card").filter((card) => {
            return state.filter === "all" || card.dataset.category === state.filter;
          }).length;

    if (announce || state.filterInteracted) {
      status.textContent = t("work.showing").replace("{count}", String(count));
    }
  }

  function setupProjectModal() {
    const dialog = $("#projectDialog");
    const closeButton = $("#modalClose");
    const prevButton = $("#carouselPrev");
    const nextButton = $("#carouselNext");
    const stage = $("#carouselStage");

    if (!dialog || !closeButton || !prevButton || !nextButton) return;

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest(".project-card, .js-open-project");
      if (!trigger) return;

      event.preventDefault();

      const projectId = trigger.dataset.project;
      const slide = Number(trigger.dataset.slide || 0);
      openProject(projectId, slide, trigger);
    });

    closeButton.addEventListener("click", closeProject);

    prevButton.addEventListener("click", () => {
      if (!state.activeProject) return;
      const total = projectData[state.activeProject].images.length;
      setSlide((state.slide - 1 + total) % total);
    });

    nextButton.addEventListener("click", () => {
      if (!state.activeProject) return;
      const total = projectData[state.activeProject].images.length;
      setSlide((state.slide + 1) % total);
    });

    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) closeProject();
    });

    dialog.addEventListener("keydown", (event) => {
      if (!state.activeProject) return;

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        prevButton.click();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        nextButton.click();
      }
    });

    dialog.addEventListener("close", () => {
      body.classList.remove("modal-open");
      state.activeProject = null;

      if (state.lastFocused && document.contains(state.lastFocused)) {
        state.lastFocused.focus({ preventScroll: true });
      }
      state.lastFocused = null;
    });

    if (stage) {
      let startX = 0;
      let startY = 0;
      let tracking = false;

      stage.addEventListener(
        "pointerdown",
        (event) => {
          if (event.target.closest("button")) return;
          startX = event.clientX;
          startY = event.clientY;
          tracking = true;
        },
        { passive: true }
      );

      stage.addEventListener(
        "pointerup",
        (event) => {
          if (!tracking) return;
          tracking = false;

          const deltaX = event.clientX - startX;
          const deltaY = event.clientY - startY;

          if (Math.abs(deltaX) < 42 || Math.abs(deltaX) < Math.abs(deltaY)) return;

          if (deltaX < 0) nextButton.click();
          else prevButton.click();
        },
        { passive: true }
      );

      stage.addEventListener("pointercancel", () => {
        tracking = false;
      });
    }
  }

  function openProject(projectId, slideIndex, trigger) {
    const dialog = $("#projectDialog");
    const project = projectData[projectId];
    if (!dialog || !project) return;

    if (state.menuOpen) setMenu(false, false);

    state.lastFocused = trigger || document.activeElement;
    state.activeProject = projectId;
    state.slide = Number.isFinite(slideIndex) ? slideIndex : 0;

    renderProject(projectId, state.slide, false);
    body.classList.add("modal-open");

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    const closeButton = $("#modalClose");
    window.requestAnimationFrame(() => {
      if (closeButton) closeButton.focus({ preventScroll: true });
    });
  }

  function closeProject() {
    const dialog = $("#projectDialog");
    if (!dialog) return;

    if (dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      body.classList.remove("modal-open");
      state.activeProject = null;
    }
  }

  function renderProject(projectId, slideIndex, announce) {
    const project = projectData[projectId];
    const dialog = $("#projectDialog");
    if (!project || !dialog) return;

    const modalType = $("#modalType");
    const modalStatus = $("#modalStatus");
    const modalTitle = $("#modalTitle");
    const modalTagline = $("#modalTagline");
    const modalDescription = $("#modalDescription");
    const modalHighlights = $("#modalHighlights");
    const modalRole = $("#modalRole");
    const modalStack = $("#modalStack");
    const modalNote = $("#modalNote");
    const track = $("#carouselTrack");
    const thumbs = $("#carouselThumbs");
    const prevButton = $("#carouselPrev");
    const nextButton = $("#carouselNext");

    if (!track || !thumbs) return;

    dialog.dataset.format = projectId === "gps" || projectId === "siapco" ? "mobile" : "web";

    if (modalType) modalType.textContent = localized(project.type);
    if (modalStatus) modalStatus.textContent = localized(project.status);
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalTagline) modalTagline.textContent = localized(project.tagline);
    if (modalDescription) modalDescription.textContent = localized(project.description);
    if (modalRole) modalRole.textContent = localized(project.role);

    if (modalHighlights) {
      modalHighlights.replaceChildren();
      localizedArray(project.highlights).forEach((highlight) => {
        const item = document.createElement("li");
        item.textContent = highlight;
        modalHighlights.appendChild(item);
      });
    }

    if (modalStack) {
      modalStack.replaceChildren();
      project.stack.forEach((tech) => {
        const chip = document.createElement("span");
        chip.className = "modal-tech";
        const iconSrc = techIconMap[tech];

        if (iconSrc) {
          const icon = document.createElement("img");
          icon.src = iconSrc;
          icon.alt = "";
          icon.width = 12;
          icon.height = 12;
          icon.loading = "lazy";
          chip.appendChild(icon);
        }

        chip.appendChild(document.createTextNode(tech));
        modalStack.appendChild(chip);
      });
    }

    if (modalNote) {
      const note = project.note ? localized(project.note) : "";
      modalNote.textContent = note;
      modalNote.hidden = !note;
    }

    const slides = project.images;
    track.replaceChildren();
    thumbs.replaceChildren();

    slides.forEach((imageData, index) => {
      const slide = document.createElement("figure");
      slide.className = "carousel-slide";

      const backdrop = document.createElement("div");
      backdrop.className = "carousel-slide-bg";
      backdrop.style.backgroundImage = `url("${imageData.src}")`;
      backdrop.setAttribute("aria-hidden", "true");

      const img = document.createElement("img");
      img.src = imageData.src;
      img.alt = localized(imageData.alt);
      img.loading = index === 0 ? "eager" : "lazy";
      img.decoding = "async";

      slide.append(backdrop, img);
      track.appendChild(slide);

      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "carousel-thumb";
      thumb.dataset.index = String(index);
      thumb.setAttribute("aria-label", localized(imageData.caption));
      thumb.setAttribute("aria-pressed", "false");

      const thumbImage = document.createElement("img");
      thumbImage.src = imageData.src;
      thumbImage.alt = "";
      thumbImage.loading = "lazy";
      thumbImage.decoding = "async";

      thumb.appendChild(thumbImage);
      thumb.addEventListener("click", () => setSlide(index));
      thumbs.appendChild(thumb);
    });

    const normalizedIndex =
      ((Number(slideIndex) || 0) % slides.length + slides.length) % slides.length;

    setSlide(normalizedIndex, announce === true, false);

    if (prevButton) prevButton.hidden = slides.length < 2;
    if (nextButton) nextButton.hidden = slides.length < 2;
  }

  function setSlide(index, announce, animate) {
    if (!state.activeProject) return;
    const project = projectData[state.activeProject];
    const total = project.images.length;
    if (!total) return;

    const normalized = ((index % total) + total) % total;
    state.slide = normalized;

    const track = $("#carouselTrack");
    const caption = $("#carouselCaption");
    const count = $("#carouselCount");
    const live = $("#carouselLive");
    const images = $$(".carousel-thumb");
    const imageData = project.images[normalized];

    if (track) {
      if (animate === false) {
        track.style.transition = "none";
        track.style.transform = `translate3d(-${normalized * 100}%, 0, 0)`;
        requestAnimationFrame(() => {
          track.style.transition = "";
        });
      } else {
        track.style.transform = `translate3d(-${normalized * 100}%, 0, 0)`;
      }
    }

    if (caption) caption.textContent = localized(imageData.caption);

    if (count) count.textContent = `${normalized + 1} / ${total}`;

    images.forEach((thumb, thumbIndex) => {
      const active = thumbIndex === normalized;
      thumb.classList.toggle("is-active", active);
      thumb.setAttribute("aria-pressed", String(active));
      if (active && thumb.parentElement) {
        const strip = thumb.parentElement;
        const stripRect = strip.getBoundingClientRect();
        const thumbRect = thumb.getBoundingClientRect();
        const targetLeft =
          strip.scrollLeft +
          (thumbRect.left - stripRect.left) -
          (strip.clientWidth - thumbRect.width) / 2;

        strip.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: animate === false ? "auto" : "smooth"
        });
      }
    });

    if (live) {
      const position = t("modal.imageOf")
        .replace("{current}", String(normalized + 1))
        .replace("{total}", String(total));
      live.textContent = `${position}. ${localized(imageData.caption)}`;
    }

    if (announce) {
      // The live region above announces the active slide and caption.
    }
  }

  function localizedArray(value) {
    if (Array.isArray(value)) return value;
    return value[state.lang] ?? value.es ?? [];
  }

  function setupContactActions() {
    const copyButton = $("#copyEmail");
    const toast = $("#toast");
    if (!copyButton || !toast) return;

    let timeout;

    const showToast = (message) => {
      toast.textContent = message;
      toast.classList.add("is-visible");
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => {
        toast.classList.remove("is-visible");
      }, 2600);
    };

    const fallbackCopy = (text) => {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      field.style.pointerEvents = "none";
      body.appendChild(field);
      field.select();
      field.setSelectionRange(0, field.value.length);

      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }

      field.remove();
      return copied;
    };

    copyButton.addEventListener("click", async () => {
      const email = copyButton.dataset.email || "";

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          showToast(t("contact.toastCopied"));
          return;
        }

        if (fallbackCopy(email)) {
          showToast(t("contact.toastCopied"));
        } else {
          showToast(t("contact.toastError"));
        }
      } catch (error) {
        if (fallbackCopy(email)) {
          showToast(t("contact.toastCopied"));
        } else {
          showToast(t("contact.toastError"));
        }
      }
    });
  }

  function setupCurrentYear() {
    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function setupControls() {
    const languageButton = $("#langToggle");
    const themeButton = $("#themeToggle");

    if (languageButton) {
      languageButton.addEventListener("click", () => {
        applyLanguage(state.lang === "es" ? "en" : "es", true);
      });
    }

    if (themeButton) {
      themeButton.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark", true);
      });
    }
  }

  function init() {
    const storedLang = readStorage("am-lang");
    state.lang = storedLang === "en" ? "en" : "es";
    state.theme = root.dataset.theme === "light" ? "light" : "dark";

    setupControls();
    setupHeaderAndNavigation();
    setupMobileMenu();
    setupReveal();
    setupHeroGlow();
    setupFilter();
    setupProjectModal();
    setupContactActions();
    setupCardSpotlight();
    setupCurrentYear();

    applyLanguage(state.lang, false);
    applyTheme(state.theme, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
